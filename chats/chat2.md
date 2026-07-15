# Multilingual platform setup

_Started 2026-07-10 20:14 UTC_

---

## User

Make it multilingual , English, Urdu, Arabic. Where user can choose language of the new and of portal as well.

## Assistant

_[tool: read_file]_

_[tool: update_todos]_

_[tool: list_files]_

I've mapped out the multilingual work as a todo list. My session is pausing due to quota, so I haven't started editing yet — here's the plan I'll execute next:

**Two independent language controls**
1. **Portal language** (EN/UR/AR) — flips all UI chrome (nav, buttons, labels) and triggers full RTL layout mirroring for Urdu/Arabic.
2. **News language** — lets the reader choose the feed's content language separately from the interface.

**Key technical steps**
- Translation dictionary for all portal strings across the three languages, applied through the app's components.
- RTL support: `dir="rtl"` on Urdu/Arabic, mirrored sidebar/layout, plus proper fonts (Noto Nastaliq Urdu, Noto Naskh Arabic) while keeping Lyceum's Oxford Royal tokens.
- Both choices persisted to `localStorage`.

Everything stays grounded in the bound Lyceum Group design system. When the session resumes I'll start by reading `app/app.jsx`, `screens.jsx`, and `data.jsx` to catalog every string, then build the switchers and translations.

## User

on top of desing there is written 
n
newsify · redesign
A faster, friendlier way to read the world.
One typeface (Outfit), a clean light + dark system, region and topic filters, a swipeable brief mode, save-for-later and live tickers — built to feel effortless. Both frames below are fully interactive.

✨
Single Outfit type system
◐
Light + dark, auto-detected
⇄
Swipe-to-save brief mode
⚑
delete this and show clean design

