<p><a href="https://evicons.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/evicons/evicons/main/brand/logo-on-dark.png"><img src="https://raw.githubusercontent.com/evicons/evicons/main/brand/logo.svg" width="320" alt="EVicons"></picture></a></p>

# @evicons/react-native

Website: [evicons.dev](https://evicons.dev)

React Native components for [EVicons](https://github.com/evicons/evicons), MIT-licensed outline icons for e-mobility and EV charging: charging stations, connector faces, AC/DC and power, energy, vehicles, payment, charge point status and map markers. They draw with [`react-native-svg`](https://github.com/software-mansion/react-native-svg) and work in Expo and in bare React Native apps.

EVicons covers only e-mobility; keep using a general icon set for general UI icons. The same icons are available for the web as React components in [`@evicons/react`](https://www.npmjs.com/package/@evicons/react), as Vue components in [`@evicons/vue`](https://www.npmjs.com/package/@evicons/vue) and as raw SVG files, a sprite and metadata in [`@evicons/svg`](https://www.npmjs.com/package/@evicons/svg).

## Installation

In an Expo app:

```sh
npx expo install react-native-svg
npm install @evicons/react-native
```

In a bare React Native app, install `react-native-svg` as its README describes, then `@evicons/react-native`.

## Usage

```tsx
import { Text, View } from 'react-native'
import { PlugType2 } from '@evicons/react-native'

export function Connector() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <PlugType2 size={20} color="#0f172a" />
      <Text>Type 2 · 22 kW</Text>
    </View>
  )
}
```

The component names and props are those of `@evicons/react` (PascalCase of the file name: `plug-type-2` → `PlugType2`). Every icon is its own module and the package has `sideEffects: false`. A single icon can also be imported directly, as a named or default export; this needs a bundler that reads the `exports` field of `package.json`, which Metro does by default from React Native 0.79:

```ts
import PlugType2 from '@evicons/react-native/icons/plug-type-2'
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `24` | Width and height. Numbers are density-independent pixels; strings are passed as is (for example `"100%"`). |
| `color` | `ColorValue` | `#000` | Colour of the strokes and of the solid bolts. |
| `strokeWidth` | `number \| string` | `1.5` | Stroke width in icon units (the icon is drawn on a 24 × 24 grid). |
| `absoluteStrokeWidth` | `boolean` | `false` | Keep the stroke at `strokeWidth` pixels at every size. |
| `title` | `string` | | Accessible name (see [Accessibility](#accessibility)). |
| `ref` | | | Forwarded to the `Svg` component of `react-native-svg`. |
| ...all other `Svg` props | | | Passed through to `Svg` (`style`, `testID`, `onLayout`, `fill`, `opacity`, ...). Children are rendered after the icon's shapes. |

The prop type is exported as `EvIconProps`, the component type as `EvIconComponent`.

## Colour

React Native has no CSS and no `currentColor` that is inherited from a parent, so the colour is a prop. Without `color` the icon is black:

```tsx
import { StatusAvailable } from '@evicons/react-native'

<StatusAvailable color="#16a34a" title="Available" />
```

In a dark theme pass your text colour, for example from `useColorScheme()` or your theme.

## Accessibility

Icons are decorative by default and hidden from VoiceOver and TalkBack (`accessibilityElementsHidden` and `importantForAccessibility="no-hide-descendants"`; `aria-hidden` on the web). Icons complement visible text; when an icon stands alone and carries meaning, give it a name with `title`. It is then announced as an image with that name (`accessible`, `accessibilityRole="image"`, `accessibilityLabel`).

An `accessibilityLabel` or `aria-label` that you pass is used instead of `title`, and every accessibility prop that you pass wins over the defaults.

## Icons complement text

Do not use an icon as the only carrier of information: at 16 px several connector faces look alike. Always show the connector name next to the icon, for example "Type 2 · 22 kW", and show a status as text or at least as an accessible name.

## Icons

### Connectors

| Name | Component | Meaning |
|---|---|---|
| `plug-type-2` | `PlugType2` | Type 2 connector (IEC 62196-2, "Mennekes"), shown as the vehicle inlet face; the GB/T 20234.2 AC inlet (China) has the same face |
| `plug-ccs2` | `PlugCcs2` | CCS Combo 2 connector (IEC 62196-3, Type 2 with two DC contacts), shown as the vehicle inlet face |
| `plug-chademo` | `PlugChademo` | CHAdeMO DC connector (IEC 62196-3 configuration AA, JEVS G105), shown as the vehicle inlet face |
| `plug-schuko` | `PlugSchuko` | Schuko socket (CEE 7/3, DIN 49440, household AC), shown as the socket face seen from the front |
| `plug-type-e` | `PlugTypeE` | Type E socket (CEE 7/5, French socket with an earth pin; household AC in France, Belgium, Poland and the Czech Republic), shown as the socket face seen from the front |
| `plug-type-1` | `PlugType1` | Type 1 AC connector (SAE J1772, IEC 62196-2 Type 1; North America, Japan), shown as the vehicle inlet face |
| `plug-ccs1` | `PlugCcs1` | CCS Combo 1 connector (IEC 62196-3 configuration EE, SAE J1772 Type 1 with two DC contacts; North America), shown as the vehicle inlet face |
| `plug-nacs` | `PlugNacs` | NACS connector (SAE J3400, North American Charging Standard; AC and DC through the same two power contacts), shown as the vehicle inlet face |
| `plug-gbt-dc` | `PlugGbtDc` | GB/T DC connector (GB/T 20234.3, China; DC fast charging with the contacts DC+, DC−, PE, S+, S−, CC1, CC2, A+, A−), shown as the vehicle inlet face |
| `plug-mcs` | `PlugMcs` | MCS connector (Megawatt Charging System, SAE J3271 / IEC 63379; DC charging for trucks and buses with the contacts DC+, DC−, PE and four communication and detection contacts), shown as the vehicle inlet face |
| `plug-cee-blue` | `PlugCeeBlue` | CEE blue socket (IEC 60309-2, 2P+E, 230 V, 16/32 A, earth at 6 h; campsite or caravan socket), shown as the socket face seen from the front |
| `plug-cee-red` | `PlugCeeRed` | CEE red socket (IEC 60309-2, 3P+N+E, 400 V three-phase, 16 to 125 A, earth at 6 h), shown as the socket face seen from the front |

### Stations and sites

| Name | Component | Meaning |
|---|---|---|
| `charging-station` | `ChargingStation` | Charging station: a public or private charge point for electric vehicles |
| `charging-plug` | `ChargingPlug` | Charging plug in general, seen from the side with its cable (no specific connector type) |
| `charging-cable` | `ChargingCable` | Charging cable attached to the charge point (tethered cable with plug, no own cable needed) |
| `wallbox` | `Wallbox` | Wallbox: a wall-mounted home charger for electric vehicles |
| `home-charging` | `HomeCharging` | Home charging: charging the vehicle at home |
| `parking-charging` | `ParkingCharging` | Charging parking: a parking space where electric vehicles can charge |
| `charging-operator` | `ChargingOperator` | Charge point operator (CPO): the company that runs a charging point |
| `destination-charging` | `DestinationCharging` | Destination charging: charging while staying at a hotel, shop or restaurant |
| `report-fault` | `ReportFault` | Report a fault: tell the operator that a charging point has an electrical or technical problem |
| `fuel-station-charging` | `FuelStationCharging` | Fuel station charging: a charging point at a fuel or service station (under the canopy) |
| `dealer-charging` | `DealerCharging` | Car dealer charging: a charging point at a car dealership, showroom or garage |
| `shop-charging` | `ShopCharging` | Charging while shopping: a charging point at a supermarket, shopping centre or retail car park |
| `streetlight-charging` | `StreetlightCharging` | Street light charging: a charging point built into a street light (kerbside charging) |
| `charging-hub` | `ChargingHub` | Charging hub: a site with several charging points in one place (HPC hub, charging park) |
| `highway-charging` | `HighwayCharging` | Motorway charging: charging on or next to a motorway (service area, rest stop) |
| `accessible-charging` | `AccessibleCharging` | Accessible charging bay: a charging point usable from a wheelchair (step-free, wider bay, reachable controls) |
| `charging-availability` | `ChargingAvailability` | Charging availability: how many charging points at a site are free or occupied |
| `station-uptime` | `StationUptime` | Station uptime: the operating status of a charging point over time, its reliability (for example availability over the last 30 days) |
| `restricted-access` | `RestrictedAccess` | Restricted access: the charging point is not open to everyone (private, customers only, company vehicles only, behind a barrier) |
| `community-verified` | `CommunityVerified` | Community verified: information reported or confirmed by drivers (for example a price, a free charger or a tip) |
| `register-verified` | `RegisterVerified` | Listed in an official charging point register, e.g. the national register kept by the regulator (data from the authority, not from users) |
| `charging-socket` | `ChargingSocket` | Charging socket: the charging point has a socket outlet, bring your own cable (no tethered cable) |

### Power and energy

| Name | Component | Meaning |
|---|---|---|
| `current-ac` | `CurrentAc` | Alternating current (AC) charging |
| `current-dc` | `CurrentDc` | Direct current (DC) charging |
| `fast-charging` | `FastCharging` | Fast charging: high charging power, typically DC fast or high-power charging |
| `charging-bolt` | `ChargingBolt` | Charging or electricity in general (plain lightning bolt) |
| `power-kw` | `PowerKw` | Power in kilowatts (kW), for example the charging power of a charge point |
| `energy-kwh` | `EnergyKwh` | Energy in kilowatt-hours (kWh), for example the energy charged in a session or a price per kWh |
| `solar-charging` | `SolarCharging` | Solar charging: charging with power from photovoltaics (PV surplus) |
| `green-power` | `GreenPower` | Green power: electricity from renewable sources |
| `battery-charging` | `BatteryCharging` | Battery charging: the vehicle battery is being charged |
| `battery-level` | `BatteryLevel` | Battery level: the state of charge of the vehicle battery, for example as a percentage or a charge limit |
| `bidirectional-charging` | `BidirectionalCharging` | Bidirectional charging: energy flows into and out of the vehicle (V2G, V2H) |
| `charging-power-level` | `ChargingPowerLevel` | Charging power level: the charging power shown on a scale (kW display, power filter) |
| `charging-session` | `ChargingSession` | Charging session in progress: the vehicle is charging right now (live session) |
| `power-outage` | `PowerOutage` | Power outage: no grid power at the site, the charging point has no electricity |
| `charging-time` | `ChargingTime` | Charging time: how long a charging session takes, or a time-based tariff |
| `scheduled-charging` | `ScheduledCharging` | Scheduled charging: charging starts at a planned time, for example overnight or on an off-peak tariff |

### Vehicles

| Name | Component | Meaning |
|---|---|---|
| `car-plugged` | `CarPlugged` | Electric car connected to a charging cable |
| `car-electric` | `CarElectric` | Electric car (battery electric vehicle) |
| `driving-range` | `DrivingRange` | Range: distance the vehicle can drive on its battery charge |
| `route-to-charger` | `RouteToCharger` | Route to the charger: navigation to a charging point |
| `truck-electric` | `TruckElectric` | Electric truck: a battery electric goods vehicle (vehicle class N) |
| `bus-electric` | `BusElectric` | Electric bus: a battery electric bus or coach (vehicle class M2/M3) |
| `bike-electric` | `BikeElectric` | Electric bike: e-bike, pedelec or electric cargo bike (light electric vehicle) |
| `motorcycle-electric` | `MotorcycleElectric` | Electric motorcycle or electric scooter (vehicle class L, for example L1e and L3e) |
| `plug-in-hybrid` | `PlugInHybrid` | Plug-in hybrid (PHEV): a vehicle that charges from the grid and also runs on fuel |

### Payment

| Name | Component | Meaning |
|---|---|---|
| `charging-card` | `ChargingCard` | Charging card: an RFID card that starts a charging session |
| `app-charging` | `AppCharging` | Charging by app: start and pay a charging session with a smartphone app |
| `card-terminal` | `CardTerminal` | Card terminal: ad hoc payment by debit or credit card, contactless |
| `roaming` | `Roaming` | Roaming: charging with a contract from another provider |
| `charging-tariff` | `ChargingTariff` | Charging tariff: the price of charging, for example per kWh |
| `charging-log` | `ChargingLog` | Charging log: a record of charging sessions, for example a log book or receipt |
| `calibrated-meter` | `CalibratedMeter` | Calibrated meter: the charging point bills energy with a meter that complies with calibration law (Eichrecht) |
| `free-charging` | `FreeCharging` | Free charging: charging at no cost to the driver |
| `idle-fee` | `IdleFee` | Idle fee: a fee for occupying the charging point after charging has finished |
| `qr-charging` | `QrCharging` | QR code charging: start or pay for a charging session ad hoc by scanning the QR code at the charging point |
| `plug-and-charge` | `PlugAndCharge` | Plug & Charge: the vehicle authorises the charging session automatically when it is plugged in (ISO 15118) |

### Status

Status icons share a round frame; the sign inside carries the meaning.

| Name | Component | Sign | Meaning |
|---|---|---|---|
| `status-available` | `StatusAvailable` | Hand holding a plug | Available: the charge point is free and ready to charge |
| `status-occupied` | `StatusOccupied` | Clock | Occupied: the charge point is in use by another vehicle |
| `status-faulted` | `StatusFaulted` | Exclamation mark | Faulted: the station reports an error and cannot charge |
| `status-out-of-service` | `StatusOutOfService` | Crossed-out plug | Out of service: taken out of service by the operator (for example maintenance or closure), not an error report |
| `status-reserved` | `StatusReserved` | Letter R | Reserved: the charge point is reserved for a booking |
| `status-unknown` | `StatusUnknown` | Question mark | Unknown: no current status is available for the charge point |
| `status-queue` | `StatusQueue` | Two cars, one behind the other | Queue: cars are queuing at this station; you would have to wait |
| `status-blocked` | `StatusBlocked` | Bar (no entry) | Blocked: the charge point cannot be reached, for example because a vehicle that is not charging or another barrier is in the way |
| `status-planned` | `StatusPlanned` | Three dots | Planned: the charge point is planned or under construction and not yet in operation |

"Faulted" (the station reports an error) and "out of service" (taken out of service by the operator) are different states; use the one your data actually reports.

### Markers

Map pins with a sign in the head (the cluster pin leaves it empty for a count), for 24 to 40 px; see [Map markers](#map-markers) for filled mode.

The charging marker is named `marker-charging` (`MarkerCharging`), not `marker`, so that it does not clash with the `Marker` component of map libraries (MapLibre, Mapbox, Leaflet, Google Maps).

| Name | Component | Sign | Meaning |
|---|---|---|---|
| `marker-charging` | `MarkerCharging` | Lightning bolt | Map marker for a charging point |
| `marker-ac` | `MarkerAc` | Letters AC | Map marker for an AC charging point |
| `marker-dc` | `MarkerDc` | Letters DC | Map marker for a DC charging point |
| `marker-available` | `MarkerAvailable` | Check mark | Map marker: the charging point is available |
| `marker-occupied` | `MarkerOccupied` | Clock | Map marker: the charging point is occupied |
| `marker-faulted` | `MarkerFaulted` | Exclamation mark | Map marker: the charging point reports an error and cannot charge |
| `marker-out-of-service` | `MarkerOutOfService` | Cross | Map marker: the charging point is out of service |
| `marker-unknown` | `MarkerUnknown` | Question mark | Map marker: the status of the charging point is unknown |
| `marker-queue` | `MarkerQueue` | Hourglass | Map marker: drivers are queuing for the charging point, expect a wait |
| `marker-blocked` | `MarkerBlocked` | Bar (no entry) | Map marker: the charging point is blocked and cannot be reached |
| `marker-planned` | `MarkerPlanned` | Three dots | Map marker: the charging point is planned or under construction, not yet in operation |
| `marker-reserved` | `MarkerReserved` | Letter R | Map marker: the charging point is reserved for a booking |
| `marker-cluster` | `MarkerCluster` | Empty head | Map marker for a cluster of charging points; the app draws the count in the head |

## Map markers

Without CSS, a filled marker takes two props: `fill` colours the pin and `color` the sign in it.

```tsx
import { MarkerAc } from '@evicons/react-native'

<MarkerAc size={36} fill="#16a34a" color="#fff" accessibilityLabel="AC charger, available" />
```

The pin outline takes `color` too, so the marker reads as one solid shape. Shapes with a fill of their own, such as the bolt of `marker-charging`, keep following `color`.

## Compatibility

| | Supported |
|---|---|
| React Native | 0.72 or later, with React 18 or 19 (peer dependencies; tested with React Native 0.89 and React 19); Expo and bare apps |
| `react-native-svg` | 13 or later (peer dependency; tested with 15) |
| Web | `react-native-web` with the web build of `react-native-svg`; for a web-only app use `@evicons/react` |
| Module format | ESM only, no CommonJS build |
| TypeScript | Types included |

## License

MIT
