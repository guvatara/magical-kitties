/**
 * Magical Kitties Save the Day — система для Foundry VTT.
 * Текст правил: CC BY-SA 4.0, © Trident, Inc. d/b/a Atlas Games.
 * "Based on the material for Magical Kitties, licensed by Trident, Inc. d/b/a Atlas Games®,
 *  under Creative Commons Attribution-ShareAlike 4.0 International license 4.0 (CC-BY-SA 4.0)"
 */

import { SYSTEM_ID, ATTRIBUTES, DIFFICULTIES, OUTCOMES, OPTIONAL_RULES } from "./config.mjs";
import { KittyData, FoeData, DisasterData, ItemData } from "./data.mjs";
import { KittySheet, FoeSheet, DisasterSheet, MKItemSheet } from "./sheets.mjs";
import { rollCheck, openCheckDialog } from "./rolls.mjs";

Hooks.once("init", () => {
  console.log("Magical Kitties | Инициализация системы");

  CONFIG.Actor.dataModels.kitty = KittyData;
  CONFIG.Actor.dataModels.foe = FoeData;
  CONFIG.Actor.dataModels.disaster = DisasterData;
  CONFIG.Item.dataModels.talent = ItemData;
  CONFIG.Item.dataModels.power = ItemData;
  CONFIG.Item.dataModels.flaw = ItemData;
  CONFIG.Item.dataModels.bonusFeature = ItemData;

  // Необязательные правила из Power Up! — включаются/выключаются в настройках мира
  for ( const [key, cfg] of Object.entries(OPTIONAL_RULES) ) {
    game.settings.register(SYSTEM_ID, key, {
      name: cfg.name,
      hint: cfg.hint,
      scope: "world",
      config: true,
      type: Boolean,
      default: false,
      onChange: () => {
        for ( const actor of game.actors ) {
          if ( actor.type === "kitty" && actor.sheet?.rendered ) actor.sheet.render();
        }
      }
    });
  }

  const DSC = foundry.applications.apps.DocumentSheetConfig;
  DSC.registerSheet(Actor, SYSTEM_ID, KittySheet, {
    types: ["kitty"], makeDefault: true, label: "Лист котёнка"
  });
  DSC.registerSheet(Actor, SYSTEM_ID, FoeSheet, {
    types: ["foe"], makeDefault: true, label: "Лист врага"
  });
  DSC.registerSheet(Actor, SYSTEM_ID, DisasterSheet, {
    types: ["disaster"], makeDefault: true, label: "Лист катастрофы"
  });
  DSC.registerSheet(Item, SYSTEM_ID, MKItemSheet, {
    makeDefault: true, label: "Лист предмета"
  });
});

Hooks.once("ready", () => {
  // Публичное API для макросов: game.magicalKitties.roll(actor, {...})
  game.magicalKitties = {
    ATTRIBUTES,
    DIFFICULTIES,
    OUTCOMES,
    OPTIONAL_RULES,
    rollCheck,
    openCheckDialog,
    async roll(actorOrName, options = {}) {
      const actor = (typeof actorOrName === "string")
        ? game.actors.getName(actorOrName)
        : actorOrName;
      if ( !actor ) throw new Error("Magical Kitties: актёр не найден");
      return rollCheck(actor, options);
    }
  };
  console.log("Magical Kitties | Система готова, API: game.magicalKitties");
});
