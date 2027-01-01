# Kali Hub

Your device. Your way. Your rules.

Kali Hub turns a Google Nest Hub into your own camera dashboard — no Gemini
required. The **live camera is the main panel**. Beside it sit three cards
you configure yourself: CPU / GPU / network by default, or literally
whatever you want to put there.

![Layout: clock + weather on top, live camera left, three cards right]

## The loadout

- **Live camera feed** (MJPEG) filling the main panel, labelled e.g.
  `GARAGE · LIVE` — **up to four cameras total**, with transparent
  next/back arrows (black outline) on the feed to switch between them
  and a `1 / 4` counter. Tap only, never auto-switching.
- **Signal strength** in the top-right of the feed: bars + live
  `fps · ping ms`, colour-coded green / yellow / red, auto-reconnects
  if the stream drops
- **Full screen button** (`FULL SCREEN`) in the bottom-left corner of
  every camera — tap it and the camera fills the whole screen; tap the
  same button again (`EXIT FULL`) to come back to the dashboard
- **Night mode** (`☾ NIGHT AUTO` button, top right): auto-dims
  the whole dashboard between 10 PM and 7 AM (hours + dim
  level set in `config.js`). Tap to cycle AUTO → ON → OFF.
- **Thumb-stick joystick** (`MOVE CAMERA`) bottom-left, beside the
  full screen button, for PTZ cameras — drag to pan/tilt, release to stop
- **Zoom + / −** bottom-right (digital zoom in the page, 1.0x–3.0x)
- **Clock + date** top-left, **weather pill** top-right (your town)
- **Three side cards** — default CPU TEMP, GPU TEMP + fan %, and
  NETWORK · LAN/Wi-Fi with down/up Mbps. No graphs, just big numbers.
- **No auto-switching**: the dashboard stays put. Motion pop-ups are
  off in this loadout; recording (if you run it) is separate.

## Add up to four cameras

`config.js` has four camera spots in the `cameras` list. Fill in
`streamUrl` (plus optional `signalUrl` / `ptzUrl`) for each camera you
have — garage, front door, and two more. Spots left empty are skipped,
so one camera shows no arrows, and two to four get the transparent
next/back arrows. Each camera keeps its own label, signal bars,
joystick, and zoom setting.

## Make the cards yours

Edit **`config.js`** — that's the only file you need to touch.

Each card reads one field from a JSON file your server writes
(`temps.json` by default), or shows a fixed value. Rename them, recolour
them, add more, drop to two — your screen, your call:

```js
cards: [
  { label: "CPU TEMP", field: "cpu", unit: "°", sub: "Celsius", color: "#ff8c42" },
  { label: "PI TEMP",  field: "pi_temp", unit: "°", sub: "Celsius", color: "#2ee6a8" },
  { label: "DISK FREE", field: "disk_free_gb", unit: " GB", sub: "kali drive", color: "#ffd34d" }
]
```

Dot paths work too (`field: "pc.cpu"`), and a card can be pure text:
`{ label: "STATUS", value: "All good", sub: "nothing on fire" }`.
See `examples/temps.example.json` for the default shape.

## Tested

- Linux only (Kali/Debian). Not tested on Windows or macOS.
- Google Nest Hub (2nd gen)
- Cam720 / Jooan-style RTSP + ONVIF PTZ camera (garage/driveway)
- Wyze Cam Pan v4 via a local RTSP bridge (front door)

## How it works

1. A small server on your Linux PC serves `dashboard.html` + `config.js`
   and casts it to the Nest Hub with `catt`. A keepalive recasts before
   DashCast times out and brings the dashboard back after "Hey Google".
2. Your server turns the camera's RTSP stream into MJPEG with `ffmpeg`
   (e.g. 512×288 @ ~10fps — small frames keep the Hub responsive).
   Camera passwords stay server-side in private files, never in the page.
3. `signal.json` reports frames actually sent + camera ping; the page
   draws the bars from that, so the label never lies about "live".
4. Joystick drags POST `{x, y, z, stop}` to your PTZ endpoint; your
   server sends ONVIF `ContinuousMove`/`Stop` to the camera. Add a
   ~1s auto-stop server-side so a dropped touch can't run the camera away.
5. `temps.json` is written by a small script on your PC (CPU/GPU temps,
   fan %, active network interface + down/up) — or whatever fields
   your cards ask for.

## Setup (outline)

- Install `catt`, `ffmpeg`, Python 3.
- Edit `config.js`: your town, up to four camera stream URLs, card fields.
- Serve this folder over HTTPS (e.g. Tailscale Funnel) — Nest Hub
  blocks local HTTP pages. Whitelist only the files the Hub needs;
  never serve your whole folder, scripts, or logs.
- Protect the camera stream and PTZ endpoint with a secret key in the
  URL — anyone holding the cast link can view/move the camera.
- Cast: `catt -d <hub-ip> cast_site https://your-url/dashboard.html`
- Hub caching tip: if the Hub keeps showing an old layout, rename the
  page file and delete the old one — `?v=` bumps alone don't break its cache.

## Privacy

- Cameras and Home Assistant are never exposed publicly beyond the
  key-protected stream you cast.
- No passwords, tokens, or secret paths in this repo or in `config.js`.
- Everything runs locally on your PC.

## Limits (honest)

- This is a cast page, not custom firmware. The Hub's bootloader is
  locked and the old USB exploit (chipicopwn) was patched by OTA in
  Dec 2021 — permanent firmware replacement isn't on the table.
- MJPEG over a tunnel has roughly a second of delay. Live, not instant.
- Zoom is digital: it enlarges the picture, so it gets softer at 3x.
  Many cheap PTZ cameras accept ONVIF zoom commands but ignore them.
- DashCast times out; the keepalive recast handles it.

Built by Aaron Joseph Corrado with Kali. Idea and first version his —
installers set it up their way, credit where it's due.

Source-available: see `LICENSE`.
