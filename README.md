# Kali Hub

Your device. Your way. Your rules.

Kali Hub turns a Google Nest Hub into your own dashboard — no Gemini required. It shows a 12-hour clock, animated weather background (sun / cloud / rain / snow / wind), and pops up split-screen security cameras when motion is detected, then returns to the dashboard.

## Tested
- Linux only (Kali/Debian). Not tested on Windows or macOS.
- Google Nest Hub (2nd gen)
- Wyze Cam Pan v4 via Docker Wyze Bridge
- Cam720 / Jooan-style RTSP camera

## How it works
1. A small dashboard page is served from your Linux PC and cast to the Nest Hub with `catt`.
2. Camera frames are watched locally for motion.
3. On motion, both cameras pop up split-screen for 60 seconds.
4. Dashboard returns automatically. A keepalive recasts before DashCast times out.

## Setup (outline)
- Install `catt`, `ffmpeg`, Python 3.
- Serve this folder over HTTPS (e.g. Tailscale Funnel) — Nest Hub blocks local HTTP pages.
- Cast: `catt -d <hub-ip> cast_site https://your-url/dashboard.html`
- Point the motion watcher at your RTSP streams. Keep passwords in private files, never in code.
- Use a random secret folder name for camera snapshots so links aren't guessable.

## Privacy
- Cameras and Home Assistant are never exposed publicly.
- Snapshot links use a random path.
- Motion detection runs locally on your PC.

## Limits (honest)
- Camera pop-up is fast-refresh snapshots, not true live video — Hub blocks local live video.
- DashCast times out; keepalive recast handles it.
- Person-only detection is experimental.

Built by Aaron Joseph Corrado with Kali.
