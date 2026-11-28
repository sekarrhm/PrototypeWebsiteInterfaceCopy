CONTEXT & OVERVIEW

Design a complete UI prototype for PRIMA (an interactive digital learning material / bahan ajar digital) for Indonesian high school students (Grade XI, ages 16-17). The product guides students through reading argumentative texts using a three-stage metacognitive strategy: Planning (before reading), Monitoring (during reading), and Evaluating (after reading). The interface must feel modern, calm, and academically credible — not childish, not corporate. Think of it as a clean study app that a high schooler would actually want to open.

DESIGN SYSTEM

Color Palette:

Primary dark: 
#1B2E4B (deep navy — used for top bars, headers, hero sections)
Primary accent: 
#3B7DD8 (medium blue — used for buttons, active states, progress)
Light accent: 
#5BA3F5 (sky blue — used for gradients, highlights)
Planning color: 
#DBEAFE / 
#1E40AF (blue family)
Monitoring color: 
#D1FAE5 / 
#065F46 (green family)
Evaluating color: 
#FEF3C7 / 
#92400E (amber family)
Surface light: 
#F8FAFC
Surface medium: 
#F1F5F9
Border: 
#E2E8F0
Text primary: 
#1E293B
Text secondary: 
#64748B
Text muted: 
#94A3B8
Success: 
#34D399 / 
#ECFDF5
Error/wrong: 
#F87171 / 
#FEF2F2

Typography:

Font family: Plus Jakarta Sans (primary) — or Poppins as alternative
Heading large: 22px, weight 600
Heading medium: 17px, weight 500
Body: 13-14px, weight 400
Caption/label: 11-12px, weight 500, letter-spacing 0.04em
All body text: left-aligned

Corner radius: 10-12px for cards, 8-9px for buttons and inputs, 20px for pills/badges

Spacing: 16-20px padding inside cards, 8-12px gap between elements

Aspect ratio: 16:9 for the overall canvas (mobile-first, 390px wide)

Shadow: subtle — 0 1px 3px rgba(0,0,0,0.08)

SCREENS TO DESIGN (8 screens total)

SCREEN 1: Login / Onboarding

Layout: centered, vertical stack

Top: PRIMA logo mark (rounded square 
#1B2E4B with white "P" letter, 52x52px, radius 14px)
App name "PRIMA" below logo in 18px weight 500
Tagline: "Belajar membaca lebih terarah" in text-secondary, 13px
24px gap
Three input fields stacked:
"Nama lengkap" with placeholder "Tulis namamu di sini"
"Kelas" with placeholder "Contoh: XI IPS 2"
"Kode kelas" with placeholder "Masukkan kode dari gurumu"
Each field: white background, 0.5px border 
#CBD5E1, radius 9px, 10px 12px padding, 13px font
Primary button "Mulai belajar" — full width, 
#1B2E4B background, white text, 14px weight 500, radius 10px, 11px vertical padding
Thin divider "atau" centered between two lines
Secondary button "Lanjut dengan Google" — white background, border 
#E2E8F0, Google logo icon left, 13px text, same padding

SCREEN 2: Landing / Home Hero

Layout: full-bleed hero section + content below

Hero section (top ~40% of screen): gradient background from 
#1B2E4B to 
#213F6A
Small badge pill: star icon + "Kelas XI · Teks Argumentatif" — white text, 11px, semi-transparent white background, rounded pill
Heading: "Baca lebih cerdas, bukan lebih keras" — white, 22px, weight 500, line-height 1.2
Sub: "Panduan membaca berbasis Planning · Monitoring · Evaluating" — white 60% opacity, 13px
CTA button: "Lanjut belajar →" — 
#3B7DD8 background, white text, radius 12px
Stats row below hero (3 equal columns, thin border between):
"1/3" + "Unit selesai"
"67%" + "Progress"
"12" + "Menit belajar"
Numbers in 
#3B7DD8, 18px weight 500; labels in text-muted, 10px uppercase
Section label "Pilih unit" — 11px uppercase, muted, spacing
Three unit cards stacked:
Card 1 (completed): checkmark icon in 
#D1FAE5 square, "Unit 1 — Teks pendek", "±300 kata · Selesai", green badge "Selesai"
Card 2 (active): book icon in 
#DBEAFE square, "Unit 2 — Teks sedang", "±500 kata · Tahap Monitoring", blue badge "Lanjutkan", card has blue border 
#93C5FD
Card 3 (locked): lock icon, greyed out 50% opacity, "Unit 3 — Teks panjang", grey badge "Terkunci"

SCREEN 3: Unit Intro / PME Overview

Layout: white screen, centered content

Top bar: 
#1B2E4B background, "PRIMA" logo left, "Unit 2" pill chip right (white text, semi-transparent bg)
PME step indicator (horizontal, 3 steps):
Step dots: "P" (active = 
#3B7DD8 filled white text), "M" (inactive = surface-medium border), "E" (inactive)
Labels below each dot: "Planning", "Monitoring", "Evaluating" — 10px
Thin lines connecting dots
Progress bar: 6px height, full width, 
#E8EDF2 track, 
#3B7DD8 fill gradient, showing 15%
Progress label row: "Tahap Planning" left, "15%" right in blue, 12px
Tag pill: clipboard icon + "Sebelum membaca" — blue background 
#DBEAFE, 
#1E40AF text
Short instruction box (subtle surface background): "Sebelum membaca teks utuh, lihat judul dan paragraf pembuka berikut. Prediksi arah argumen penulisnya dulu."
Text preview card (left blue border 3px 
#3B7DD8, rest surface background, radius 0 8px 8px 0):
"JUDUL + PARAGRAF PEMBUKA" label — 10px uppercase muted
Bold title: "Larangan Plastik Sekali Pakai: Solusi atau Hambatan?"
Body text: 2-3 sentences of sample text, 12px, line-height 1.7
"Tulis prediksimu:" label, 12px weight 500
Two input areas (min-height 52px each), slightly focused blue border on first one:
"Menurutku, penulis akan berargumen bahwa..."
"Argumen yang mungkin muncul:"
Bottom navigation bar: "← Kembali" ghost button left, "Mulai membaca →" primary blue button right

SCREEN 4: Monitoring — Reading Block

Layout: similar to Screen 3 but green theme for Monitoring stage

Top bar same style
PME step indicator: P step now shows green checkmark (
#D1FAE5 background, 
#065F46 check), M step active in 
#3B7DD8, E step inactive
Connector line between P and M: green 
#34D399
Progress: 55%, "Membaca blok 2"
Tag pill: eye icon + "Saat membaca" — green theme 
#D1FAE5 / 
#065F46
Chip in top-right area: "Blok 2 dari 3"
Text block card (left border 3px green 
#059669):
"BLOK 2 — ARGUMEN UTAMA" label
Body text paragraph (2-3 sentences of sample argumentative text), 12px, line-height 1.7
"Cek pemahamanmu sebelum lanjut:" label, 12px weight 500
Checklist card (surface-medium bg, radius 12px, padding 14px):
Three checkbox items stacked:
[checked in blue] "Aku paham argumen di blok ini"
[unchecked] "Blok ini masih mendukung prediksi awalku"
[unchecked] "Ada bagian yang belum aku mengerti"
Checkboxes: 18x18px, radius 5px, checked = 
#3B7DD8 with white tick
Small input area for "Bagian yang belum jelas:" — 40px min height, muted text
Bottom nav: "← Blok 1" ghost, "Blok 3 →" primary

SCREEN 5: Evaluating — Multiple Choice with Feedback

Layout: amber/evaluating theme

Top bar, PME indicator: P and M both show green checkmarks, E active in 
#3B7DD8
Progress: 90%, "Hampir selesai!"
Tag pill: scales icon + "Setelah membaca" — amber 
#FEF3C7 / 
#92400E
Question text: "Manakah argumen yang paling kuat dalam teks ini?" — 13px weight 500
Three MC option cards stacked (each: flex row, circle key + text, radius 10px):
Option A (wrong answer — red state): red border 
#F87171, 
#FEF2F2 background, red circle "A"
Option B (correct answer — green state): green border 
#34D399, 
#ECFDF5 background, green circle "B"
Option C (unselected): default border, white bg, muted circle "C"
Feedback card A (wrong): 
#FEF2F2 background, 
#FCA5A5 border, 0.5px, radius 10px:
"⚠️ Opsi A adalah kontra-argumen, bukan argumen terkuat..." — 11px 
#991B1B
Feedback card B (correct): 
#ECFDF5 background, 
#6EE7B7 border:
"✓ Opsi B paling kuat karena didukung data konkret..." — 11px 
#065F46
Bottom nav: "← Kembali" ghost, "Soal esai →" primary

SCREEN 6: Evaluating — Essay Question

Layout: continuation of Evaluating stage

Same top bar and PME indicator as Screen 5
Progress: 92%
Tag pill same amber style + "Soal Esai"
Essay question text: 13px weight 500, 2 lines max
Scaffolding note (small info box with icon): "Perhatikan kata kerja dalam soal. 'Evaluasi' artinya kamu harus menyatakan pendapatmu DAN memberikan bukti dari teks." — 11px, 
#EFF6FF background, 
#BFDBFE border
Large textarea: min-height 120px, placeholder "Tulis jawabanmu di sini...", surface-light background, border 
#E2E8F0
Bottom nav: "← Soal PG" ghost, "Selesai →" primary (full width option)

SCREEN 7: Reflection / Unit Complete

Layout: centered celebration state

Top bar same
Progress bar: 100%, full blue
Center content (vertically centered):
Trophy/celebration icon: 48px circle 
#DBEAFE with 🎯 emoji or star icon
Heading: "Unit 2 selesai!" — 17px weight 500
Sub: "Kamu sudah melewati ketiga tahap PME untuk teks ini." — 13px text-secondary
Reflection card (surface-medium bg, radius 12px, padding 14px):
Label: "Refleksi cepat" — 12px weight 500
Question: "Strategi mana yang paling membantumu hari ini?"
Small textarea: 60px min-height
Self-assessment checklist (3 items):
[checkbox] "Saya bisa memprediksi isi teks sebelum membaca"
[checkbox] "Saya bisa memantau pemahaman saat membaca"
[checkbox] "Saya bisa menilai kekuatan argumen dalam teks"
Two buttons:
Primary: "Lanjut ke Unit 3 →"
Ghost: "Kembali ke beranda"

SCREEN 8: Pop-up / Modal Overlay

Layout: dimmed overlay (rgba black 40%) over any screen, centered modal

Modal card: white, radius 16px, padding 22px 20px, width 320px max, centered
Icon circle: 48px, 
#DBEAFE background, 🎯 or ✓ icon in 
#3B7DD8
Title: "Planning selesai!" — 15px weight 500
Body: 2 short sentences explaining what's next + bold reminder — 12px text-secondary, line-height 1.6
CTA button: "Lanjut ke Monitoring →" — full width, 
#3B7DD8, white text, radius 10px
Below modal: mini progress indicator showing 33% with label
COMPONENT LIBRARY TO BUILD

Create these reusable components:

Top navigation bar (with logo + chip variant)
PME step indicator (3 states: inactive / active / completed)
Progress bar (with label row above)
Tag pill (3 color variants: blue/Planning, green/Monitoring, amber/Evaluating)
Unit card (3 states: completed / active / locked)
Text block card (2 border color variants: blue and green)
Input area / textarea (default and focused state)
Checklist item (checked and unchecked state)
Multiple choice option (default / correct / wrong state)
Feedback card (correct and wrong variant)
Primary button (default, full-width variant)
Ghost/outline button
Badge pill (completed / active / locked)
Modal overlay
PROTOTYPE CONNECTIONS

Link the screens in this flow:
Screen 1 (Login) → Screen 2 (Home) → Screen 3 (Planning) → Screen 4 (Monitoring) → Screen 5 (Evaluating MC) → Screen 6 (Essay) → Screen 7 (Reflection) → Screen 8 (Pop-up, triggered between Screen 3 and 4)

From Screen 7, button "Lanjut ke Unit 3" loops back to Screen 3 (reset state for Unit 3).

TONE AND FEEL

The overall vibe should feel like: a calm, focused study tool. Not a game, not a corporate dashboard, not a children's app. Imagine a student opening this on their phone to actually study — it should feel inviting but serious enough that they trust the content. White space is your friend. Avoid clutter. Every element on screen should earn its place.