# Confirmed content update — 10 December 2026

Implements the confirmed Tracker audit findings through Tau 45.0.1. Data sources are per-section JSON under `wf-tracker/data`; `public/assets/tracker-data.json` is generated. Honoria and recurring tasks remain in their existing TypeScript configuration path.

## Collection changes

- Four missing frames, verified weapons and ability equipment, three subsumes, construction/Prime part collections, and the missing permanent quests/prologue chapters.
- 39 new Mods with exported ranks/compatibilities, 13 Arcanes, two Atragraph families, 109 absent official relic IDs and 27 MK IV Railjack turrets.
- Confirmed June omissions, Nightwave/Fables, Mesa Heirloom, Dog Days, Narin/Citrine Prime, Icebind, Taubound, Conquera, Movember and Tau collections.
- 38 named Honoria and current acquisition text for Make Your Own Fate, without changing its existing ID.
- Tau standing, Icebind/Cryobells, vendor limits, permanent KIM/Informer/Ante goals and claim tasks. Scheduled Tennobaum rewards remain outside current collection totals until 6 January 2027; nothing is automatically checked as owned.
- Correct exported spelling/word order where the audit used a shorthand (for example Dax Daybreak Syandana, Daman Daybreak Sugatra and Heavy Blade Ignakk Skin). The campaign’s generic Glyph Display is represented as Glyph Display, rather than inventing a Conquera-specific product.

## Progress preservation

`contentVersion` marks the migration. It runs on stored state and imported older backups. Before the first stored-state conversion, the original JSON is retained under `wf-tracker-state-before-20261210` when storage allows. Old key/value maps remain present for recovery; canonical keys copy progress without deleting personal goals, notes, numerical values, settings or unrelated keys. Repeating the migration does not undo a subsequent uncheck.

- Banshee augment/equipment/palette corrections and Railjack spelling/bonus changes preserve all suffixes and notes.
- Shared Sirius & Orion Mastery/Lens merge completion from either old per-son cell; build cells stay separate.
- Relic keys now include their era. Previously shared code progress is copied only to eras in the original dataset, keeping newly added same-code relics unchecked.
- Magus Phase is rank 5 in both tables and total calculations; older Operator Arcanes retain rank 3.
- Eight Tethyan Parchment Tatters use their official unique IDs. Piece A–H is a display disambiguator, not an asserted in-game name.
- MK IV ownership is tracked in either mode, while unpublished bonus maxima remain absent. Ability equipment does not invent independent mastery requirements.
- The 36-purchasable-slot goal starts unchecked even if the old 20-slot goal was complete; the historical check is retained in state.

## Acquisition-only changes

Existing entries are retained for returning Nightwave, Plague Star and platform rewards. Prime Legends permanently unvaults ten existing sets; it does not create duplicate gear. Current tasks identify permanent sources and changed weekly limits. Xaku Prime/Quassus Prime/Trumna Prime, and later Lavos Prime/Cedo Prime/Dual Zoren Prime, remain in collection data after vaulting. Previously owned relics remain valid.

The earlier shop item labelled A Byte-Sized Adventure is represented by its current identity What Fables Are Made Of; the real A Byte-Sized Adventure is also added. This checkout had neither song key, so no existing key was repurposed.

## Deliberately unchanged

- Generic/hidden quest, Portau and four Fables Honoria whose display texts or unlock conditions were not verified.
- New Codex enemy/object variants without an authoritative complete scan list.
- MK IV random bonus maxima; extra exported Fornax/seasonal Eskhatos assets whose current obtainability was not established; Verdant/World Seeder ephemera identity conflict.
- Unenumerated Dojo decoration batches, individual Sigma Solstice armor-piece identities, exact Hex date-scene names, and unspecified hairstyles/auxiliary pieces.
- Future Tau Steel Path trophies and unreleased Heirloom previews.
- Unrelated cleanup of the legacy Extra grouping, dormant Big Goals defaults, or combat-stat systems absent from the Tracker.

## Official sources

- [Update 43](https://www.warframe.com/en/patch-notes/pc/43-0-0), [MK IV release](https://www.warframe.com/en/patch-notes/pc/43-0-5), [Amir’s Shockwave](https://www.warframe.com/en/patch-notes/pc/43-5-0).
- [Iceblade of Narin](https://www.warframe.com/en/patch-notes/pc/44-0-0), [Icebind](https://www.warframe.com/en/patch-notes/pc/44-1-0), [Archimedea correction](https://www.warframe.com/en/patch-notes/pc/44-0-3).
- [Tau](https://www.warframe.com/en/patch-notes/pc/45-0-0), [45.0.1 requirements/Rainseeds](https://www.warframe.com/en/patch-notes/pc/45-0-1), [Prime Legends](https://www.warframe.com/en/shop/prime/legends).
- [Official export index](https://content.warframe.com/PublicExport/index_en.txt.lzma), [official drop tables](https://warframe-web-assets.nyc3.cdn.digitaloceanspaces.com/uploads/cms/hnfvc0o3jnfvc873njb03enrf56.html).
- [Nightwave](https://www.warframe.com/en/nightwave), [Dog Days](https://www.warframe.com/en/news/dog-days-2026), [Taubound](https://www.warframe.com/en/news/epoch-operation-taubound), [Conquera](https://www.warframe.com/en/qtcc), [Tennobaum](https://www.warframe.com/en/tennobaum), [Tau claims](https://www.warframe.com/en/tau/events).

## Verification

- 18 tests passed across the app-shell and content-migration suites.
- Production build, `data:check` and `git diff --check` passed.
- Browser checks verified migrated backup creation, persistent rank-5 Arcane cells, independent Tatters/relic eras/Drippy UI purchases, renamed Mods, shared Sirius & Orion cells, ability equipment and MK IV ownership.
- AXE reported zero violations on nine affected screen states, including completed Honoria and tasks. Shared text contrast, search naming and completed-row readability were corrected.
- Initial bundle and four component-style warning budgets still emit warnings; the build succeeds. These checks do not cover every setting combination.
