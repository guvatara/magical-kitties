/**
 * Броски пула d6 для Magical Kitties Save the Day.
 * Пул = атрибут + 1 за Талант + 2 за Силу + бонусные кубики − 1 за каждую Травму.
 * Успех — кубик >= сложности (3–6).
 */

import { ATTRIBUTES, DIFFICULTIES, OUTCOMES, EXAMPLE_COMPLICATIONS, EXAMPLE_BONUSES, EXAMPLE_SUPER_BONUSES, TREAT_COSTS } from "./config.mjs";

const { DialogV2 } = foundry.applications.api;

/** Собрать HTML диалога проверки. */
function checkDialogHTML(actor, attribute) {
  const sys = actor.system;
  const base = sys.attributes[attribute] ?? 0;
  const injuries = sys.injuries ?? 0;
  const attrs = Object.entries(ATTRIBUTES).map(([key, cfg]) => {
    const sel = key === attribute ? "selected" : "";
    return `<option value="${key}" ${sel}>${cfg.label} (${cfg.latin}) — ${sys.attributes[key]}</option>`;
  }).join("");
  const diffs = Object.entries(DIFFICULTIES).map(([value, cfg]) =>
    `<option value="${value}" ${value === "4" ? "selected" : ""}>${cfg.label}</option>`).join("");

  return `
  <div class="mk-dialog">
    <div class="form-group">
      <label>Атрибут</label>
      <select name="attribute">${attrs}</select>
    </div>
    <div class="form-group">
      <label>Сложность</label>
      <select name="difficulty">${diffs}</select>
    </div>
    <div class="form-group">
      <label>Талант <span class="hint">(+1 кубик, раз за сцену)</span></label>
      <input type="checkbox" name="useTalent" data-dtype="Boolean">
    </div>
    <div class="form-group">
      <label>Волшебная сила <span class="hint">(+2 кубика, раз за сцену)</span></label>
      <input type="checkbox" name="usePower" data-dtype="Boolean">
    </div>
    <div class="form-group">
      <label>Бонусные кубики <span class="hint">(от бонусов, +1/−1 и т.п.)</span></label>
      <input type="number" name="bonus" value="0" step="1" min="-5" max="5">
    </div>
    <p class="notes">Базовый пул: ${base} · Травм: ${injuries} (−${injuries} кубик${injuries === 1 ? "" : "ов"})</p>
  </div>`;
}

/** Открыть диалог проверки и вернуть выбранные параметры. */
export async function openCheckDialog(actor, attribute = "cute") {
  const content = checkDialogHTML(actor, attribute);
  const result = await DialogV2.wait({
    window: { title: `${actor.name}: проверка` },
    content,
    buttons: [
      {
        action: "roll",
        label: "Бросить",
        icon: "fa-solid fa-dice",
        default: true,
        callback: (event, button, dialog) => {
          const form = dialog.element.querySelector("form");
          const fd = new foundry.applications.ux.FormDataExtended(form);
          return fd.object;
        }
      },
      { action: "cancel", label: "Отмена", icon: "fa-solid fa-xmark" }
    ],
    rejectClose: false
  });
  if (!result || typeof result === "string") return null;
  return result;
}

/** Собрать HTML карточки броска. */
async function buildChatCard(actor, { attribute, difficulty, pool, dice, successes }) {
  const outcome = OUTCOMES[Math.min(successes, 4)];
  const attrCfg = ATTRIBUTES[attribute] ?? { label: attribute, latin: "" };
  const diceFaces = dice.map(v => {
    const ok = v >= difficulty;
    return `<span class="mk-die ${ok ? "success" : "fail"}">${v}</span>`;
  }).join("");

  let extra = "";
  if (successes <= 1) {
    extra = `<div class="mk-list"><b>Варианты осложнений</b><ul>${EXAMPLE_COMPLICATIONS.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
  } else if (successes === 3) {
    extra = `<div class="mk-list"><b>Варианты бонусов</b><ul>${EXAMPLE_BONUSES.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
  } else if (successes >= 4) {
    extra = `<div class="mk-list"><b>Варианты супер-бонусов</b><ul>${EXAMPLE_SUPER_BONUSES.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
  }

  const treats = `<details class="mk-list"><summary>Потратить Лакомство</summary><ul>${TREAT_COSTS.map(t => `<li>${t}</li>`).join("")}</ul></details>`;

  return `
  <div class="mk-chat-card" data-attribute="${attribute}">
    <header class="mk-chat-header">
      <img class="mk-chat-actor" src="${actor.img}" width="36" height="36">
      <div>
        <div class="mk-chat-title">${actor.name} — ${attrCfg.label}</div>
        <div class="mk-chat-sub">Сложность ${difficulty} · пул ${pool}d6</div>
      </div>
    </header>
    <div class="mk-dice-row">${diceFaces}</div>
    <div class="mk-successes">Успехов: <b>${successes}</b></div>
    <div class="mk-outcome mk-outcome-${outcome.key}"><b>${outcome.title}.</b> ${outcome.desc}</div>
    ${extra}
    ${treats}
  </div>`;
}

/** Совершить проверку и отправить карточку в чат. */
export async function rollCheck(actor, { attribute, difficulty, useTalent = false, usePower = false, bonus = 0 }) {
  const sys = actor.system;
  const difficultyNum = Number(difficulty) || 4;
  const baseAttr = Number(sys.attributes[attribute]) || 0;
  const injuries = Number(sys.injuries) || 0;

  let pool = baseAttr;
  const parts = [`${baseAttr} (${(ATTRIBUTES[attribute]?.label ?? attribute)})`];
  if (useTalent) { pool += 1; parts.push("+1 (талант)"); }
  if (usePower) { pool += 2; parts.push("+2 (сила)"); }
  const bonusNum = Number(bonus) || 0;
  if (bonusNum !== 0) { pool += bonusNum; parts.push(`${bonusNum >= 0 ? "+" : ""}${bonusNum} (бонус)`); }
  if (injuries > 0) { pool -= injuries; parts.push(`−${injuries} (травмы)`); }

  if (pool <= 0) {
    ui.notifications.warn("Пул кубиков равен нулю — котёнок не может совершить эту проверку.");
    return null;
  }

  const roll = await (new Roll(`${pool}d6`)).evaluate();
  const dice = roll.dice[0].results.map(r => r.result);
  const successes = dice.filter(v => v >= difficultyNum).length;

  const content = await buildChatCard(actor, { attribute, difficulty: difficultyNum, pool, dice, successes });

  const messageData = {
    speaker: ChatMessage.getSpeaker({ actor }),
    content,
    rolls: [roll],
    flags: {
      "magical-kitties": {
        check: { actorUuid: actor.uuid, attribute, difficulty: difficultyNum, pool, dice, successes, parts }
      }
    }
  };

  // если сработали талант/сила — помечаем «использовано» в самом листе
  if (useTalent && sys.talent && !sys.talent.used) await actor.update({ "system.talent.used": true });
  if (usePower && sys.power && !sys.power.used) await actor.update({ "system.power.used": true });

  return ChatMessage.create(messageData);
}
