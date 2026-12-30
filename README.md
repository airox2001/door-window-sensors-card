# Door & Window Sensors Card

[![Release](https://img.shields.io/github/v/release/airox2001/door-window-sensors-card)](https://github.com/airox2001/door-window-sensors-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/door-window-sensors-card)](LICENSE)

A Home Assistant card for your **door and window contact sensors**. Every sensor gets its own little door or window
that **swings open** when the contact opens and closes again when it shuts, with the time since the last change,
the battery level and, if you use an alarm, a **shield** that says whether the sensor is part of it.
It finds your sensors by itself, and it comes in four styles.

![Door & Window Sensors Card, futuristic style, two open while the alarm is armed](images/futuristic.png)

*Italiano più sotto ⬇️*

## What it shows

- A **header** with an emblem, the title and a one-line summary: *All closed*, or *2 open* with the names of what is open, how many sensors there are, how many are unavailable and how many have a **low battery**
- One **row per sensor** with an animated door, French window or window (it swings open when the sensor opens and closes when it shuts), the state (*Open / Closed / Unavailable*), **how long ago it last changed** and a **battery** gauge that turns red when low
- An optional **alarm strip**: *Alarm armed / disarmed / triggered*, how many sensors are **in the alarm**, and a shield on every row that is included. A sensor that is open while the alarm is armed turns **red** with a **!**
- **Auto-discovery**: with no list at all, the card picks up every door, window and garage-door contact sensor. A sensor you pair tomorrow appears by itself
- Tap a row, the emblem or the alarm strip to open the usual Home Assistant details
- Open sensors come first, then unavailable ones, then closed ones

Four styles, same card (`style:` option):

| Futuristic (default) | Industrial |
|---|---|
| ![Futuristic style](images/futuristic.png) | ![Industrial style](images/industrial.png) |

| Sport | Retro |
|---|---|
| ![Sport style](images/sport.png) | ![Retro style](images/retro.png) |

When the alarm is armed and a sensor included in it opens, the row and the alarm strip turn red:

![Alarm triggered](images/alarm.png)

## Installation

Search for **Door & Window Sensors Card** in HACS / Marketplace and install it:

- **Home Assistant 2026.11 and newer:** Settings → Marketplace, search for *Door & Window Sensors Card*, install it.
- **HACS (Home Assistant 2026.10 and older):** HACS → search for *Door & Window Sensors Card*, download it.

**Manual:** copy `door-window-sensors-card.js` to `/config/www/` and add the resource `/local/door-window-sensors-card.js` (type: JavaScript module) in Settings → Dashboards → Resources.

## Configuration

In a dashboard: Add card → Manual, then paste the smallest version, which finds every door and window sensor by itself:

```yaml
type: custom:door-window-sensors-card
```

### Options

| Option | Default | Meaning |
|---|---|---|
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` or `en` |
| `title` (or `name`) | *Sensori porta* (`it`) / *Door sensors* (`en`) | Title in the header |
| `entities` | none | List of `binary_sensor` entities. Each item is an entity id, or an object with the keys in *Entities* below. When you give a list, `auto` is off unless you turn it on |
| `auto` | `true` when there is no `entities` list, otherwise `false` | `true` adds every door and window contact sensor that is not in your list. Or an object, see *Auto-discovery* |
| `alarm` | none | The entity of your alarm: an `input_boolean` or `switch` (`on` means armed) or an `alarm_control_panel` (`armed_*`, `pending`, `arming` and `triggered` count as armed). Adds the alarm strip |
| `include_prefix` | `input_boolean.allarme_` | Prefix of the switch that says whether a sensor is part of the alarm. For the sensor `binary_sensor.front_door_contact` the card looks for `<prefix>front_door_contact` and `<prefix>front_door`. Set it to `false` to turn the shields off |
| `battery_low` | `20` | Below this percentage the battery turns red and counts as low |
| `sort` | `state` | `state` (open first), `name`, or `config` (the order of your list, then the discovered ones) |
| `columns` | automatic | `1` to `4` columns. Automatic: one column, two from 540 px wide, three from 960 px |

### Entities

Each item of `entities` is an entity id, or an object:

| Key | Default | Meaning |
|---|---|---|
| `entity` | required | A `binary_sensor` (`on` or `open` is open, `off` or `closed` is closed) |
| `name` | from the friendly name | Name shown on the row |
| `type` | guessed | `door`, `window` or `french` (a French window / patio door). Guessed from the name, then from the device class |
| `battery` | found by itself | The battery entity (a `sensor` in `%`, or a `binary_sensor` with the device class `battery`), or `false` for none. See *Battery* below |
| `alarm_switch` | from `include_prefix` | The switch that says whether this sensor is in the alarm, or `false` for none |

### Battery

When you do not set `battery`, the card looks for it by itself and accepts only an entity that really is a battery level:

1. on the same device as the contact sensor, a `sensor` with the unit `%` whose id contains *battery* or whose device class is `battery`;
2. otherwise, on the same device, a `binary_sensor` with the device class `battery` (shown as *OK* or *!* for low);
3. otherwise `sensor.<name>_battery` or `sensor.<name>_batteria`, only if its unit is `%`;
4. otherwise no battery gauge.

A sensor with another unit, such as `sensor.front_door_battery_voltage` in V, is never used as a percentage.
If you set `battery` to a sensor whose unit is not `%`, the gauge shows a dash. Below `battery_low` the battery turns red and counts as low.

If an entity in your `entities` list does not exist (a typo, a renamed entity), its row shows the entity id and *Entity not found*.

### Auto-discovery

`auto: true` picks up every `binary_sensor` with the device class `door`, `window`, `garage_door` or `opening` that is not hidden.
To narrow it down, give an object (the lists accept entity ids with `*` and `?` wildcards):

```yaml
auto:
  device_classes: [door, window]          # default: door, window, garage_door, opening
  exclude:
    - binary_sensor.garden_gate_*
  include:
    - binary_sensor.*_contact             # only these
```

The name on the row is the entity's friendly name without the words *door*, *window*, *sensor*, *contact* at the start or the end:
the little picture already says it. Use `name:` in `entities` to choose your own.

### Full example

```yaml
type: custom:door-window-sensors-card
style: industrial
lang: en
title: Doors & windows
alarm: input_boolean.house_alarm
include_prefix: input_boolean.alarm_      # input_boolean.alarm_front_door, input_boolean.alarm_patio_door, ...
battery_low: 25
sort: state
columns: 2
auto:
  exclude:
    - binary_sensor.shed_*
entities:
  - entity: binary_sensor.front_door_contact
    name: Front entrance
    type: door
  - entity: binary_sensor.patio_door_contact
    type: french
    alarm_switch: input_boolean.alarm_patio
  - entity: binary_sensor.garage_door_contact
    battery: sensor.garage_door_battery
    alarm_switch: false
```

## Good to know

- The card **only shows** the sensors and your alarm; it does not arm or disarm anything and it does not raise an alarm. Tapping a row opens the sensor's details. A shield appears on a row only when an *include* switch exists and is `on`
- The red "triggered" look appears when a sensor that is **in the alarm** (shield, or no include switch found for it) is open while the alarm is armed. A sensor whose include switch is `off` stays amber
- A sensor that is `unavailable` or `unknown` is shown as *Unavailable*. If all of them are, the header says *Sensors unavailable*
- The time since the last change comes from the sensor's `last_changed` and refreshes by itself
- Layout: the card adapts to its width; it works in a narrow phone column and in a wide panel
- Works with [card-mod](https://github.com/thomasloven/lovelace-card-mod): your styles are kept when the card redraws
- Rows, the emblem and the alarm strip can be reached with the keyboard (Tab, then Enter or Space). With *Reduce motion* turned on in the system, the animations stop
- The fonts (Orbitron, Rajdhani and Righteous) are built into the card: it works offline, see [Fonts](#fonts)
- There is no visual editor: options are set in YAML
- Older name: before this repository the card was called `sensori-porta-card`. That element name is still registered as an alias, so `type: custom:sensori-porta-card` keeps working

*Every sensor, name and time in the screenshots is made up.*

---

## Italiano

Scheda per Home Assistant per i **sensori di porte e finestre**. Ogni sensore ha la sua porta o finestra che
**si spalanca** quando il contatto si apre e si richiude quando si chiude, con da quanto tempo è cambiato,
il livello della batteria e, se hai un allarme, uno **scudo** che dice se il sensore ne fa parte.
Trova i sensori da sola e ha quattro stili: futuristico, industriale, sport, retro.

![Door & Window Sensors Card con le scritte in italiano](images/italiano.png)

**Installazione:** cerca **Door & Window Sensors Card** in HACS / Marketplace e installala
(Home Assistant 2026.11 e successivi: Impostazioni → Marketplace; Home Assistant 2026.10 e precedenti: HACS → cerca → scarica).

**Configurazione:** Aggiungi scheda → Manuale. La versione minima trova da sola tutte le porte e le finestre:

```yaml
type: custom:door-window-sensors-card
```

Con tutte le opzioni più usate:

```yaml
type: custom:door-window-sensors-card
style: futuristic          # futuristic, industrial, sport, retro
lang: it
title: Porte e finestre
alarm: input_boolean.allarme_casa            # facoltativo: mostra la striscia dell'allarme
include_prefix: input_boolean.allarme_       # interruttori "nell'allarme": input_boolean.allarme_<sensore>
auto:
  exclude:
    - binary_sensor.capanno_*
```

- La lingua predefinita è l'italiano; con `lang: en` le scritte diventano in inglese
- Un sensore aperto mentre l'allarme è inserito diventa **rosso** con un **!**
- La scheda **mostra soltanto**: non inserisce né disinserisce l'allarme e non fa suonare nulla
- La batteria la trova da sola sullo stesso dispositivo: un `sensor` in `%` (id con *battery* o device class `battery`), altrimenti un `binary_sensor` con device class `battery` (OK / scarica), altrimenti `sensor.<nome>_battery` o `_batteria` solo se in `%`; un sensore di tensione (V) non viene mai preso per una percentuale. Con `battery: false` niente batteria
- Se un'entità della lista non esiste, la sua riga mostra l'id e *Entità non trovata*
- Il vecchio nome `sensori-porta-card` funziona ancora come alias: le plance esistenti non si rompono
- Tutte le opzioni sono nelle tabelle più sopra

## Fonts

The card works fully offline: it makes no request to Google Fonts or any other server.
The Orbitron, Rajdhani and Righteous fonts (latin subset) are embedded in `door-window-sensors-card.js`. They are licensed under the SIL Open Font License 1.1, see [OFL.txt](OFL.txt).

## License

MIT (code), see [LICENSE](LICENSE). The embedded fonts: SIL Open Font License 1.1, see [OFL.txt](OFL.txt).
