/**
 * Модели данных системы Magical Kitties Save the Day.
 */

const fields = foundry.data.fields;

/* -------------------------------------------- */
/*  Актёр: котёнок                               */
/* -------------------------------------------- */

export class KittyData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      attributes: new fields.SchemaField({
        cute: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, max: 6, initial: 2 }),
        cunning: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, max: 6, initial: 2 }),
        fierce: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, max: 6, initial: 2 })
      }),
      owies: new fields.SchemaField({
        value: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, initial: 0 }),
        // max — это Лимит Царапин (Owie Limit): при достигнутом лимите следующая Царапина становится Травмой
        max: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, initial: 2 })
      }),
      injuries: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, max: 4, initial: 0 }),
      treats: new fields.SchemaField({
        value: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, initial: 2 }),
        max: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, initial: 2 })
      }),
      xp: new fields.SchemaField({
        value: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, initial: 0 }),
        level: new fields.NumberField({ required: true, nullable: false, integer: true, min: 1, max: 30, initial: 1 })
      }),
      talent: new fields.SchemaField({
        name: new fields.StringField({ required: false, blank: true, initial: "" }),
        used: new fields.BooleanField({ initial: false }),
        // описание, подтянутое перетаскиванием из компендиума
        desc: new fields.HTMLField({ required: false, blank: true, initial: "" })
      }),
      power: new fields.SchemaField({
        name: new fields.StringField({ required: false, blank: true, initial: "" }),
        features: new fields.StringField({ required: false, blank: true, initial: "" }),
        used: new fields.BooleanField({ initial: false }),
        desc: new fields.HTMLField({ required: false, blank: true, initial: "" })
      }),
      flaw: new fields.StringField({ required: false, blank: true, initial: "" }),
      // описание Недостатка, подтянутое перетаскиванием
      flawDesc: new fields.HTMLField({ required: false, blank: true, initial: "" }),
      // Power Up!: квирк Волшебной силы (опциональное правило Power Quirks)
      quirk: new fields.StringField({ required: false, blank: true, initial: "" }),
      // Power Up!: эпический трюк (опциональное правило Epic Stunts)
      epicStunt: new fields.SchemaField({
        text: new fields.StringField({ required: false, blank: true, initial: "" }),
        used: new fields.BooleanField({ initial: false })
      }),
      human: new fields.SchemaField({
        name: new fields.StringField({ required: false, blank: true, initial: "" }),
        problem: new fields.StringField({ required: false, blank: true, initial: "" })
      }),
      hometown: new fields.StringField({ required: false, blank: true, initial: "" }),
      biography: new fields.HTMLField({ required: false, blank: true, initial: "" })
    };
  }

  /** Наибольший атрибут — порог нокаута. */
  get maxAttribute() {
    return Math.max(this.attributes.cute, this.attributes.cunning, this.attributes.fierce);
  }

  /** Нокаут: Травм столько же или больше, чем наибольший атрибут. */
  get knockedOut() {
    return this.injuries >= Math.max(1, this.maxAttribute);
  }

  /** Сколько опыта до следующего уровня (0 — максимум). */
  get xpNext() {
    const next = CONFIG_MK.LEVEL_XP[this.xp.level] ?? null;
    return next === null ? 0 : Math.max(0, next - this.xp.value);
  }
}

/* -------------------------------------------- */
/*  Актёр: враг                                  */
/* -------------------------------------------- */

export class FoeData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      difficulty: new fields.SchemaField({
        cute: new fields.NumberField({ required: true, nullable: false, integer: true, min: 3, max: 6, initial: 4 }),
        cunning: new fields.NumberField({ required: true, nullable: false, integer: true, min: 3, max: 6, initial: 4 }),
        fierce: new fields.NumberField({ required: true, nullable: false, integer: true, min: 3, max: 6, initial: 4 })
      }),
      owies: new fields.SchemaField({
        value: new fields.NumberField({ required: true, nullable: false, integer: true, min: 0, initial: 0 }),
        max: new fields.NumberField({ required: true, nullable: false, integer: true, min: 1, initial: 3 })
      }),
      category: new fields.StringField({ required: false, blank: true, initial: "" }),
      reactions: new fields.StringField({ required: false, blank: true, initial: "" }),
      notes: new fields.HTMLField({ required: false, blank: true, initial: "" }),
      ingredients: new fields.HTMLField({ required: false, blank: true, initial: "" })
    };
  }

  /** Враг выведен из игры, когда Царапин не меньше лимита. */
  get knockedOut() {
    return this.owies.value >= this.owies.max;
  }
}

/* -------------------------------------------- */
/*  Актёр: Катастрофа                            */
/* -------------------------------------------- */

export class DisasterData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      difficulty: new fields.SchemaField({
        low: new fields.NumberField({ required: true, nullable: false, integer: true, min: 3, max: 6, initial: 4 }),
        high: new fields.NumberField({ required: true, nullable: false, integer: true, min: 3, max: 6, initial: 4 }),
        note: new fields.StringField({ required: false, blank: true, initial: "" })
      }),
      reactions: new fields.StringField({ required: false, blank: true, initial: "" }),
      notes: new fields.HTMLField({ required: false, blank: true, initial: "" }),
      ingredients: new fields.HTMLField({ required: false, blank: true, initial: "" })
    };
  }

  /** Строка сложности: «4» либо «3–5». */
  get difficultyLabel() {
    const { low, high, note } = this.difficulty;
    const base = low === high ? `${low}` : `${low}–${high}`;
    return note ? `${base} (${note})` : base;
  }
}

/* -------------------------------------------- */
/*  Предметы: Талант, Волшебная сила, Недостаток, Бонусное свойство */
/* -------------------------------------------- */

export class ItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      description: new fields.HTMLField({ required: false, blank: true, initial: "" })
    };
  }
}

/** Константы, нужные внутри моделей (из config.mjs, без циклических импортов). */
const CONFIG_MK = {
  LEVEL_XP: [0, 5, 6, 6, 7, 7, 8, 8, 9, 9]
};
