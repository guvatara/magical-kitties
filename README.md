# Magical Kitties Save the Day — система для Foundry VTT

Неофициальная реализация настольной ролевой игры **Magical Kitties Save the Day** (2-е издание,
Matthew J. Hanson, Justin Alexander, Michelle Nephew; Atlas Games) для Foundry Virtual Tabletop.

## Лицензия и атрибуция

Текст правил Magical Kitties Save the Day открыт под
[Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/)
(«Magical Kitties Open License», https://atlas-games.com/openkitties).

> Based on the material for Magical Kitties, licensed by Trident, Inc. d/b/a Atlas Games®,
> under Creative Commons Attribution-ShareAlike 4.0 International license 4.0 ("CC-BY-SA 4.0")

Изменения: правила пересказаны и сведены в модель данных Foundry (акторы, предметы, броски).
Тексты и оформление этого пакета также распространяются под CC BY-SA 4.0.

«Magical Kitties Open License Logo ©2026 Trident, Inc. The Magical Kitties Open License Logo
and Magical Kitties are trademarks of Trident, Inc., and are used with permission.»

Подробности об атрибуции и о том, что не входит в репозиторий, — в [NOTICE.md](NOTICE.md).
История версий — в [CHANGELOG.md](CHANGELOG.md).

## Что внутри

- **Компендиумы** (папка `packs/`, 42 пака):
  - `Таланты` — 36 карт Талантов (название + описание, как в колоде Kitty Cards);
  - `Волшебные силы` — 36 сил, у 35 из них перечислены Бонусные свойства из основной книги;
  - `Недостатки` — 36 карт Недостатков;
  - `Волшебные силы (Power Up!)` — 36 новых сил из дополнения Power Up! с бонусными свойствами;
    у 12 сил из основной книги (Alter Body, Catfish, Energy Deflection, Flight, Healer, Nullify, Shadow Form,
    Sight Beyond Sight, Sound Master, Super Strength, Teleport, Zap) в описание добавлен блок новых
    Бонусных свойств из Power Up!;
  - `Alien Invasion: приключения` — журнал из 19 глав: трекеры Sympathy/Sabotage и рецепты эпизодов,
    Adventure I (4 эпизода, Cliffhanger, Interlude), Adventure II (5 эпизодов, Big Finale A–D, финальные зацепки);
  - `Персонажи: Alien Invasion` — 19 журналов (Ms. Berry, Zeablebrok & Zoby, Zilberg, Zave, Zonga, Zipzoo,
    Zelanoid Security Guards, советники Zargarius/Zetto/Zimdelin/Zot/Zundiliumpus, студенты Zarabelle/Zak и Zoee/Zat/Zwipper)
    плюс групповые страницы «Human Sympathizers», «Zelanoid High Council», «Zelanoid Students»; у каждого —
    описание, Статы, «Проблемы» и «Идеи для приключений»;
  - `Локации: Alien Invasion` — 29 локаций (7 Happy Glade + 22 на материнском корабле, папки
    по секторам Orange / Blue / Violet), у части — «Идеи для приключений»;
  - `Королевства Fantastica` — 9 журналов (Dolls, Fairies, Frost, Mirrors, Sails, Salt, Towers, Webs, Whiskers),
    у каждого 4 страницы: «Королевство», «Правитель и проблемы» (принцесса/принц, Princess/Princely Problems,
    Баба-яга и др.), «Локации» (нумерованные места), «Проблемы королевства»;
  - `Fantastica: приключения` — 7 глав: Castle-Sitting, Magical Quest, Royal Pains, False Flag,
    Other Adventure Ideas, Adventure Recipes;
  - `Персонажи: Fantastica` — 3: Cinderella, Scarlet (Little Red Riding Hood), Midnight — описание,
    Статы, «Проблемы» (принцессины), «Идеи для приключений»;
  - `Проблемы: Fantastica` — 13 в двух папках: «Проблемы принцесс» (Secret Training, Kidnapped,
    Unhappily Engaged, Trapped, Swallowed, Impossible Task, Cursed) и «Проблемы королевств»
    (Dangerous Portal, A Curse Over All the Land, The Big Bad, Magic Wasteland, Whiteclaw,
    Queen Carnelia — ранг 5) — описание, ранг, статы, агенда, идеи;
  - `Враги: Fantastica` — 10: Magic Mirror (3/3/5/4), Wickerling (2/3/4/4), Nine-Tailed Fox (4/3/5/4),
    Carnivorous Plant (4/5/3/5), Phantasmal Wolf (—/4/3/5), Cloudland Giant (6/3/3/4), Kraken (6/4/3/6),
    Kelpie (3/3/4/5), Manticore (5/4/3/5), Rusalki (3/3/4/4);
  - `Катастрофы: Fantastica` — 9: Creeping Thorns (3), Dragonfire (5), Eternal Day (4), Eternal Night (4),
    Eternal Rain (4), Eternal Winter (3), Infestation (3), Rapid Decay (3), Terrible Stench (3);
  - `Персонажи: Kitty Noir` — 17 журналов: Archibald «Archie» Irving, Blackjack, Buster & Bruiser, Charles DeMille,
    Ditzy DeMille, Dorothy Yassin, Evelyn Ace, Fern Leonetti, Frankie Diamond, Giroux, Harvey Yassin, Ivy Irving,
    Johnny Leung, Juanita Herrera, Leonard Gillespie, Mabel Novik, A.S. Ramlee — описание, Статы,
    «Неразгаданные дела», «Идеи для приключений»;
  - `Kitty Noir: приключения` — журнал из 6 глав: Adventure Recipe: Blackmailed, Adventure Recipe: The Heist,
    Examples of Heist Adventures, Series Recipe: An Ongoing Mystery, Sample Adventure: The Priceless Paintings,
    Ingredients for Adventure Recipes;
  - `Проблемы: Kitty Noir` — 13 проблем-дел: Timeless Enterprises (5), Cover Up (1), Stolen Goods (2),
    Missing Person or Critter (3), Blackmail (3), Con Artist (3), Bank Robbery (4), Sabotage (3), Framed (3),
    Reign of the Rat King (4), Subliminal Messaging (4), Gargoyle Rebellion (4), Clocktower Demolition (4);
  - `Локации: Kitty Noir` — 34 локации по 7 районам (1st–6th Avenue + Outskirts): Greenacre Apartments,
    Poppy's Pharmacy, The Irving Estate, Clocktower, The Timeless Enterprises Building, Rat Town, The Docks,
    Timeless Sound Stage, Big Cat Circus…;
  - `Враги: Kitty Noir` — 10 врагов: Kitty Cat Burglar (2/4/5/4), Feline Fatale (4/3/4/5), Animal Catcher,
    Getaway Driver, Mobster, Timeless Agent, City Pigeon, City Rat, Sewergator (4/4/4/4), Gargoyle (4/3/3/6);
  - `Катастрофы: Kitty Noir` — 10: Bad News (3), Hard Rain (3), Circus Escape (4), Broken Clocktower (5),
    Film Shoot (3), Enchanting Song (3), Pigeon Storm (3), Lost Memories (3), Poison Gas (3), Criminal Takeover (4);
  - `Mars Colony: Save the First Colony Base` — журнал из 9 глав: завязка (Welcome to Mars), Hometown Problems
    (Triple Trouble: Mechanicals / Missing Geologist / Haywire Tech), детали, завязка, Сцены 1–4 и Финал;
  - `Персонажи: Mars Colony` — 13 журналов (Commander Jamila Abassi, Anita, Bandit, Beatrice, Emma Brooks,
    Octavia Brooks, Adrian Choi, Elder Songbird, Rosario Huerta, Rani Kumar, Doctor Femi Okafor, Rafael Ortiz,
    Ethan Spooner): описание, Статы, «Проблемы человека» (с рангом), «Идеи для приключений»;
  - `Проблемы: Mars Colony` — 9: Cabin Fever (1–4), Homesick (1–4), Lonely (1–4), Ashby Industries (4),
    Colony-Wide Suspicion (3), Forbidden Zone (5), The Matriarch (4), Mega-Storm (1), Rogue AI (3);
  - `Локации: Mars Colony` — 14 журналов: First Colony Base 1 (13 страниц — описание, 11 комнат
    Airlocks…Virtual Reality Chamber, идеи для приключений), Construction Site 2, Signal Tower 3,
    Abandoned Outpost 4, Cavern System 5–8 (Crystalline Castle, Lava Tubes, Sealed Well, Subterranean River),
    Alien Sites 9–14 (Broken Portal, Hidden Observatory, Invisible Tower, Stone Circle, Temple Ruins,
    Zelanoid Crash Site);
  - `Враги: Mars Colony` — 8 врагов: Bioengineered Predator (Big Kitty, 3/3/4/6), Scheming Scientist (Human),
    Mind-Controlling Parasites (Really Little Critter, Cute 4 / Cunning 5, остальное — от носителя),
    Ancient Mechanical, Artificial Intelligence, Ancient Laser Turrets, Stone Guardian, Giant Worm (Really Big Alien);
  - `Катастрофы: Mars Colony` — 8: Damaged or Missing Equipment (3), Dust Storm (3), Haywire Terraforming Tech (3),
    Incoming Meteor (5), Lost Communication with Earth (3), Solar Flare (3), Martian Artifact (4), Unprotected on Mars (3);
  - `Wild Ones: Save the Golden Guardian` — журнал из 7 глав: завязка (Adventure Hook), сцена у Камня Мудреца,
    сцены поиска Эмбер (Magpie Twins, Nervous Skunk, Rival Search Party, Roaming Wolf Pack, Busy Beavers,
    Raccoon in a Snare, Trapper's Tent…), Финал и «Ещё приключения»;
  - `Персонажи: Wild Ones` — 20 журналов (Wild Ones, Lightpaw, Amber, Corey, Smudge, Boggarts, Ferro, Dizzy,
    Kobolds, The Lake Monster, Blaze, The Magpie Twins, Nature Sprites, Oros, Old Guard Beavers, Prairie Dogs,
    Daisy, Parsnip, Ursula, Wolf Pack): описание, Статы, «Идеи для приключений»;
  - `Проблемы: Wild Ones` — 6 проблем города: Dryad Uprising (1), Eternal Sleep (2), Magical Drought (3),
    Sabotaged Fairy Circle (3), Underground Heist (2), Wilderness Chemical Spill (3) — описание, ранг, статы,
    «Агенда» и «Идеи для приключений»;
  - `Локации: Wild Ones` — 17 журналов (Railway 1, Abandoned Mine 2, Deep Forest 3, Red Range Hills 4,
    Broken Bridge & Lost Lagoon 5–6, Crooked Creek & Little Lake 7–8, Misty Marsh 9, Beaver Dam & Black Boulder 10–11,
    Underwilds 12, Waterfall Bridge / Waterfall & Silver Cavern 13–14, Great Pond Dock & Moon Island 15–17,
    Fairy Circle 18, Old Farm 19, Sage’s Stone 20, Windy Ridge & Edgewoods 21–22, Land of Lost Things 23,
    Squirrel Market) — «Описание» + «Идеи для приключений»;
  - `Враги: Wild Ones` — 11 врагов: Dryad, Werewolf (реакции в человеческом и волчьем облике),
    Bigfoot, Porcupine, Skunk, Jackalope, Sea Serpent, Thunderbird, Turthill, Animated Tree, Witch House;
  - `Катастрофы: Wild Ones` — 8: Avalanche (5), Caustic Chemicals (3), Downed Power Line (3), Flood (4),
    Insect Invasion (3), Shortage (3), Sinkhole (3), Tornado (5);
  - `Враги: Alien Invasion` — 5 врагов: Fusion-Bot, Animatronic Attacker, Power Armor,
    Central Computer, Mining-Bot (с Реакциями, описанием и Идеями для приключений);
  - `Катастрофы: Alien Invasion` — 4: Hull Breach (сложность 6), Red Alert (4), Robot Uprising (5),
    Zone-Out Machine (4);
  - `Персонажи: Ривер-Сити` — 14 персонажей Supporting Cast (Preeti Bachchan, Beep-Bop, Franka Bell,
    Alchemilla Brown, Cici/Bibi/Riri, Philip Hall, Brigham Hoyle, Elise Keen, Carleigh и Felicia Montgomery,
    The Nicnevin, Belinda Pickett-Hall, Skathi, Talking Books): описание, Статы, страница «Проблемы человека»
    с рангом и текстом;
  - `Враги: Ривер-Сити` — 9 врагов из книги River City (тип, Лимит Царапин, сложности,
    Реакции, описание, Идеи для приключений);
  - `Катастрофы: Ривер-Сити` — 5 Катастроф (сложность или диапазон, Реакции, описание, зацепки);
  - `Локации: Ривер-Сити` — 33 локации журналами по районам (Town Square, On the River, Pill Hill,
    Green Hills, Lawnwood, The Outskirts), у каждой страница «Описание» и, где есть, «Идеи для приключений»;
  - `Враги (книга правил)` — 35 врагов из основной книги (Kitten, House Kitty, Ghostly Kitty, Zombie Kitty, Bobcat,
    Pixie, Pesky Kid, Hometown Citizen, Ghost, Hopping Vampire, Witch, Troll, Bug, Frog, Songbird, Squirrel!,
    Unicorn, Elephant, Lap Dog, Guard Dog, Bird of Prey, Snake, Bear, Dragon, Robo-Vac, Worker-Bot, Tangle Vine,
    Evil Sword, Battle-Bot, Trippil, Hyper-Intelligent Raccoon, Zelanoid, Alien Ooze, Space Whale, Witch’s Familiar);
  - `Катастрофы (книга правил)` — 7: Cursed, Earthquake, Haunted, Magical Storm, Magical Plague, Sinking Ship, WildFire;
  - `Power Up!: правила и эпические угрозы` — журнал из 9 глав: Optional Rules (Working Together),
    Power Quirks (таблица квирков), Beyond Level 10, Playing With Powers, Epic Series, Epic Stunts,
    Epic Problems (чанки), Epic Threats (The Empty, Sorlana, Varlin Empire), Epic Foes
    (Mecha-Raccoon с чанками, Kai-Borg, Immortal Sorcerer);
  - `Приключение: Save the Library!` — журнал из 25 глав-страниц (полный текст приключения River City, стр. 23–35:
    завязка, портальные тома, совет книжных королевств, сцены в томах, финал);
  - `Проблемы города: Ривер-Сити` — 9 Problems (Baba Yaga, Chemical Spill, Dinosaur Collectors, The Toymaker,
    The Mice Resistance, Neighborhood Burglars, Hyper-Intelligent Raccoons, Roughnecks, Fimbulwinter) с рангом,
    статами, Агендой и Идеями для приключений.
  Тексты — на английском (оригинал книг и карт, CC BY-SA 4.0); интерфейс — на русском,
  термины взяты из официальной русской шпаргалки ведущего (Милый/Хитрый/Свирепый, Царапины,
  Травмы, Лакомства, Талант, Волшебная сила, Недостаток, Бонусное свойство, Катастрофа).
- **Актёры**
  - `kitty` — Котёнок: три атрибута (Милота/Cute, Хитрость/Cunning, Отвага/Fierce), Ушибы
    (значение и Предел), Травмы, Угощения, Опыт и уровень, Талант, Магическая сила,
    Недостаток, Человек (имя и проблема), Городок, заметки.
  - `foe` — Враг: тип (category), сложности проверок по трём атрибутам, Царапины и Лимит, Реакции,
    описание, Идеи для приключений.
  - `disaster` — Катастрофа: сложность (3–6 или диапазон), Реакции, описание, Идеи для приключений.
- **Предметы**: `talent`, `power`, `flaw`, `bonusFeature` — название и описание.
- **Настройки мира — переключатели опций Power Up!** (Game Settings → Magical Kitties):
  `Вместе (Working Together)`, `Квирки силы (Power Quirks)`, `Выше 10 уровня (Beyond Level 10)`,
  `Эпические трюки (Epic Stunts)`. Каждый по умолчанию выключен; включённый добавляет на лист котёнка
  соответствующее поле/подсказку (квирк, эпический трюк, подсказка «Вместе», строка про уровни выше 10).
- **Проверки**: кнопка на атрибуте открывает диалог (сложность 3–6, Талант +1, Сила +2,
  бонусные кубики, автоматический штраф −1 за каждую Травму), затем бросается пул d6.
  В чате — кубики, число успехов, степень успеха и подсказки по осложнениям/бонусам.
- **Счётчики**: «+ Царапина» применяет правило (на лимите и выше — уже Травма), Обездвижен при
  Травмах ≥ наибольшей характеристики, кнопка «Новая серия» сбрасывает Царапины и восстанавливает Лакомства.

## Материалы

Правила и карты взяты из официальных PDF (книга правил 2e,
Power Up!, River City, Big Adventure, дополнения, колода Kitty Cards, русские шпаргалка и бланки).

## Как считаются успехи

| Успехов | Результат | Осложнение / бонус |
| --- | --- | --- |
| 0 | Провал | осложнение; +1 Опыт котёнку |
| 1 | Успех, но… | осложнение |
| 2 | Успех | — |
| 3 | Успех, и… | бонус |
| 4+ | Супер-успех! | супер-бонус |

Успех — кубик, выпавший на число, равное сложности или больше.

## API для макросов

```js
// бросить проверку без диалога
await game.magicalKitties.roll("Имя котёнка", { attribute: "cute", difficulty: 4, useTalent: true });
```

## Установка

**Через Foundry (обновляемо):** в разделе *Game Systems → Install System* вставьте ссылку на манифест:

```
https://github.com/guvatara/magical-kitties/releases/latest/download/system.json
```

**Вручную:** скачайте `magical-kitties.zip` из [последнего релиза](https://github.com/guvatara/magical-kitties/releases/latest),
и распакуйте в `Data/systems/magical-kitties/` (в корне архива лежит `system.json`).

Требуется Foundry VTT v13–v14 (проверено на 14.371).

## Что НЕ входит в репозиторий

Сканы и арт из книг Atlas Games в репозиторий не попадают: комикс «The Big Adventure», ширма и воркбук
GM Kit, постеры-карты (`packs/maps`), русские листы-сканы. Эти материалы защищены авторским правом и не
покрыты CC BY-SA. Если у вас есть легальные PDF, вы можете собрать соответствующие паки у себя локально
(ассеты кладутся в `assets/comics/`, `assets/gm-kit/`, `assets/maps/`, `assets/ru-sheets/` — паки `packs/comic-big`,
`packs/gm-kit`, `packs/maps` в репо отсутствуют вместе с ними).

## Русские карты (перевод 108 карт)

- `cards-ru/flaws-ru.pdf`, `powers-ru.pdf`, `talents-ru.pdf` — русские версии трёх колод Kitty Cards
  (по 36 карт; оригинальный арт и вёрстка сохранены, англоязычный текст заменён русским).
- Источник перевода: `/home/guvatara/rpg-books/mk/mc-cards-ru.json`, генератор `gen_cards.py`
  (Pillow: рендер 300 dpi, затирание строк цветом полосы, набор Rubik + Nunito).

## Двуязычные предметы (Таланты / Волшебные силы / Недостатки)

- Названия: `Русское (English)`; описание: сначала русский перевод, затем `<hr />` и оригинальный
  английский текст (блоки «Бонусные свойства» остаются как есть).
- Пересборка: `/home/guvatara/foundry/_bilingual.mjs` (источник — `mc-cards-ru.json` из `mk/`),
  бэкап английских версий — `/home/guvatara/rpg-books/mk/packs-backup-en/`.
- Лист предмета показывает описание через ProseMirror-редактор (`{{editor}}`), поэтому HTML
  отображается как текст с разметкой, а не как исходник.

### Двуязычные силы Power Up!

- `pu-powers` (36 сил) — тоже двуязычные: имя `Русское (English)`, описание — перевод (основной текст + «Бонусные свойства»)
  , затем `<hr />` и оригинал. Переводы — `/home/guvatara/rpg-books/mk/pu-powers-ru.json`,
  скрипт — `/home/guvatara/foundry/_bilingual_pu.mjs`.

- У базовых 36 Волшебных сил переведены и «Бонусные свойства» (ru-блок перед `<hr />`, включая добавки Power Up!):
  `/home/guvatara/rpg-books/mk/powers-bonus-ru.json`, скрипт `/home/guvatara/foundry/_bilingual_bonus.mjs`.

## Оформление листа котёнка (как печатный лист)

- Стили — секция `.mk-kitty` в `styles/kitty.css` (скоуп только котёнок, лист Врага не тронут):
  кремовый фон, цветные полосы-заголовки (Талант/Сила — синие, Недостаток — красная, Царапины — красная,
  Травмы — тёмно-красная, Лакомства — оранжевая), характеристики-кружки Милый (бирюза) / Хитрый (синий) /
  Свирепый (тёмно-синий), точки-лапки у счётчиков, блоки БО и «Описание котёнка».
- Шаблон `templates/actor/kitty.hbs`; «Имя игрока» хранится в `flags.[magical-kitties].player`
  (в шаблоне читать через `document.flags.[magical-kitties].player`, `name="flags.magical-kitties.player"`).
- Бэкап прежнего вида: `/home/guvatara/rpg-books/mk/backup-ui/`.

### Вкладки и прокрутка (v0.37.0)

- Лист котёнка разбит на три вкладки (`static TABS` в `sheets.mjs`): «Котёнок» (описание, характеристики, счётчики, БО),
  «Талант и сила» (талант, волшебная сила, квирк, эпический трюк, недостаток), «Хозяин и мир» (город, хозяин и его проблема).
  Шаблоны: `kitty-header.hbs`, `kitty.hbs`, `kitty-powers.hbs`, `kitty-world.hbs`; навигация — `templates/generic/tab-navigation.hbs`.
- Причина пропажи прокрутки: `ApplicationV2` ставит `.window-content { overflow: hidden }`. Решение: у каждой вкладки
  `scrollable: [""]` + CSS `.mk-kitty-wrap .tab { overflow-y: auto; flex: 1 1 auto; min-height: 0 }`;
  для одиночных листов (Враг, Катастрофа, предмет) — `.window-content > .mk-sheet { overflow-y: auto }` и `scrollable: [""]` в PARTS.
- В `_preparePartContext(partId, context, options)` (именно такой порядок аргументов в v14!) ставится `context.tab = context.tabs[partId]`.

### Вкладки листа Врага (v0.38.0)

- Враг разбит на три вкладки: «Статы» (сложности, Царапины, Реакции), «Описание», «Приключения» (идеи).
  Шаблоны: `foe-header.hbs`, `foe.hbs`, `foe-desc.hbs`, `foe-adv.hbs`; окно — `contentClasses: ["mk-foe-wrap"]`.
- Лист Врага получил кремовый фон и круглый портрет, как у котёнка (рамка синяя, 76px).
- Внимание: переменные `--mk-*` объявлены на `.window-content.mk-foe-wrap`, иначе шапка (она вне `.mk-sheet`) получает цвета тёмной темы.

### Вкладки листа Катастрофы (v0.39.0)

- Катастрофа: вкладки «Статы» (сложность 3–6 + уточнение, Реакции), «Описание», «Приключения» —
  шаблоны `disaster-header.hbs`, `disaster.hbs`, `disaster-desc.hbs`, `disaster-adv.hbs`;
  использует тот же конверт `mk-foe-wrap` (кремовый фон + табы), что и лист Врага.

### Перетаскивание на лист котёнка (v0.40.0)

- `KittySheet._onDropItem(event, item)`: перетаскивание предмета из компендиума прямо на лист заполняет поля:
  Талант → `system.talent.name`, Волшебная сила → `system.power.name` + `system.power.features`
  (берётся часть описания после «Бонусные свойства»), Недостаток → `system.flaw`. Отметки used сбрасываются.
  Документ предмета в актёра НЕ копируется (у актёра нет встроенных предметов).
- Остальные типы предметов уходят в `super._onDropItem`.
- В шаблоне `kitty-powers.hbs` — подсказка «Перетащи Талант, Волшебную силу или Недостаток на лист…».

### Описание сброшенного предмета (v0.41.0)

- В данных котёнка появились `system.talent.desc`, `system.power.desc`, `system.flawDesc` (HTMLField): при дропе
  туда кладётся описание предмета; если в описании есть русские абзацы, остаются только они (перевод дописан к оригиналу).
- У силы блок «Бонусные свойства» из описания вырезается (`#powerBaseDesc`) — он идёт в `system.power.features`.
- В `kitty-powers.hbs` описание выводится под полем в блоке `.mk-desc` (окно 9rem со скроллом).
