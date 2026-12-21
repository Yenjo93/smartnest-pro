# SmartNest

[العربية: الصور وطريقة التثبيت والاستخدام](docs/README.ar.md) · [الموقع والمعاينة](https://smartnest.pro/#dashboard-preview)

![SmartNest — Arabic demo floor plan](docs/images/dashboard-floorplan-ar.jpg)

*Actual screenshots from the bundled demo home; rooms, devices and readings are sample data.*

A Home Assistant dashboard panel: a live 3D floor plan of your home, energy, climate, favorite devices, scenes and a room panel. Beige, dark and Night purple themes, English and Arabic (RTL), and layouts for wall tablets, desktops and phones.

Integration domain: `smartnest_pro`. SmartNest Pro requires an active customer license.

## What's new in 0.32.2

A wall screen **rests properly** on its screensaver: the page under the clock is taken away, so the plan's 3D scene and its animations stop until someone taps, and on light screens the screensaver's two background lights stay still. A Raspberry Pi wall screen ran at 85 °C all day before.

## What's new in 0.32.1

Phones and other light screens can show the **lifelike model** too: the Lifelike / Simple button is there now, and the model comes on once someone asks for it on that screen. Without that, a light screen keeps the simple plan.

## What's new in 0.32.0

The lifelike model is **touched itself**: a tap on a lamp, a light strip's furniture or any light's place switches it, a tap on an air conditioner, a washer or a window opens its controls, and a hold opens the controls of anything. A short ring shows where the touch landed. Which part works which device is listed in `plan.floors[].model.objects` (mesh name and entity); lights with a `pos` and the windows answer without being listed. It works with the icons hidden.

## What's new in 0.31.3

A home can go without icons on every screen: `settings.plan_icons: false` in the layout hides what is laid over the plan by default. A screen's own choice with the map-pin button still wins.

## What's new in 0.31.2

Turning the lifelike model is **smooth**: the icons, marks and room names laid over it are hidden while it is being moved and come back when it rests, instead of being laid out again on every frame. A new button beside the plan (the map pin) **hides everything laid over the plan** for a clean view of the home; it is remembered per screen.

## What's new in 0.31.1

The lifelike model is lighter to draw: each light picture is read once instead of once per light, so turning and tilting it is smoother, most of all on wall tablets and phones. On a screen that still can't keep up, the model is drawn a little softer while it is being moved and sharp again as soon as it rests. The picture at rest is unchanged.

## What's new in 0.31.0

The lifelike model has **daylight**: by day the sky lights the outside of the house and comes in through each window, less as that window's shutter comes down, warm while the sun is low. Lights of the model that have no piece or mark of their own (LED strips) get a small mark where they shine: a tap switches one, a hold opens its controls.

## What's new in 0.30.0

A floor can carry a **prepared 3D model with baked light** (`plan.floors[].model`): a model of the home built and lit ahead of time, shown in place of the drawn plan on capable screens. Every light of the home has its own baked picture, so lamps switch, dim and change colour live with soft shadows and bounced light; shutters follow their covers; an outer wall standing in the way steps aside. Rooms, labels, device marks and taps work as before. Light-quality screens keep the drawn plan. The model is made outside SmartNest and there is no screen for uploading one yet. In the liquid glass theme the plan's buttons now stand in a column at the side. The lifelike model is turned and tilted by dragging it (0.30.1); the right mouse button, Shift or two fingers slide it.

## What's new in 0.29.0

A fourth theme, **Liquid glass** (Settings → Theme). Clear glass over a sky that follows the hour and the weather, the time and the house at a glance under the greeting (lights on, temperature, open doors, power now), coloured scene buttons, a row of favourite devices under the plan (tap to switch, hold to open), what is playing now, a gentle line when lights are left on in an empty room, a matching resting screen, and room cards on phones. A floor can also carry three real pictures of the house (day, night with the lights off, night with them on; Settings → Floor plan): the plan then shows the pictures, and each room lights up in them as its lights go on. The other themes are unchanged; light-quality screens get the look without blur or motion.

## What's new in 0.17.0

Completes the 50-item usability package: reviewed setup suggestions, complete room duplication, saved camera views and plan overlays, real device-state confirmation, per-screen favorites, group controls, hourly energy tariffs, usage maintenance, child mode, safer restore, and connection recovery. [دليل التحسينات الخمسين بالعربية](docs/experience-0.17.md).

Existing layouts and keys are preserved. Download the update and restart Home Assistant before using the new backend features. Device confirmation reflects HA-reported state; energy breakdowns require recorded statistics.

## What's new in 0.16.0

A logo-led first-run welcome, Home Center, backup and version restore, private draft previews, expanded floor-plan editing, per-user/screen preferences, notifications and maintenance, real energy comparisons and budgets, SmartNest access scopes and guests, persistent scene schedules, and owner license renewal/contact notes. See the [57-feature implementation guide](docs/experience-0.16.md).

Existing layouts and keys are preserved. Restart Home Assistant after upgrading, then reload the panel. First-run setup opens automatically only for a new admin dashboard; existing homes can open it from Home Center → Help. Backups exclude the screen PIN; restoring preserves current PIN and user-access rules. Scope restrictions apply to SmartNest; original Home Assistant rights remain authoritative.

## Install (HACS)

The built panel (`custom_components/smartnest_pro/frontend/`) is committed, so HACS needs no build step.

1. In HA: **HACS → ⋮ → Custom repositories**, add `https://github.com/Yenjo93/smartnest-pro`, type **Integration**.
2. Download **SmartNest**, restart Home Assistant.
3. **Settings → Devices & services → Add integration → SmartNest**. Enter the customer license key. A "SmartNest" entry appears in the sidebar.

## Online licensing

Owners can create, copy/download and revoke keys at [the private administration page](https://licenses.smartnest.pro/admin). Public plans: a free one-month trial or one year. Owners can also issue private lifetime keys, which are not offered for sale. Validity starts at issuance. The panel password is stored privately on the owner device and never committed.

For the smartnest.pro Cloudflare deployment, see [Cloudflare setup](license-service/cloudflare/README.md).

SmartNest requires an online license from the service in [license-service/README.md](license-service/README.md). This build uses the deployed Cloudflare service at `https://licenses.smartnest.pro`. Issue a customer key using the owner CLI, then give the customer only that key. For a different deployment, run `python3 scripts/configure-license-service.py https://YOUR-REAL-LICENSE-DOMAIN` before distributing the integration. Keep the owner admin token on the server only.

- Each key binds to one installation identity stored in `.storage/smartnest_pro.installation`. Multiple tablets/phones on the same HA installation share that license. No HA tokens, entities or layouts are sent to the service.
- Validation happens on startup and every hour. Explicit rejection immediately invalidates the cached license; connected screens lock within about one minute after HA receives it. Revocation is therefore not instantaneous.
- After a successful validation, network outages permit up to 72 hours offline, never beyond license expiration. Restarting does not extend this grace. Blocking the license server can defer revocation only until the existing lease expires.
- Existing installations must use **Settings → Devices & services → SmartNest → Reconfigure** to enter the key. Their saved layout stays intact. Reconfigure also replaces an expired key. Only the provider changes the service address using the configuration script and redistributes the updated integration.
- Invalid licenses block the dashboard and its config/upload/timer APIs. Home Assistant and previously scheduled off-timers continue operating; uploaded files and frontend assets are not a digital-rights boundary.
- Installation identity is persisted separately from the integration entry. Removing/readding the integration does not release its binding. For a replacement HA installation, reset the binding from the owner CLI and immediately activate the replacement. Full HA backup clones can share the identity; local code and storage remain accessible to the machine owner.

Verification: `python3 -m unittest discover -s tests -v`, then `(cd license-service && python3 -m unittest -v)` and `npm run build`. The Python client tests use lightweight HA substitutes; deployment must still be checked on a real Home Assistant installation.

## Set it up

Open the panel as an admin on a tablet or computer and press **Edit** (editing is off on phones).

- **Floor plan**: *Edit plan* on the Home plan.
  - *Rooms*: drag a rectangle on the grid, or select a room to move it, drag its corners to reshape it, or tap **+** on an edge to add a corner. Link each room to an HA Area.
  - *Shape*: tap the corners of a room of any shape; tap the first corner again to close it.
  - *Walls*: tap where a wall starts and ends, at any angle; it keeps going until you tap the last point again.
  - *Doors*: tap a wall to cut a doorway. *Open*: tap a wall to take it out (open-plan kitchen and living room); tap the dashed line to bring it back.
  - *Photo*: trace over a picture of your real plan. Add floors with **+**. Walls appear wherever rooms have edges, merged where rooms meet.
- **Furniture**: the *Furniture* tool in *Edit plan* has ~210 pieces (smart, living, bedroom, kitchen, bath, office, gaming, outdoor, structure) with search. Tap one, tap the plan to place it, drag to move, rotate in 15°/90° steps, set its height above the floor (e.g. the AC above the TV), its size, and its length (stretch a counter or wardrobe to fit the wall). Each floor has its own wall height. Smart pieces link to a device and react: the AC glows and blows (blue cooling, orange heating), fans spin at their speed, lamps light up in the bulb's colour, the TV screen comes on, curtains open to their position, the robot drives around while cleaning, speakers pulse while playing. Tap a linked piece to switch its device; hold it for the ring.
- **Moving around the plan**: drag to pan, pinch or scroll to zoom, twist two fingers (or right-drag / Shift-drag with a mouse) or use the rotate buttons to turn it; the angle is remembered per screen. The 👁 button picks the view height: from above, high, normal, low or eye level. The crosshair button switches **zoom to device**: when on, tapping a device or a linked piece of furniture glides to it and opens its controls instead of switching it.
- **Home** is the floor plan: the scenes bar runs along the top, tapping a room glides the camera into it and slides its panel in, tapping outside zooms back out. Energy sensors are picked in *Settings*.
- **Devices on the plan** appear in their room automatically; in edit mode drag them to their real spot or tap ✕ to hide one. Outside edit mode a tap switches a device, a hold opens its ring: power, brightness, an off-timer (runs in HA), colour, details.
- **Live effects**: lights make a pool of light in their colour, running AC tints the floor blue or orange, occupied rooms pulse, and an open door or window sensor lights the room's doorways amber.
- **Cards**: each card's ⚙ picks its entities: energy meter (kWh, `total_increasing`) and solar sensors, thermostat and humidity, favorite devices, scene/script buttons.
- **Rooms** come from HA **Areas**. The room panel's ⚙ adds size, and which thermostat, temperature, humidity and occupancy sensor to use, and hides devices.
- **Robot rooms**: on the Robot page (or the robot's popup), tap rooms on the dashboard's own 3D floor plan (picked rooms light up), pick suction, mop mode and passes, then *Clean*. The first time, an admin taps ⚙ and *Read rooms from the robot* (Roborock): rooms are matched to the plan by name, or picked by hand. Sends `vacuum.send_command` `app_segment_clean` with `[{segments, repeat}]`.
- **Colour lights**: their popup has brightness next to a colour wheel with quick colours, and a warm-to-cool white slider for lights with colour temperature.
- **Names at the top and room names**: as an admin, tap the greeting name on Home to set the greeting name and the dashboard title. Tap a room's name in its panel (or use the room's settings) to rename it on the dashboard or hide it.
- **Smooth cameras**: cameras play over WebRTC when Home Assistant offers it (Frigate, Reolink, go2rtc…), at the camera's full frame rate, falling back to the MJPEG stream and then to snapshots. The Security page plays every visible camera live on its lighter stream (Reolink's *Fluent* entity, or any camera entity on the same device named `…_sub`/`…_fluent`); the popup plays the full one. Streams stop when they scroll out of view or the screen sleeps.
- **What's on the TV**: in *Edit plan*, select a TV (or monitor) and pick a camera under *Picture (camera)*, e.g. a capture card through Hyperion or go2rtc. While the TV is on, its screen on the plan shows a frame every 5 s, live video while you're zoomed into its room, and the TV's popup plays it live above the remote.
- **Cameras on the plan**: the *Security camera* piece (Furniture → Smart) links to a camera, shows a faint cone where it looks (rotate the piece to aim it), and a tap opens it live. With Frigate, when the camera sees a person (`binary_sensor.<camera>_person_occupancy`) the camera pulses red, its room turns red and a card with the latest snapshot (`image.<camera>_person`) appears; tap it for live video. Outdoor cameras (outside every room) always alert; indoor ones only while nobody is home.
- **Game console on the plan**: the *Game console* piece (Furniture → Office) links to the console's power (a switch, a media player or a helper); its light strip glows blue while it is on. A tap opens its popup (until 0.25 a tap switched the power): on or in rest mode with one power button, *Let's play* when a script is picked for it (run with `action: on`), the game being played with its cover, the trophy level with the way to the next one and the platinum, gold, silver and bronze counts, and the hours played today and this week. With [PS5-MQTT](https://github.com/FunkeyFlo/ps5-mqtt) the rest mode comes from the activity sensor next to the power switch (`sensor.<name>_activity`, its `power` attribute), and with the PlayStation Network integration the game and trophies come from the account's sensors (`sensor.<account>_trophy_level` and the ones beside it); both are found by themselves. The script and the play-time sensors (e.g. `history_stats` hours) are picked in edit mode; anything missing is left off the popup. Hold the piece for the ring. A linked piece standing in front of another one's glow (a console on the TV unit) now gets its own taps. Stored on the piece as `"game": {"play": "script.…", "today": "sensor.…", "week": "sensor.…"}`; the other parts (`activity`, `title`, `art`, `level`, `next`, `platinum`, `gold`, `silver`, `bronze`) can be set there too.
- **Four places**: Home (the plan), Rooms (with Lights, Climate and Media as views on top), Security, and More (robot, energy, family).
- **Device bubble**: tapping a device or a linked piece on the plan opens a small bubble above it: a big on/off, the one control that matters (brightness and colour, shade position, temperature, fan speed, volume) and an off-timer (15 min to 2 h). Nothing switches by accident on a tap.
- **Robot on the plan**: while cleaning, the robot leaves its dock, goes through doorways and drives lanes inside the rooms it was sent to, then back. It never crosses a wall. Rooms come from the last run SmartNest started (from any screen or a schedule); a run started elsewhere shows the whole floor.
- **Boiler**: the *Boiler / water heater* piece glows and steams while on; tap it for on/off and a timer. Timers are kept on the server: one that runs out while Home Assistant is restarting switches the device off as soon as it's back.
- **Livelier plan**: open shades let a patch of sunlight in by day, doors and windows swing smoothly with their sensors, running ACs show their set temperature, floors are wood or tile by room, and the light follows the real sun (warm at sunset, dim at night). *Reduce effects* turns the textures and sun light off.
- **Easier editing**: a smart piece placed in a room links itself when that room has exactly one fitting device; otherwise the room's devices are offered as one-tap suggestions. Settings are folded into sections.
- 18 more pieces: dishwasher, kettle, shelves, spice rack, kitchen cart, dish rack, glass shower, wall-hung toilet, towel shelf, tumble dryer, kids' desk, play tent, bean bag, floor mirror, kids' bookshelf, rocking horse, nursing chair, pouf.
- **Night check**: *Security → Night check* (also under Bedtime in Home Center) lists the lights on, shades open, locks unlocked and doors or windows still open. Untick anything to leave it (remembered on that screen; garage doors and gates start unticked), then one tap turns off, closes and locks the rest.
- **Camera order**: in edit mode, drag a camera by its handle on the Security page, or tap its star to put it first. The camera popup's thumbnails follow the same order.
- **Door sounds**: kiosk screens play a ding-dong when the bell rings and a soft tone when Frigate sees someone at the door camera (*Settings → Front door*, both on by default). Browsers only allow sound after the screen has been touched once.
- **Door history**: the door card and popup list who opened the door (from SmartNest) and when the bell rang, newest first.
- **Robot schedule**: under the Clean button, *Add* saves the rooms picked on the plan (or the whole house) to run at a time on chosen days, or once a day when the family has all left. Home Assistant runs it on the server with every screen closed; a robot that is offline or already busy is left alone. *Settings → Family* picks who counts, so tablets and phones that are always "home" don't block it.
- **Phone alerts**: *Settings → Front door* → pick phones (`notify.mobile_app_…`) and cameras. When Frigate sees a person on one of them, the phones get the camera picture and a button that opens the door view in SmartNest (opening the door there still needs a hold). At most once every 3 minutes per camera.
- **Door on any screen**: once a door camera or an Open action is set (*Edit → Settings → Front door*), the Security page shows the door card at the top: the camera live and one *Hold to open* button per action (pick several, e.g. the door script and the guests button). Tapping the doorbell piece on the plan opens it too. Works on phones.
- **Door popup**: in *Edit → Settings → Front door*, pick the doorbell (a binary sensor that turns on, or an event entity), the door camera, and what opens the door (lock, script, button or switch). When the bell rings, kiosk screens show the door camera live with *Hold to open*; it closes after 90 s. *Try the popup* shows it straight away.
- **Screensaver**: kiosk screens rest after 2 minutes untouched on a big clock with the date, the weather and who's home. It drifts every minute so nothing burns in, and dims at night (22:00–06:00). A tap goes back to Home; a doorbell press wakes it straight to the door camera.
- **Weather**: the temperature and sky sit in the top bar (the first `weather.` entity, or the one in *Settings*); a tap shows now plus the next five days.
- **Gaming room**: the *Gaming* group (since 0.28) has a 77" TV and the light behind it, a TV bench, triangle and hexagon light panels, a controller wall, figure shelves and a glass cabinet, an L desk, a gaming chair, a lounge sofa, a ceiling light line, a voice assistant's screen and a sliding glass wall. Light pieces take their light's colour and brightness and move while it plays an effect; the glass slides with its door sensor.
- **Open view** (Settings → Floor plan, off by default): leaves out the walls nearest the camera and keeps the plan clear of the scene bar, like a model with its front taken off. A screen where somebody switched *Hide front walls* keeps its own choice.
- **Power on the plan**: place the *Electric panel* piece (Furniture → Smart) on an outside wall, link it to your grid power sensor (W or kW), and turn it so its back faces outside. Dots flow in along a line, faster and from green to orange to red as the house draws more, with the number next to it. Animations run at 30 fps to go easy on a wall tablet.
- **Open Home Assistant on SmartNest**: Home Assistant's Dashboards list only offers its own dashboards, so use *Edit → Settings → Home page* instead (or the 🔒 menu on a kiosk screen). It applies to the account signed in on that screen.
- **Kiosk mode**: in *Edit → Settings*, set a PIN and tick *Kiosk mode on this screen*. That screen hides Home Assistant's sidebar, and the Edit button becomes a 🔒: editing, renaming and leaving kiosk mode need the PIN. It is per screen, so your phone stays normal. For a wall tablet signed in as a non-admin user, open the dashboard with `?kiosk` at the end of the address (`?kiosk=0` turns it off).
- **Device names**: as an admin, open any device and tap ✏️ *Rename* to give it a dashboard name (Home Assistant's own name stays as it is; the ↺ button goes back to it).
- **Talk to your home** (off by default): *Edit → Settings → Voice assistant* shows a microphone button in the top bar and picks which Assist pipeline answers (empty = Home Assistant's preferred one). In the Home Assistant app it opens the app's own Assist screen with that pipeline. In a browser it opens SmartNest's own sheet: it records the microphone, streams it to the pipeline, shows what was heard and the answer, and speaks the answer; a text box sends typed questions. Browsers allow the microphone only over https (or localhost). Hidden in child mode and for guests and restricted accounts, because Assist acts on every exposed device, past SmartNest's own limits.
- **Settings**: home name, language, theme, default room, reduce effects.

**Save** stores the layout in HA (`.storage/smartnest_pro.dashboard`) and pushes it to every open screen. Anyone can view; only admins can save.

## Develop

```bash
npm install
```

```bash
npm run dev
```

Opens `dev/index.html` with a fake Home Assistant (`dev/mock.ts`). The demo house picture is local only (`custom_components/smartnest_pro/frontend/static/house-default.jpg`, git-ignored); without it the demo shows the placeholder. The dev bar switches English/Arabic, dark, an empty setup, and a non-admin user.

```bash
npm run build
```

Typechecks, builds the panel into `custom_components/smartnest_pro/frontend/`, and copies the version from `package.json` into `manifest.json`. Bump `version` in `package.json` before each release so browsers fetch the new build.

## Layout

```
custom_components/smartnest_pro/   the integration HACS installs
  __init__.py      registers the panel, static paths, upload view
  websocket.py     smartnest_pro/config/get | save | subscribe, timer/set | cancel | list
  upload.py        POST /api/smartnest_pro/upload (admins, raster images only)
  frontend/        built panel
src/
  app.ts           panel shell: loading, theme, layouts, edit mode
  plan/            3D floor plan: geometry, three.js scene, live effects, editor
  cards/           energy, climate, devices, room panel, scenes
  pages/           rooms, climate, lights, robot, family, energy, security, media
  settings.ts      edit-mode sheets
  ha.ts            hass helpers (areas, room info, toggles)
  i18n.ts          English + Arabic strings
dev/               mock Home Assistant for local work
```

Pages: Home, Rooms, Climate, Lights, Robot, Family, Energy, Security, Media. Pages with no matching devices are hidden.

**My page** (under More): a page you fill yourself. In edit mode, open it and tap *Settings* to name it and add sections: *Devices and readings* (any entities: switches and helpers toggle, scripts and scenes run, option lists open a picker, cameras open live, locks and alarms are shown only), *To-do lists* (open items with their due time) and the *Night check*. It stays out of the menu until it has a section. Stored in the layout under `pages.custom`.

**Remotes** (under More): one remote-shaped card per device learned on an IR or RF remote (Broadlink, Tuya Local) with `remote.learn_command`. The server reads the learned button names from Home Assistant's code files (never the codes themselves) for the remotes each account may see (`smartnest_pro/remotes/list`). Power, mute, input, volume (hold to repeat), channel, arrows, numbers, player keys and numbered inputs get their own icon and name; other buttons show their own name. A tap sends `remote.send_command` with the card's device and button. In edit mode, open it and tap *Settings* to add a remote (pick the remote and its learned device), name it, pick its icon, rename or leave out buttons, order and remove it. It stays out of the menu until it has a remote. Stored in the layout under `pages.remotes`.

**Apple TV on the Remotes page**: an Apple TV (the `apple_tv` integration's remote entity; HomePods are left out) can be added from the same *Add a remote* list. Its card is shaped like a Siri remote: power, back and TV (hold it for Control Center), a round clickpad (tap an edge or swipe across it; hold an edge to repeat; the centre selects), skip back, play/pause, skip forward, volume and an apps sheet that opens any app from the Apple TV's list. Power sends `suspend` or `wakeup`, never `remote.turn_off`, which in this integration only disconnects Home Assistant; when Home Assistant isn't connected, power connects it (`remote.turn_on`). *Volume through* sends the volume and mute buttons learned on another card (the speakers the sound comes out of); without it, the Apple TV's own volume. While something plays, the card shows the artwork, title and app; now playing and apps need the Apple TV's media player, so accounts that may not see it get the remote alone. Stored as `{"preset": "apple_tv", "entity": "remote.…", "volume": "<card id>"}` without a `device`.
