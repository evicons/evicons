# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). All packages, `@evicons/react`, `@evicons/svg`, (from 0.9.0) `@evicons/vue` and (from 0.13.0) `@evicons/react-native`, share one version.

## [Unreleased]

## [0.13.0] - 2026-12-20

### Added

- `@evicons/react-native`: React Native components for all 92 icons, for Expo and bare apps, with the component names of `@evicons/react`. They draw with `react-native-svg` (peer dependency, next to `react` and `react-native`). Props: `size`, `color` (default `#000`, because React Native has no inherited `currentColor`), `strokeWidth`, `absoluteStrokeWidth` and `title`; all other props go to the `Svg` component, children follow the icon's shapes, and the ref is forwarded to `Svg`. Icons are hidden from VoiceOver and TalkBack by default; a `title`, `accessibilityLabel` or `aria-label` makes the icon an image with that name. Filled map markers take `fill` for the pin and `color` for the sign. Tree-shakable ESM with TypeScript types, single icons under `@evicons/react-native/icons/<name>`. The icon modules are generated from the same sources as the React and Vue ones.
- Documentation: "React Native" (README and evicons.dev/docs#react-native).

## [0.12.0] - 2026-11-25

### Added

- 2 icons, 92 in total: `marker-blocked` and `marker-planned` (marker), the map pins for the two status icons of 0.11.0, with the same signs in the pin head: the no-entry bar and the three dots. Every `status-*` icon now has a marker of the same name.

## [0.11.0] - 2026-11-17

### Added

- 5 icons, 90 in total:
  - `energy-kwh` (energy): energy in kilowatt-hours, the letters kWh in the EVicons letter set (new letter h), next to `power-kw`.
  - `battery-level` (energy): the state of charge of the vehicle battery, a battery with three bars and room for more.
  - `scheduled-charging` (power): charging at a planned time, a calendar sheet with the small bolt; `charging-time` (the clock) stays the duration.
  - `status-blocked` (status): the charge point cannot be reached, the bar of the no-entry sign in the status frame. OCPI `EVSE.status=BLOCKED`.
  - `status-planned` (status): planned or under construction, three dots in the status frame. OCPI `EVSE.status=PLANNED`.
- `@evicons/svg/ocpi.json` maps the two new status values; eight of the nine `EVSE.status` values now have an icon (`REMOVED` has none). The status colour examples in the docs gain `--status-blocked` and `--status-planned`.

## [0.10.1] - 2026-11-17

### Changed

- `motorcycle-electric` is redrawn as a scooter: small wheels, a seat, a footboard and a handlebar, with the small bolt above the seat. The old drawing (two large wheels and a frame) read as a bicycle next to `bike-electric`. Name, meaning and metadata are unchanged.
- `power-outage` is redrawn as the full bolt with a cross at its lower right. The torn bolt of 0.7.0 lost its crack at 16 px and read as a plain thin bolt. Name, meaning and metadata are unchanged.

## [0.10.0] - 2026-11-17

### Added

- 1 icon: `plug-type-e` (connector): Type E socket (CEE 7/5, the French socket with an earth pin; household AC in France, Belgium, Poland and the Czech Republic), shown as the socket face seen from the front like `plug-schuko`: the same recess and contact holes, with the earth pin as a ring at the top instead of Schuko's earthing clips. OpenStreetMap `socket:typee` (more often tagged at charging stations than `socket:schuko`) and OCPI `Connector.standard=DOMESTIC_E`.
- Search tags in Italian, Spanish, Dutch and Polish for every icon (`tags.it`, `tags.es`, `tags.nl`, `tags.pl` in the metadata and `icons.json`), next to English, German and French. The gallery on evicons.dev searches all seven languages; it now matches tags at the start of a word and lists whole-word matches first, so that "car" no longer finds "recarga". In the metadata schema the four new languages are optional, so existing metadata files stay valid; every EVicons icon carries all seven.

## [0.9.0] - 2026-11-17

### Added

- `@evicons/vue`: Vue 3 components for all 84 icons, with the same names, props (`size`, `strokeWidth`, `absoluteStrokeWidth`, `title`) and accessibility rules as `@evicons/react`. Other attributes (`class`, `style`, `aria-*`, `data-*`, listeners) fall through to the `<svg>`, slot content follows the icon's shapes. Tree-shakable ESM with TypeScript types, single icons under `@evicons/vue/icons/<name>`, server rendering in Nuxt and with `vue/server-renderer` (the `<title>` id comes from Vue's `useId`). Peer dependency `vue@^3.5.0`. The icon modules are generated from the same sources as the React ones (#1).
- Documentation: "Vue" (README and evicons.dev/docs#vue) and "Iconify" (README and evicons.dev/docs#install): EVicons is on Iconify with the prefix `evicons`.

## [0.8.0] - 2026-11-04

### Added

- OCPI values in the metadata: the optional `ocpi` field lists the values of the OCPI Locations module an icon stands for, as `<Object>.<field>=<VALUE>` (`Connector.standard=IEC_62196_T2`, `EVSE.status=AVAILABLE`, `Location.energy_mix.is_green_energy=true`). The share of solar power (`energy_sources`) is not mapped: any share would not mean solar charging, so apps derive `solar-charging` from its `percentage`. 32 icons carry 47 values: 41 defined in OCPI 2.2.1 and 6 defined only from OCPI 2.3.0 (`Connector.standard=MCS`, `Connector.standard=SAE_J3400` for NACS, the two Plug & Charge `Connector.capabilities`, and the parking restrictions `EMPLOYEES` and `TENANTS`): every connector face, `current-ac`/`current-dc` (`power_type`), `charging-cable`/`charging-socket` (`format`), six `status-*` icons (`EVSE.status`), `card-terminal` and `charging-card` (`EVSE.capabilities`), `plug-and-charge`, `parking-charging`, `restricted-access`, `motorcycle-electric` (`EVSE.parking_restrictions`), `highway-charging`, `fuel-station-charging`, `shop-charging`, `destination-charging` (`Location.parking_type` and `facilities`), `green-power` (`Location.energy_mix.is_green_energy`). The linter accepts only fields and values copied from the spec (`tools/lib/ocpi.ts`) and checks that a value belongs to one icon at most. Tesla's own `TESLA_S` and `TESLA_R` are not mapped to `plug-nacs`.
- `@evicons/svg/ocpi.json`: an index from each OCPI value to its icon name. `icons.json` (package and evicons.dev/icons.json) carries `ocpi` per icon, and evicons.dev/llms.txt lists the values next to each icon.
- Two more OpenStreetMap tags: `wheelchair=yes` on `accessible-charging` and `support=street_lamp` on `streetlight-charging` (OSM wiki Key:wheelchair and Key:support, retrieved 2026-11-04).
- 1 icon: `register-verified` (station): listed in an official charging point register, for example the national register kept by the regulator (data from the authority, not from users). A record card with the edge of the next card behind it, the small solid bolt and a check mark: the official counterpart of `community-verified` (information confirmed by drivers).
- Documentation: "OCPI" (README and evicons.dev/docs#ocpi): the value-to-icon table with the OCPI version of each value, notes on statuses, connectors, payment, energy and parking, and picking the icons of a Location, EVSE or Connector in JavaScript. The German charging point register (Bundesnetzagentur) and the AFIR data feeds use their own field names; no mapping is shipped for them.

## [0.7.0] - 2026-11-04

### Changed

- **Every lightning bolt is slim and solid.** The bolts were too wide, and the hollow ones left a white hole in the middle, which showed most in a marker drawn hollow (white head, dark outline and sign). Every bolt is now one slim shape, filled: a closed path with `fill="currentColor"` (the only fill in EVicons), in three sizes that are moved, never scaled: small (3 × 6.5) as the cue inside other icons, sign size (5.5 × 11.5) in the marker head, full size (9 × 18.5). Design guide section 2, "Lightning bolt". 43 icons changed:
  - Full size: `charging-bolt`, `fast-charging`
  - Sign size: `marker-charging`, `charging-session`, `plug-in-hybrid`
  - Torn bolt, now two solid pieces with a crack: `power-outage`
  - Small bolt (narrower, centred where the old one was): `accessible-charging`, `app-charging`, `battery-charging`, `bike-electric`, `bus-electric`, `car-electric`, `charging-availability`, `charging-card`, `charging-hub`, `charging-log`, `charging-operator`, `charging-power-level`, `charging-station`, `charging-tariff`, `charging-time`, `community-verified`, `dealer-charging`, `destination-charging`, `driving-range`, `free-charging`, `fuel-station-charging`, `green-power`, `highway-charging`, `home-charging`, `idle-fee`, `motorcycle-electric`, `parking-charging`, `qr-charging`, `report-fault`, `restricted-access`, `roaming`, `route-to-charger`, `shop-charging`, `solar-charging`, `station-uptime`, `streetlight-charging`, `truck-electric`
  - `charging-station`: the small bolt replaces the zigzag line in the display, which grows from 6.25 × 9 to 7.25 × 10.5 to fit it. `streetlight-charging`: the lower mast stub is 0.25 shorter.
- **Breaking for filled markers: they need one more CSS rule.** The bolt of `marker-charging` carries `fill="currentColor"`, so in filled mode add `.marker svg > [fill] { fill: #fff; }` (README, "Map markers"); without it the bolt takes the pin colour and only its white edge shows. For map images, replace `fill="currentColor"` with `fill="#fff"` as well as the root stroke. In hollow mode (pin filled white) the bolt stays solid in the marker colour without any rule.
- The linter accepts `fill="currentColor"` only on one of the bolt paths and requires `solid-sign` and `sharp-corner` on every icon with a bolt; `solid-sign` now means "contains a solid bolt".

### Added (site)

- JOSM map paint style at evicons.dev/josm (`https://evicons.dev/josm/evicons.zip`, also as plain `evicons.mapcss` with its icons): an add-on style that draws charging stations with the EVicons pins (DC, AC, no socket data, disused) and charge points with their connector icon, with optional output and "socket?" labels. Generated from the icons and their `osm` tags; the npm packages do not change. Documentation: "JOSM map style" (README and evicons.dev/docs#openstreetmap).
- evicons.dev: cookieless statistics with a self-hosted OpenPanel on our own server in Germany, to see which icons and docs are used. No cookies; the tracker is served from evicons.dev itself (`/op1.js`) and sends events only to a same-origin nginx proxy (`/api/op/track`: POST, JSON, at most 16 KB, rate-limited), which sets the client ID itself and passes the visitor IP on only truncated (IPv4 /24, IPv6 /48). Named events for copying code and downloading SVGs. Off unless the build and the container set `PUBLIC_OPENPANEL_CLIENT_ID`; also off on localhost, `*.local` and with `?preview=true`. The privacy policy describes it.

## [0.6.0] - 2026-11-03

### Added

- OpenStreetMap tags in the metadata: the optional `osm` field lists the tags an icon stands for, as a bare key (`socket:type2`, any value; for sockets the value is a count or `yes`) or as `key=value` (`fee=no`). 26 icons carry tags (all connector faces, `charging-plug` for `socket:unknown`, `charging-station`, the vehicles, `current-ac`/`current-dc`, `power-kw`, `free-charging`, `charging-tariff`, `restricted-access`, `parking-charging`, `charging-operator`); a tag belongs to one icon at most, which the linter checks. `socket:gb_ac` maps to `plug-type-2` (same face); `socket:tesla_supercharger` is not mapped: it is discouraged on the wiki; use `socket:nacs`, `socket:type2_cable`/`socket:type2_combo` or `socket:gb_ac`/`socket:gb_dc` by region.
- `@evicons/svg/osm.json`: an index from each OpenStreetMap tag to its icon name. `icons.json` (package and evicons.dev/icons.json) carries `osm` per icon, and evicons.dev/llms.txt lists the tags next to each icon.
- 2 icons, both shown as the socket face seen from the front (IEC 60309-2, no vehicle inlet):
  - `plug-cee-blue`: CEE blue socket (2P+E, 230 V, 16/32 A, earth at 6 h; campsite or caravan socket), OSM `socket:cee_blue`
  - `plug-cee-red`: CEE red socket (3P+N+E, 400 V three-phase, 16 to 125 A, earth at 6 h), OSM `socket:cee_red_16a`, `_32a`, `_63a`, `_125a`
- Documentation: "OpenStreetMap" (README and evicons.dev/docs#openstreetmap): the tags that matter, the full tag-to-icon table, picking icons from a station's tags in JavaScript and React, and an Overpass query with notes on attribution (ODbL) and fair use of public Overpass instances.

## [0.5.1] - 2026-11-03

### Added

- `marker-cluster`: the map pin with an empty head, for a cluster of charging points; the app draws the count in the head.
- Documentation: "Clusters and selection" (README, "Map markers"): drawing the count on the cluster pin in MapLibre, Leaflet and React, and marking the selected station by size, a white ring and drawing order rather than by colour alone.
- Map demo on evicons.dev: nearby stations merge into clusters when you zoom out, and a click on a cluster zooms in; the selected station now has a white ring and is drawn on top.

## [0.5.0] - 2026-11-03

### Added

- 9 icons:
  - Connectors: `plug-gbt-dc` (GB/T 20234.3 DC, China, vehicle inlet face), `plug-mcs` (MCS, Megawatt Charging System, SAE J3271 / IEC 63379, for trucks and buses, vehicle inlet face, drawn from a public speculative diagram)
  - Station and site: `charging-availability` (how many charging points at a site are free or occupied), `station-uptime` (operating status of a charging point over time), `restricted-access` (not open to everyone), `community-verified` (information reported or confirmed by drivers), `charging-socket` (socket outlet, bring your own cable)
  - Vehicle: `motorcycle-electric` (electric motorcycle or scooter, vehicle class L)
  - Energy: `power-outage` (no grid power at the site)

## [0.4.0] - 2026-11-03

### Added

- 17 icons:
  - Connectors: `plug-ccs1` (CCS Combo 1, IEC 62196-3 configuration EE / SAE J1772 DC, vehicle inlet face), `plug-nacs` (NACS, SAE J3400, vehicle inlet face)
  - Station and site: `fuel-station-charging` (fuel or service station), `dealer-charging` (car dealership), `shop-charging` (while shopping), `streetlight-charging` (street light), `charging-hub` (several charging points in one place), `highway-charging` (motorway), `accessible-charging` (wheelchair-accessible bay)
  - Payment: `free-charging` (no cost to the driver), `idle-fee` (fee for occupying the point after charging), `qr-charging` (ad hoc charging by QR code), `plug-and-charge` (automatic authorisation, ISO 15118)
  - Vehicle: `truck-electric` (electric goods vehicle), `bus-electric` (electric bus or coach), `bike-electric` (e-bike, pedelec, electric cargo bike), `plug-in-hybrid` (PHEV)

### Changed

- **Map markers have a new pin.** The ten `marker-*` icons are now a circle with one square corner at the lower left (`M2.5 21.5V12a9.5 9.5 0 1 1 9.5 9.5Z`, head centre (12, 12), radius 9.5) instead of a drop with its tip at the bottom centre. The corner marks the point on the map, so anchor it at `(size × 2.5 / 24, size × 21.5 / 24)` instead of the bottom centre (README, "Map markers"). The signs are unchanged and moved down by 2 with the head centre; the element order contract (first `<path>` is the pin) still holds.
- The idle-fee tags ("idle fee", "blocking fee", "Blockiergebühr", "frais d'occupation" and similar) moved from `charging-time` to the new `idle-fee`; the meaning of `charging-time` is narrowed to the duration of charging and time-based tariffs.
- Documentation: new sections "Small sizes" and "Right-to-left layouts".

## [0.3.0] - 2026-11-02

### Added

- 11 icons:
  - Connector: `plug-type-1` (Type 1, SAE J1772 / IEC 62196-2 Type 1, vehicle inlet face)
  - Station and site: `charging-operator` (charge point operator), `destination-charging`, `report-fault` (report a fault at a charging point)
  - Power and energy: `charging-time` (duration, time-based tariff or blocking fee), `charging-power-level` (power on a scale), `charging-session` (session in progress)
  - Vehicle: `route-to-charger` (navigation to a charging point)
  - Payment: `calibrated-meter` (meter compliant with calibration law, Eichrecht)
  - Map markers: `marker-reserved` (letter R), `marker-queue` (hourglass)

### Changed

- `plug-type-2` now also stands for the GB/T 20234.2 AC inlet, which has the same face: GB/T tags and a meaning note added.

## [0.2.1] - 2026-11-02

### Fixed

- The small solid bolt left a pinhole at its widest point, visible from about 48 px. A short stroke between the inner corners of its steps now closes it, in all 12 icons that use it: `app-charging`, `battery-charging`, `car-electric`, `charging-card`, `charging-log`, `charging-tariff`, `driving-range`, `green-power`, `home-charging`, `parking-charging`, `roaming`, `solar-charging`. The outline and the look at 16–24 px are unchanged.

## [0.2.0] - 2026-11-02

### Added

- 29 icons:
  - Connectors and station: `plug-chademo` (CHAdeMO, vehicle inlet face), `plug-schuko` (Schuko socket face), `charging-plug` (plug seen from the side), `charging-cable` (tethered cable), `wallbox`, `home-charging`, `parking-charging`
  - Energy: `solar-charging`, `green-power`, `battery-charging`, `bidirectional-charging`
  - Vehicle and power: `car-electric`, `driving-range` (named `driving-range`, not `range`, because a React export `Range` would shadow the DOM global), `power-kw`, `charging-bolt`
  - Payment: `charging-card`, `app-charging`, `card-terminal`, `roaming`, `charging-tariff`, `charging-log`
  - Map markers: `marker-charging` (named `marker-charging`, not `marker`, so that its React export does not clash with the `Marker` component of map libraries), `marker-ac`, `marker-dc`, `marker-available`, `marker-occupied`, `marker-faulted`, `marker-out-of-service`, `marker-unknown`
- Map markers can be drawn filled: the first `<path>` of every marker is the pin. See "Map markers" in the README for the CSS rule and a MapLibre example.

### Changed

- New categories `energy` and `marker` in the icon metadata (`icons.json`).
- The icon linter checks markers: the first element of a `marker` icon must be the standard pin path, the sign must lie inside the pin head, and an icon is named `marker` or `marker-…` if and only if its category is `marker`.
- New documented exception `solid-sign` for the small lightning bolt used inside other icons (design guide sections 2 and 4).
- The stroke alphabet gains the letters k, W and P, and a lone letter that is the main subject of an icon may use cap height 11 (design guide section 6).

## [0.1.0] - 2026-11-01

First version, not published to npm. The first published release is 0.2.0.

### Added

- `@evicons/react`: React components, one ESM module per icon, with TypeScript types. Props `size`, `strokeWidth`, `absoluteStrokeWidth` and `title`; all other SVG props are passed through. Decorative by default (`aria-hidden="true"`), labelled with `role="img"` when given a `title`, `aria-label` or `aria-labelledby`. Supports React 18 and 19.
- `@evicons/svg`: raw SVG files, an SVG sprite and `icons.json` with names, meanings, tags and aliases.
- 14 icons:
  - `charging-station`: charging station
  - `plug-type-2`: Type 2 connector (IEC 62196-2), vehicle inlet face
  - `plug-ccs2`: CCS Combo 2 connector (IEC 62196-3), vehicle inlet face
  - `current-ac`: alternating current (AC) charging
  - `current-dc`: direct current (DC) charging
  - `fast-charging`: fast charging
  - `car-plugged`: electric car connected to a charging cable
  - `status-available`: available (hand holding a plug)
  - `status-occupied`: occupied (clock)
  - `status-faulted`: faulted (exclamation mark)
  - `status-out-of-service`: out of service (crossed-out plug)
  - `status-reserved`: reserved (letter R)
  - `status-unknown`: unknown (question mark)
  - `status-queue`: queue (two cars, one behind the other)

[Unreleased]: https://github.com/evicons/evicons/compare/v0.13.0...HEAD
[0.13.0]: https://github.com/evicons/evicons/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/evicons/evicons/releases/tag/v0.12.0
[0.11.0]: https://github.com/evicons/evicons/releases/tag/v0.11.0
[0.10.1]: https://github.com/evicons/evicons/releases/tag/v0.10.1
[0.10.0]: https://github.com/evicons/evicons/releases/tag/v0.10.0
[0.9.0]: https://github.com/evicons/evicons/releases/tag/v0.9.0
[0.8.0]: https://github.com/evicons/evicons/releases/tag/v0.8.0
[0.7.0]: https://github.com/evicons/evicons/releases/tag/v0.7.0
[0.6.0]: https://github.com/evicons/evicons/releases/tag/v0.6.0
[0.5.1]: https://github.com/evicons/evicons/releases/tag/v0.5.1
[0.5.0]: https://github.com/evicons/evicons/releases/tag/v0.5.0
[0.4.0]: https://github.com/evicons/evicons/releases/tag/v0.4.0
[0.3.0]: https://github.com/evicons/evicons/releases/tag/v0.3.0
[0.2.1]: https://github.com/evicons/evicons/releases/tag/v0.2.1
[0.2.0]: https://github.com/evicons/evicons/releases/tag/v0.2.0
[0.1.0]: https://github.com/evicons/evicons/tree/fe97713
