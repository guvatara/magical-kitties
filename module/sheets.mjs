/**
 * Листы персонажей, врагов и предметов (ApplicationV2 / ActorSheetV2, Foundry v13–v14).
 */

import { ATTRIBUTES, SYSTEM_ID, DIFFICULTIES } from "./config.mjs";
import { openCheckDialog, rollCheck } from "./rolls.mjs";

const { ActorSheetV2, ItemSheetV2 } = foundry.applications.sheets;
const { HandlebarsApplicationMixin } = foundry.applications.api;

const MKActorSheetBase = HandlebarsApplicationMixin(ActorSheetV2);
const MKItemSheetBase = HandlebarsApplicationMixin(ItemSheetV2);

/* -------------------------------------------- */
/*  Котёнок                                      */
/* -------------------------------------------- */

export class KittySheet extends MKActorSheetBase {
  static DEFAULT_OPTIONS = {
    classes: ["magical-kitties", "sheet", "actor", "kitty"],
    position: { width: 660, height: 720 },
    window: { resizable: true, contentClasses: ["mk-kitty-wrap"] },
    form: { submitOnChange: true },
    actions: {
      roll: KittySheet.#onRoll,
      gainOwie: KittySheet.#onGainOwie,
      gainInjury: KittySheet.#onGainInjury,
      healOwie: KittySheet.#onHealOwie,
      healInjury: KittySheet.#onHealInjury,
      resetTalent: KittySheet.#onResetTalent,
      resetPower: KittySheet.#onResetPower,
      longRest: KittySheet.#onLongRest
    }
  };

  static TABS = {
    primary: {
      tabs: [
        { id: "kitty", label: "Котёнок" },
        { id: "powers", label: "Талант и сила" },
        { id: "world", label: "Хозяин и мир" }
      ],
      initial: "kitty"
    }
  };

  static PARTS = {
    header: { template: `systems/${SYSTEM_ID}/templates/actor/kitty-header.hbs` },
    tabs: { template: "templates/generic/tab-navigation.hbs" },
    kitty: { template: `systems/${SYSTEM_ID}/templates/actor/kitty.hbs`, scrollable: [""] },
    powers: { template: `systems/${SYSTEM_ID}/templates/actor/kitty-powers.hbs`, scrollable: [""] },
    world: { template: `systems/${SYSTEM_ID}/templates/actor/kitty-world.hbs`, scrollable: [""] }
  };

  async _preparePartContext(partId, context, options) {
    context = await super._preparePartContext(partId, context, options);
    if ( partId in (context.tabs ?? {}) ) context.tab = context.tabs[partId];
    return context;
  }

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const actor = this.document;
    const sys = actor.system;
    context.system = sys;
    context.mk = {
      attrs: Object.entries(ATTRIBUTES).map(([key, cfg]) => ({
        key,
        label: cfg.label,
        latin: cfg.latin,
        hint: cfg.hint,
        value: sys.attributes[key],
        pool: sys.attributes[key] - sys.injuries
      })),
      owiesDots: Array.from({ length: Math.max(sys.owies.max, 0) }, (_, i) => i < sys.owies.value),
      injuryDots: Array.from({ length: Math.max(sys.maxAttribute, 0) }, (_, i) => i < sys.injuries),
      treatDots: Array.from({ length: Math.max(sys.treats.max, 0) }, (_, i) => i < sys.treats.value),
      difficulties: Object.entries(DIFFICULTIES).map(([v, c]) => ({ value: v, label: c.label })),
      rules: {
        workingTogether: game.settings.get(SYSTEM_ID, "workingTogether"),
        powerQuirks: game.settings.get(SYSTEM_ID, "powerQuirks"),
        beyondLevel10: game.settings.get(SYSTEM_ID, "beyondLevel10"),
        epicStunts: game.settings.get(SYSTEM_ID, "epicStunts")
      }
    };
    return context;
  }

  /** Бросить проверку по атрибуту. */
  static async #onRoll(event, target) {
    const attribute = target.dataset.attribute;
    const sys = this.document.system;
    if ( (sys.attributes[attribute] - sys.injuries) < 1 ) {
      ui.notifications.warn("Пул кубиков равен нулю — котёнок не может совершить эту проверку.");
      return;
    }
    const data = await openCheckDialog(this.document, attribute);
    if ( !data ) return;
    return rollCheck(this.document, data);
  }

  /** Получить Ушиб по правилу: на пределе и выше — это уже Травма. */
  static async #onGainOwie() {
    const sys = this.document.system;
    if ( sys.owies.value >= sys.owies.max ) {
      await this.document.update({ "system.injuries": Math.min(4, sys.injuries + 1) });
      ui.notifications.info(`${this.document.name}: Царапин было ${sys.owies.value} — на лимите, поэтому получена Травма.`);
    } else {
      await this.document.update({ "system.owies.value": sys.owies.value + 1 });
    }
  }

  static async #onHealOwie() {
    const sys = this.document.system;
    if ( sys.owies.value > 0 ) await this.document.update({ "system.owies.value": sys.owies.value - 1 });
  }

  static async #onGainInjury() {
    const sys = this.document.system;
    await this.document.update({ "system.injuries": Math.min(4, sys.injuries + 1) });
  }

  static async #onHealInjury() {
    const sys = this.document.system;
    if ( sys.injuries > 0 ) await this.document.update({ "system.injuries": sys.injuries - 1 });
  }

  static async #onResetTalent() {
    await this.document.update({ "system.talent.used": false });
  }

  static async #onResetPower() {
    await this.document.update({ "system.power.used": false });
  }

  /* -------------------------------------------- */

  /**
   * Перетаскивание Таланта, Волшебной силы или Недостатка из компендиума/списка предметов прямо на лист:
   * заполняет соответствующие поля текстом предмета (документ предмета в актёра не копируется).
   * @override
   */
  async _onDropItem(event, item) {
    if ( !this.document.isOwner ) return null;
    const patch = {};
    const desc = KittySheet.#cleanDesc(item.system?.description ?? "");
    switch ( item.type ) {
      case "talent":
        patch["system.talent.name"] = item.name;
        patch["system.talent.used"] = false;
        patch["system.talent.desc"] = desc;
        break;
      case "power":
        patch["system.power.name"] = item.name;
        patch["system.power.used"] = false;
        patch["system.power.desc"] = KittySheet.#cleanDesc(KittySheet.#powerBaseDesc(item));
        patch["system.power.features"] = KittySheet.#powerFeatures(item);
        break;
      case "flaw":
        patch["system.flaw"] = item.name;
        patch["system.flawDesc"] = desc;
        break;
      default:
        return super._onDropItem(event, item);
    }
    await this.document.update(patch);
    ui.notifications.info(`${this.document.name}: ${item.name} — на листе.`);
    return item;
  }

  /**
   * Если в описании есть русские абзацы, оставить только их (в паках русский перевод дописан к английскому оригиналу).
   */
  static #cleanDesc(html) {
    if ( !html ) return "";
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
    const root = doc.body.firstElementChild ?? doc.body;
    const nodes = [...root.children];
    const ru = /[А-Яа-яЁё]/;
    if ( nodes.some(n => ru.test(n.textContent ?? "")) ) {
      for ( const node of nodes ) {
        const text = node.textContent ?? "";
        if ( text.trim() && !ru.test(text) ) node.remove();
      }
    }
    return root.innerHTML.trim();
  }

  /** Описание силы без блока «Бонусные свойства» (он уходит в отдельное поле features). */
  static #powerBaseDesc(item) {
    const html = item.system?.description ?? "";
    if ( !html ) return "";
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
    const root = doc.body.firstElementChild ?? doc.body;
    const nodes = [...root.children];
    const idx = nodes.findIndex(n => /Бонусные свойства|Bonus Features/i.test(n.textContent ?? ""));
    if ( idx >= 0 ) for ( const node of nodes.slice(idx) ) node.remove();
    return root.innerHTML.trim();
  }

  /** Текст бонусных свойств из описания Волшебной силы (часть после заголовка «Бонусные свойства»). */
  static #powerFeatures(item) {
    const html = item.system?.description ?? "";
    if ( !html ) return "";
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
    const root = doc.body.firstElementChild ?? doc.body;
    const nodes = [...root.children];
    const idx = nodes.findIndex(n => /Бонусные свойства|Bonus Features/i.test(n.textContent ?? ""));
    if ( idx < 0 ) return "";
    const lines = [];
    for ( const node of nodes.slice(idx + 1) ) {
      if ( /^(UL|OL)$/i.test(node.tagName) ) lines.push(...[...node.querySelectorAll("li")].map(li => li.textContent.trim()));
      else if ( node.textContent.trim() ) lines.push(node.textContent.trim());
    }
    return lines.join("\n").slice(0, 4000);
  }

  /** Начать новую серию: сбросить Ушибы, Вернуть Угощения до максимума, снять отметки таланта и силы. */
  static async #onLongRest() {
    const sys = this.document.system;
    await this.document.update({
      "system.owies.value": 0,
      "system.treats.value": sys.treats.max,
      "system.talent.used": false,
      "system.power.used": false
    });
    ui.notifications.info(`${this.document.name}: новая серия — Царапины сброшены, Лакомства восстановлены.`);
  }
}

/* -------------------------------------------- */
/*  Враг                                         */
/* -------------------------------------------- */

export class FoeSheet extends MKActorSheetBase {
  static DEFAULT_OPTIONS = {
    classes: ["magical-kitties", "sheet", "actor", "foe"],
    position: { width: 560, height: 620 },
    window: { resizable: true, contentClasses: ["mk-foe-wrap"] },
    form: { submitOnChange: true },
    actions: {
      gainOwie: FoeSheet.#onGainOwie,
      healOwie: FoeSheet.#onHealOwie
    }
  };

  static TABS = {
    primary: {
      tabs: [
        { id: "stats", label: "Статы" },
        { id: "desc", label: "Описание" },
        { id: "adv", label: "Приключения" }
      ],
      initial: "stats"
    }
  };

  static PARTS = {
    header: { template: `systems/${SYSTEM_ID}/templates/actor/foe-header.hbs` },
    tabs: { template: "templates/generic/tab-navigation.hbs" },
    stats: { template: `systems/${SYSTEM_ID}/templates/actor/foe.hbs`, scrollable: [""] },
    desc: { template: `systems/${SYSTEM_ID}/templates/actor/foe-desc.hbs`, scrollable: [""] },
    adv: { template: `systems/${SYSTEM_ID}/templates/actor/foe-adv.hbs`, scrollable: [""] }
  };

  async _preparePartContext(partId, context, options) {
    context = await super._preparePartContext(partId, context, options);
    if ( partId in (context.tabs ?? {}) ) context.tab = context.tabs[partId];
    return context;
  }

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const sys = this.document.system;
    context.system = sys;
    context.mk = {
      attrs: Object.entries(ATTRIBUTES).map(([key, cfg]) => ({
        key,
        label: cfg.label,
        latin: cfg.latin,
        value: sys.difficulty[key]
      })),
      owieDots: Array.from({ length: Math.max(sys.owies.max, 0) }, (_, i) => i < sys.owies.value)
    };
    return context;
  }

  static async #onGainOwie() {
    const sys = this.document.system;
    await this.document.update({ "system.owies.value": Math.min(sys.owies.max, sys.owies.value + 1) });
  }

  static async #onHealOwie() {
    const sys = this.document.system;
    if ( sys.owies.value > 0 ) await this.document.update({ "system.owies.value": sys.owies.value - 1 });
  }
}

/* -------------------------------------------- */
/*  Катастрофа                                   */
/* -------------------------------------------- */

export class DisasterSheet extends MKActorSheetBase {
  static DEFAULT_OPTIONS = {
    classes: ["magical-kitties", "sheet", "actor", "disaster"],
    position: { width: 560, height: 620 },
    // mk-foe-wrap — общий «конверт» вкладок для Врага и Катастрофы (кремовый фон + вкладки)
    window: { resizable: true, contentClasses: ["mk-foe-wrap"] },
    form: { submitOnChange: true }
  };

  static TABS = {
    primary: {
      tabs: [
        { id: "stats", label: "Статы" },
        { id: "desc", label: "Описание" },
        { id: "adv", label: "Приключения" }
      ],
      initial: "stats"
    }
  };

  static PARTS = {
    header: { template: `systems/${SYSTEM_ID}/templates/actor/disaster-header.hbs` },
    tabs: { template: "templates/generic/tab-navigation.hbs" },
    stats: { template: `systems/${SYSTEM_ID}/templates/actor/disaster.hbs`, scrollable: [""] },
    desc: { template: `systems/${SYSTEM_ID}/templates/actor/disaster-desc.hbs`, scrollable: [""] },
    adv: { template: `systems/${SYSTEM_ID}/templates/actor/disaster-adv.hbs`, scrollable: [""] }
  };

  async _preparePartContext(partId, context, options) {
    context = await super._preparePartContext(partId, context, options);
    if ( partId in (context.tabs ?? {}) ) context.tab = context.tabs[partId];
    return context;
  }

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    context.system = this.document.system;
    return context;
  }
}

/* -------------------------------------------- */
/*  Предмет                                      */
/* -------------------------------------------- */

export class MKItemSheet extends MKItemSheetBase {
  static DEFAULT_OPTIONS = {
    classes: ["magical-kitties", "sheet", "item"],
    position: { width: 520, height: 480 },
    window: { resizable: true },
    form: { submitOnChange: true }
  };

  static PARTS = {
    main: { template: `systems/${SYSTEM_ID}/templates/item/item.hbs`, scrollable: [""] }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    context.system = this.document.system;
    context.itemTypeLabel = game.i18n.localize(`TYPES.Item.${this.document.type}`) || this.document.type;
    return context;
  }
}
