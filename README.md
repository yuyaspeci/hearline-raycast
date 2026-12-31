# Hearline for Raycast

Control **[Hearline](https://hearlineapp.com/en)** — the 100% on-device live bilingual subtitles and language learning workspace for macOS — directly from Raycast.

## Commands

- **Toggle Live Subtitles** (`hearline://toggle`) — Pause active live subtitles or bring Hearline forward to confirm starting.
- **Start Live Subtitles** (`hearline://start`) — Open Hearline and confirm starting live on-device bilingual captions.
- **Stop & Save Session** (`hearline://stop`) — Stop listening and save the bilingual transcript locally.
- **Swap Translation Languages** (`hearline://swap`) — Flip source and target languages when idle.
- **Toggle Floating Subtitles** (`hearline://floating`) — Show or hide the always-on-top macOS floating subtitle bar.
- **Search Saved Transcripts** (`hearline://search?q=...`) — Jump directly into local full-text search across saved transcripts and starred highlights.

## Privacy & Consent

Hearline runs 100% on-device with zero developer servers (`DATA_NOT_COLLECTED`). For your safety, external URL commands (`hearline://start`) never begin microphone or system-audio capture silently — Hearline brings its window forward and asks for explicit confirmation first.

## Requirements

- macOS 15+ (Apple Silicon recommended)
- [Hearline for Mac](https://apps.apple.com/app/id6835448054) (v1.1.5+ for `hearline://` URL routing)
