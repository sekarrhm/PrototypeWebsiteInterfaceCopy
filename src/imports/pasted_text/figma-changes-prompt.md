Ini prompt lengkapnya. Semua elemen yang kamu minta saya masukkan semua tanpa pengecualian.

PROMPT UNTUK FIGMA "ASK FOR CHANGES":

Make three separate changes: restore the missing footer on all screens, redesign the how-to section on the home screen, and add a new Tentang Lektur screen.

Change 1 — Restore footer on all screens except Login and Completion screen:

Add a footer component at the very bottom of every screen (Beranda, all Unit screens, all Reading screens, Tentang Lektur). The footer sits below all content and above the bottom navigation bar if one exists. If there is no bottom nav bar, the footer is the last element on the screen.

Footer specifications:
Background color: 
#1E1B4B
Padding: 24px 16px
Width: full screen width

Footer content — five rows stacked vertically, all centered:

Row 1 — Brand block:
Inline row: small circle logo mark (18px, 
#4F46E5 background, white book icon 10px) + "LEKTUR" text (Inter 13px weight 700 white letter-spacing 0.08em). Gap between logo and name: 6px. Below this inline row, on a new line: "Navigasi bacaan. Navigasi pikiran." in Inter 11px weight 400 rgba(255,255,255,0.6), margin-top 4px.

Row 2 — PME badge strip (margin-top 14px):
Three small pill badges in a horizontal row, centered, with bullet separators between them.
Badge 1: "Atur Kompas" — background 
#E0E7FF, text 
#3730A3, Inter 10px weight 600, padding 3px 9px, border-radius 20px.
Separator dot: · Inter 11px rgba(255,255,255,0.35), margin 0 6px.
Badge 2: "Jaga Langkah" — background 
#DCFCE7, text 
#166534, same sizing.
Separator dot same.
Badge 3: "Uji Puncak" — background 
#FEF3C7, text 
#92400E, same sizing.

Row 3 — Navigation quick links (margin-top 14px):
Four links in a horizontal row, centered, separated by · dots.
Links: "Beranda" · "Pilih Unit" · "Panduan PME" · "Tentang Lektur"
Each link: Inter 11px weight 400 rgba(255,255,255,0.65).
Separator dots: rgba(255,255,255,0.3).

Row 4 — Academic credit line (margin-top 10px):
"Lektur — Bahan Ajar Digital Membaca Pemahaman Kelas XI SMA."
Inter 11px weight 400 rgba(255,255,255,0.45), centered.

Row 5 — Copyright (margin-top 6px):
"© 2026 Lektur. All rights reserved."
Inter 10px weight 400 rgba(255,255,255,0.3), centered.

Change 2 — Redesign the "Cara menggunakan Lektur" section on the Beranda screen:

Remove the current 3-column card grid layout for this section. Replace it with a vertical single-column list of three rows instead.

New layout for the three PME steps:

Each step is a horizontal row (not a card), full width, no border, no card background. Each row contains three elements left to right: a colored number circle, a text block, and a colored tag pill on the far right.

Row 1 — Planning:
Left: circle 28px diameter, background 
#E0E7FF, Inter 12px weight 600 
#3730A3 centered, text "1".
Center text block (flex 1, padding 0 12px): title "Petakan Rute" Inter 13px weight 600 
#181A20, below it description "Amati judul dan prediksi alur argumen penulis." Inter 12px weight 400 
#6B7280, line-height 1.5.
Right: pill tag "Atur Kompas", background 
#E0E7FF, text 
#3730A3, Inter 10px weight 600 uppercase letter-spacing 0.05em, padding 3px 8px, border-radius 20px.

Row 2 — Monitoring (margin-top 12px):
Left: circle 28px, background 
#DCFCE7, text "2" Inter 12px weight 600 
#166534.
Center: title "Telusuri Jalur" + description "Cek pemahamanmu di setiap jeda blok teks."
Right: pill "Jaga Langkah", background 
#DCFCE7, text 
#166534.

Row 3 — Evaluating (margin-top 12px):
Left: circle 28px, background 
#FEF3C7, text "3" Inter 12px weight 600 
#92400E.
Center: title "Tinjau Puncak" + description "Nilai kekuatan argumen setelah selesai membaca."
Right: pill "Uji Puncak", background 
#FEF3C7, text 
#92400E.

Section heading above these rows: "Cara menggunakan Lektur" — Inter 15px weight 600 
#181A20, margin-bottom 14px.
No outer card wrapper for the whole section — just the rows sitting directly on the 
#FAFAF7 page background with 16px horizontal padding.
Add a 0.5px 
#E5E7EB divider line between each row.

Change 3 — Add new screen: Tentang Lektur:

Create a new full screen accessible from the footer "Tentang Lektur" link and from the navigation. Background 
#FAFAF7. This screen is scrollable.

Top bar: 
#1E1B4B background, back arrow icon left (white, 20px), "Tentang Lektur" title centered Inter 14px weight 600 white.

Screen content (16px horizontal padding, vertical stack):

Block 1 — Hero identity card (margin-top 16px):
White card, border 1px 
#E5E7EB, radius 12px, padding 24px 20px, centered content.
Circle logo mark: 44px, 
#4F46E5 background, white book icon 22px centered.
Below logo (margin-top 12px): "LEKTUR" Inter 20px weight 700 
#181A20 centered.
Below name (margin-top 6px): "Bahan Ajar Digital Membaca Pemahaman Teks Argumentatif Berbasis Strategi Metakognitif PME" Inter 12px weight 400 
#6B7280 centered line-height 1.6 max-width 260px margin 0 auto.

Block 2 — Tentang aplikasi (margin-top 12px):
White card, border 1px 
#E5E7EB, radius 12px, padding 16px.
Section label: "Apa itu Lektur?" Inter 13px weight 600 
#181A20, margin-bottom 8px.
Body text: "Lektur adalah bahan ajar digital interaktif yang dirancang untuk membantu siswa kelas XI SMA memahami teks argumentatif secara lebih mendalam dan terstruktur. Melalui tiga tahap strategi metakognitif — Planning, Monitoring, dan Evaluating — Lektur memandu proses berpikirmu sebelum, saat, dan setelah membaca." Inter 13px weight 400 
#6B7280 line-height 1.65.

Block 3 — Untuk siapa (margin-top 10px):
White card same style.
Label: "Untuk siapa Lektur dibuat?"
Body: "Lektur dikembangkan khusus untuk peserta didik kelas XI SMA sebagai pendamping belajar membaca pemahaman teks argumentatif, selaras dengan Capaian Pembelajaran Fase F Kurikulum Merdeka yang menuntut kemampuan evaluatif berbasis logika berpikir."

Block 4 — Panduan penggunaan (margin-top 10px):
White card, border 1px 
#E5E7EB, radius 12px, padding 16px.
Label: "Cara menggunakan Lektur" Inter 13px weight 600 
#181A20, margin-bottom 12px.
Four steps as horizontal rows, each row separated by 0.5px 
#E5E7EB divider, padding 10px 0:

Step 1: circle "1" 24px 
#E0E7FF background 
#3730A3 Inter 11px weight 600 + text block: title "Masuk ke aplikasi" Inter 13px weight 500 
#181A20 + description "Masukkan nama, kelas, dan kode akses dari gurumu." Inter 12px weight 400 
#6B7280.

Step 2: circle "2" same colors + title "Pilih unit" + description "Mulai dari Unit 1 dan selesaikan secara berurutan. Setiap unit memiliki teks dengan tingkat kompleksitas yang meningkat."

Step 3: circle "3" 24px 
#DCFCE7 background 
#166534 + title "Ikuti tiga tahap PME" + description "Setiap unit terdiri dari: Atur Kompas (Planning), Jaga Langkah (Monitoring), dan Uji Puncak (Evaluating)."

Step 4: circle "4" 24px 
#FEF3C7 background 
#92400E + title "Selesaikan refleksi" + description "Setiap tahap diakhiri dengan refleksi singkat untuk mengukur perkembangan strategi membacamu."

Block 5 — Penjelasan tiga tahap PME (margin-top 10px):
Section label above: "Tiga tahap strategi membaca" Inter 13px weight 600 
#181A20, margin-bottom 10px. No outer card.
Three sub-cards stacked, each a separate card:

Sub-card 1 — Planning:
Background 
#E0E7FF, radius 10px, padding 14px, margin-bottom 8px.
Tag row: "Planning" pill (Inter 10px weight 600 uppercase 
#3730A3, background white 40% opacity, padding 2px 8px, radius 20px) + "· Atur Kompas" Inter 11px weight 600 
#3730A3 inline, gap 6px.
Title: "Petakan Rute" Inter 14px weight 600 
#3730A3, margin-top 8px.
Body: "Sebelum membaca teks utuh, amati judul dan paragraf pembuka. Prediksi klaim penulis dan kemungkinan arah argumennya. Ini membangun peta baca yang membantumu tidak tersesat di tengah teks panjang." Inter 12px weight 400 
#3730A3 opacity 80%, line-height 1.65.

Sub-card 2 — Monitoring:
Background 
#DCFCE7, radius 10px, padding 14px, margin-bottom 8px.
Tag: "Monitoring · Jaga Langkah" same structure, colors 
#166534.
Title: "Telusuri Jalur" Inter 14px weight 600 
#166534.
Body: "Teks disajikan per blok. Di setiap jeda, kamu akan diminta mengecek pemahamanmu: apakah isi blok ini sesuai prediksi awalmu? Monitoring mencegahmu kehilangan arah di tengah bacaan." Inter 12px weight 400 
#166534 opacity 80%.

Sub-card 3 — Evaluating:
Background 
#FEF3C7, radius 10px, padding 14px.
Tag: "Evaluating · Uji Puncak" colors 
#92400E.
Title: "Tinjau Puncak" Inter 14px weight 600 
#92400E.
Body: "Setelah selesai membaca, nilai kekuatan argumen penulis. Apakah klaim didukung bukti yang kuat? Apakah penalarannya logis? Tahap ini melatih kemampuan berpikir kritis yang dituntut Kurikulum Merdeka Fase F." Inter 12px weight 400 
#92400E opacity 80%.

Block 6 — Kredit akademis (margin-top 10px):
No card. Plain centered text: "Dikembangkan sebagai bahan ajar digital dalam penelitian skripsi Program Studi Pendidikan Bahasa dan Sastra Indonesia, Universitas Pendidikan Indonesia, 2026." Inter 11px weight 400 
#9CA3AF centered line-height 1.6. Margin-bottom 8px.

Add footer at the very bottom of this screen using the exact same footer specifications from Change 1 above.