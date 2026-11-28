Apply a complete visual redesign to all screens. Replace every color, font, and size reference with the new system below. Do not keep any element from the previous color palette.

New color system — replace all existing colors globally:

Base Ink (main text, headers, top bars): 
#181A20
Surface Warm (main background): 
#FAFAF7
Card Surface (card backgrounds): 
#FFFFFF
Border and lines: 
#E5E7EB
Primary Brand (hero background, sidebar, primary dark areas): 
#1E1B4B
Accent Highlight (buttons, active states, progress bar fill, focus rings): 
#4F46E5

PME stage colors — replace all three stage color systems:
Planning stage — background tag: 
#E0E7FF, text and icon: 
#3730A3
Monitoring stage — background tag: 
#DCFCE7, text and icon: 
#166534
Evaluating stage — background tag: 
#FEF3C7, text and icon: 
#92400E

Correct answer state: 
#22C55E fill, 
#DCFCE7 background
Wrong answer state: 
#EF4444 fill, 
#FEE2E2 background
Text primary: 
#181A20
Text secondary: 
#6B7280
Text muted: 
#9CA3AF

New typography system — replace all fonts globally:

Heading font (h1, h2, h3, screen titles, unit names, card titles): Clash Display, weight 500. Load from Fontshare: https://api.fontshare.com/v2/css?f[]=clash-display@500&display=swap

Body font (all body text, labels, descriptions, placeholders, button text, captions): Satoshi, weight 400 regular and 500 medium. Load from Fontshare: https://api.fontshare.com/v2/css?f[]=satoshi@400,500&display=swap

Unified font size scale — apply consistently across all screens:

Screen title (main heading per screen): 20px Clash Display weight 500
Card title / section heading: 15px Clash Display weight 500
Body text (descriptions, reading content): 13px Satoshi weight 400, line-height 1.65
Label / tag text (PME stage labels, badges): 11px Satoshi weight 500, uppercase, letter-spacing 0.05em
Caption / metadata: 11px Satoshi weight 400 text-muted
Button text: 13px Satoshi weight 500
Input placeholder: 13px Satoshi weight 400 text-muted
Navigation label: 12px Satoshi weight 500

Apply this scale consistently. No element should use a size outside this scale. Remove any inconsistencies where similar elements use different sizes.

Update PME stage analogy labels — replace all stage name references:

Planning stage label: "Atur Kompas · Sebelum Membaca"
Monitoring stage label: "Jaga Langkah · Saat Membaca"
Evaluating stage label: "Uji Puncak · Setelah Membaca"

Update the 3-step guide cards on the home screen with these new labels and descriptions:

Card 1 — Planning 
#E0E7FF / 
#3730A3:
Label: "Planning · Atur Kompas"
Title: "Petakan Rute"
Description: "Amati judul dan paragraf pembuka untuk memprediksi alur argumen penulis."

Card 2 — Monitoring 
#DCFCE7 / 
#166534:
Label: "Monitoring · Jaga Langkah"
Title: "Telusuri Jalur"
Description: "Jaga fokus dan cek tingkat pemahamanmu paragraf demi paragraf."

Card 3 — Evaluating 
#FEF3C7 / 
#92400E:
Label: "Evaluating · Uji Puncak"
Title: "Tinjau Puncak"
Description: "Evaluasi kebenaran argumen dan tarik kesimpulan utamanya secara menyeluruh."

Add a footer to every screen except Login and the Completion screen:

Footer sits at the very bottom of each screen, below all content, above the bottom navigation bar. Footer background: 
#1E1B4B. Padding: 20px 16px. Full width.

Footer content layout (vertical stack, centered):

Row 1 — Brand:
Lektur logo mark (small, 20px circle version) + "LEKTUR" in 13px Clash Display weight 500 white + slogan "Navigasi bacaan. Navigasi pikiran." in 11px Satoshi weight 400 rgba(255,255,255,0.6). Logo and name inline, slogan below.

Row 2 — PME badges (horizontal row, centered, margin-top 12px):
Three small pill badges inline with bullet separators:
Badge 1: 
#3730A3 text on 
#E0E7FF background — "Atur Kompas"
Separator: · in white 40% opacity
Badge 2: 
#166534 text on 
#DCFCE7 background — "Jaga Langkah"
Separator: ·
Badge 3: 
#92400E text on 
#FEF3C7 background — "Uji Puncak"
Each badge: 10px Satoshi weight 500, padding 3px 8px, border-radius 20px.

Row 3 — Navigation links (horizontal row, centered, margin-top 12px):
"Beranda" · "Pilih Unit" · "Panduan PME" · "Tentang Lektur"
Each link: 11px Satoshi weight 400, white 70% opacity. Separators · white 40% opacity.

Row 4 — Academic credit (margin-top 10px):
"Lektur — Bahan Ajar Digital Membaca Pemahaman Kelas XI SMA."
11px Satoshi weight 400, white 50% opacity, centered.

Row 5 — Copyright (margin-top 6px):
"© 2026 Lektur. All rights reserved."
10px Satoshi weight 400, white 40% opacity, centered.

Add a new screen: Tentang Lektur

This screen is accessible from the footer navigation link "Tentang Lektur" and from the main navigation. Background: 
#FAFAF7. Top bar: 
#1E1B4B with "Tentang Lektur" as title in 15px Clash Display white, back arrow left.

Content layout (single column, 16px horizontal padding, scrollable):

Section 1 — Hero block:
Lektur logo mark (40px circle, 
#4F46E5 background, white book icon) centered.
Below: "Lektur" in 22px Clash Display weight 500 
#181A20, centered.
Below: "Bahan Ajar Digital Membaca Pemahaman Teks Argumentatif Berbasis Strategi Metakognitif PME" in 13px Satoshi weight 400 text-secondary, centered, line-height 1.6, max-width 300px, margin 0 auto.
Background of this block: 
#FFFFFF, border-radius 12px, padding 24px, border 1px 
#E5E7EB, margin-bottom 16px.

Section 2 — Tentang aplikasi:
Section heading: "Apa itu Lektur?" — 15px Clash Display weight 500 
#181A20.
Body: "Lektur adalah bahan ajar digital interaktif yang dirancang untuk membantu siswa kelas XI SMA memahami teks argumentatif secara lebih mendalam dan terstruktur. Melalui tiga tahap strategi metakognitif — Planning, Monitoring, dan Evaluating — Lektur memandu proses berpikirmu sebelum, saat, dan setelah membaca." — 13px Satoshi weight 400 text-secondary, line-height 1.65.
Card: white background, border 1px 
#E5E7EB, radius 12px, padding 16px, margin-bottom 12px.

Section 3 — Tujuan:
Heading: "Untuk siapa Lektur dibuat?"
Body: "Lektur dikembangkan khusus untuk peserta didik kelas XI SMA sebagai pendamping belajar membaca pemahaman teks argumentatif, selaras dengan Capaian Pembelajaran Fase F Kurikulum Merdeka yang menuntut kemampuan evaluatif berbasis logika berpikir."
Same card style as Section 2.

Section 4 — Panduan penggunaan lengkap:
Heading: "Cara menggunakan Lektur"
Four numbered steps, each as a row inside the card:
Step 1: circle "1" in 
#E0E7FF 
#3730A3 + bold label "Masuk ke aplikasi" + description "Masukkan nama, kelas, dan kode akses yang diberikan gurumu."
Step 2: circle "2" in 
#E0E7FF 
#3730A3 + "Pilih unit" + "Mulai dari Unit 1 dan selesaikan secara berurutan. Setiap unit memiliki teks dengan tingkat kompleksitas yang berbeda."
Step 3: circle "3" in 
#DCFCE7 
#166534 + "Ikuti tiga tahap PME" + "Setiap unit terdiri dari tiga tahap: Atur Kompas (Planning), Jaga Langkah (Monitoring), dan Uji Puncak (Evaluating)."
Step 4: circle "4" in 
#FEF3C7 
#92400E + "Selesaikan refleksi" + "Setiap tahap diakhiri dengan refleksi singkat untuk mengukur perkembangan strategimu."
Circle size 24px, label 13px Satoshi weight 500 
#181A20, description 12px Satoshi weight 400 text-secondary. Rows separated by 0.5px border 
#E5E7EB. Card: white background, border 1px 
#E5E7EB, radius 12px, padding 16px, margin-bottom 12px.

Section 5 — Penjelasan tahapan PME:
Heading: "Tiga tahap strategi membaca"
Three sub-cards stacked inside one card:

Sub-card 1 — Planning 
#E0E7FF background, radius 8px, padding 12px, margin-bottom 8px:
Tag: "Planning · Atur Kompas" — 10px 
#3730A3 uppercase weight 500.
Title: "Petakan Rute" — 13px Clash Display weight 500 
#3730A3.
Body: "Sebelum membaca teks utuh, amati judul dan paragraf pembuka. Prediksi klaim penulis dan kemungkinan arah argumennya. Ini membangun 'peta baca' yang membantumu tidak tersesat di tengah teks panjang." — 12px Satoshi weight 400 
#3730A3 80% opacity, line-height 1.6.

Sub-card 2 — Monitoring 
#DCFCE7 background, radius 8px, padding 12px, margin-bottom 8px:
Tag: "Monitoring · Jaga Langkah" — 10px 
#166534 uppercase weight 500.
Title: "Telusuri Jalur" — 13px Clash Display weight 500 
#166534.
Body: "Teks disajikan per blok. Di setiap jeda, kamu akan diminta mengecek pemahamanmu: apakah isi blok ini sesuai prediksi awalmu? Bagian mana yang belum dipahami? Monitoring mencegahmu kehilangan arah di tengah bacaan." — 12px Satoshi weight 400 
#166634 80% opacity, line-height 1.6.

Sub-card 3 — Evaluating 
#FEF3C7 background, radius 8px, padding 12px:
Tag: "Evaluating · Uji Puncak" — 10px 
#92400E uppercase weight 500.
Title: "Tinjau Puncak" — 13px Clash Display weight 500 
#92400E.
Body: "Setelah selesai membaca, nilai kekuatan argumen penulis secara keseluruhan. Apakah klaim didukung bukti yang kuat? Apakah penalarannya logis? Tahap ini melatih kemampuan berpikir kritis yang dituntut Kurikulum Merdeka Fase F." — 12px Satoshi weight 400 
#92400E 80% opacity, line-height 1.6.

Outer card: white background, border 1px 
#E5E7EB, radius 12px, padding 16px, margin-bottom 12px.

Section 6 — Kredit akademis:
Small centered block: "Dikembangkan sebagai bahan ajar digital dalam penelitian skripsi Program Studi Pendidikan Bahasa dan Sastra Indonesia, Universitas Pendidikan Indonesia, 2026." — 11px Satoshi weight 400 text-muted, centered, line-height 1.6.

Add footer at bottom of this screen as well (same footer as all other screens).