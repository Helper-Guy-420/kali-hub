// Kali Hub configuration — edit THIS file, not dashboard.html.
// No passwords or secret keys in here. Keep camera credentials on your
// server side; the browser only ever sees the stream URL you give it.
window.KALI_HUB_CONFIG = {
  // Weather pill (top right). Set your own town + coordinates.
  place: "Your Town",
  latitude: 42.05,
  longitude: -82.60,
  timezone: "America/Toronto",

  // --- Night mode ---
  // Auto-dims the whole dashboard (camera included) between these
  // hours, 24h clock. Tap the NIGHT button on screen to cycle
  // AUTO -> ON -> OFF. dim: 0 = no dimming, 0.48 = about half dark.
  night: { startHour: 22, endHour: 7, dim: 0.48 },

  // --- Cameras (the main panel) — up to FOUR total ---
  // Four spots below. Fill in streamUrl for each camera you have;
  // spots left empty are skipped. With 2+ cameras filled in, transparent
  // next/back arrows appear on the feed to switch between them.
  // No auto-switching — it only changes when you tap an arrow.
  cameras: [
    {
      label: "GARAGE · LIVE",
      // MJPEG stream URL from your own server, e.g. "garage.mjpg?k=YOUR_KEY"
      streamUrl: "",
      // Optional JSON endpoint: { "fps": 9.4, "ping_ms": 12 }
      // Drives the signal bars in the top-right of the feed. "" = hide.
      signalUrl: "signal.json",
      // Optional PTZ endpoint for the joystick. POSTs JSON:
      // { "x": -1..1, "y": -1..1, "z": -1..1, "stop": true/false }
      // Your server turns that into ONVIF ContinuousMove/Stop.
      // "" = joystick hidden. Zoom +/- is digital (in-page) either way.
      ptzUrl: "",
      showJoystick: true,
      showZoom: true
    },
    {
      label: "FRONT DOOR · LIVE",
      streamUrl: "",
      signalUrl: "",
      ptzUrl: "",
      showJoystick: true,
      showZoom: true
    },
    {
      label: "CAMERA 3 · LIVE",
      streamUrl: "",
      signalUrl: "",
      ptzUrl: "",
      showJoystick: true,
      showZoom: true
    },
    {
      label: "CAMERA 4 · LIVE",
      streamUrl: "",
      signalUrl: "",
      ptzUrl: "",
      showJoystick: true,
      showZoom: true
    }
  ],

  // --- Side cards (right column) ---
  // Put whatever you want here. Each card reads one field from dataUrl
  // JSON (dot paths work, e.g. "pc.cpu"), or shows a fixed `value`.
  // Add, remove, rename, recolour freely — three is just the default.
  dataUrl: "temps.json",
  cards: [
    { label: "CPU TEMP", field: "cpu", unit: "°", sub: "Celsius", color: "#ff8c42" },
    { label: "GPU TEMP", field: "gpu", unit: "°", sub: "Celsius", color: "#2ee6a8",
      badgeField: "fan", badgeSuffix: "% fan" },
    { label: "NETWORK", labelField: "netlabel", field: "net_down", unit: "",
      subField: "net_up", subPrefix: "Mbps down · ", subSuffix: " up",
      decimals: 1, color: "#ffd34d" }
  ]
};
