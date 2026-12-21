---
lang: en
title: "Screen recorder online: how to record your screen with audio without installing anything"
description: "Record your screen, a window or a tab right in the browser: when audio works, which formats come out and tips for a clean recording - without uploading the video anywhere."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["screen recorder", "video", "tutorial", "privacy"]
---

## The browser can already record your screen

Since the `getDisplayMedia` API, any modern browser can capture the screen, a window or a tab - no OBS or extensions needed. Combined with `MediaRecorder`, the capture becomes a video file on the spot.

## Audio: the usual failure point

Audio is the confusing part:

- **Chrome tab**: you can capture the tab's own audio (great for videos, classes, calls).
- **Whole window**: usually video only.
- **Entire screen**: depends on the OS - on Windows sharing system audio is usually possible.
- **Microphone**: not captured by this flow; for narration, record the voice separately and combine later.

If there is no sound, check that you ticked the audio option in the browser picker when sharing.

## Formats

The browser records **WebM** (VP8/VP9/Opus) or **MP4** (H.264/AAC) when supported. WebM is great for the web and YouTube; if you need MP4 for editing, convert it afterwards with the [Media Compressor](../../tools/media-compressor/) or FFmpeg.

## Tips for a clean recording

1. **Close notifications** and tabs with sensitive information - they show up in the video.
2. Record at **1080p at most**: bigger resolutions strain real-time processing.
3. When possible, share the **tab** instead of the whole screen: fewer distractions and easier audio.
4. Do a 10-second test before recording something important.

## When the browser is not enough

For long recordings, multiple audio sources, editing or camera alongside the screen, a dedicated app (OBS, for instance) is better. For short tutorials, demos and feedback, the browser is enough.

Open the [Screen Recorder](../../tools/screen-recorder/): the video is produced on your computer and only you decide what to do with it.
