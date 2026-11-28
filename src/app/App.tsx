import { useState } from "react";
import {
  CheckCircle2,
  Check,
  Eye,
  Scale,
  ChevronLeft,
  ClipboardList,
  AlertTriangle,
  Info,
  X,
  BarChart2,
  Clock,
  Trophy,
  Layers,
  Share2,
  BookOpen,
  Lock,
  Star,
  Menu,
  ArrowRight,
  Send,
} from "lucide-react";

// ─── Design tokens — deep navy palette ────────────────────────────────────────
const C = {
  // Core
  dark:       "#0A1B2E",   // base ink, primary brand, top bar, footer bg
  darkMid:    "#112A46",   // secondary dark, hover states
  midTone:    "#34506D",   // mid tone, inactive states, dividers
  muted:      "#557392",   // secondary text, placeholder, captions

  // Accent
  accent:     "#1B3B5A",   // buttons, active states, progress, links

  // PME stages
  planBg:     "#E1E8F0",
  planText:   "#112A46",
  monBg:      "#C4D2E1",
  monText:    "#0A1B2E",
  evalBg:     "#F2F6FB",
  evalText:   "#34506D",
  evalBorder: "#7A8CA6",

  // Surfaces
  surfPage:   "#F2F6FB",
  surfCard:   "#FFFFFF",
  border:     "#C4D2E1",
  lightSurf:  "#E1E8F0",

  // Text
  textPri:    "#0A1B2E",
  textSec:    "#557392",
  textMut:    "#557392",

  // Feedback
  correctText: "#34506D",
  correctBg:   "#E1E8F0",
  wrongText:   "#557392",
  wrongBg:     "#F2F6FB",
  wrongBorder: "#C4D2E1",

  // Footer
  footerBg:   "#0A1B2E",
};

type Screen =
  | "login" | "home" | "planning" | "modal"
  | "monitoring" | "evalMC" | "essay"
  | "reflection" | "completion" | "tentang";

// ─── Logo mark ────────────────────────────────────────────────────────────────

function LogoMark({ size = 32, bg }: { size?: number; bg?: string }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: bg ?? C.darkMid, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <BookOpen size={size * 0.46} color="white" strokeWidth={1.8} />
    </div>
  );
}

// ─── Nav drawer ───────────────────────────────────────────────────────────────

function NavDrawer({ open, onClose, goTo }: { open: boolean; onClose: () => void; goTo: (s: Screen) => void }) {
  const links: { label: string; screen: Screen }[] = [
    { label: "Beranda", screen: "home" },
    { label: "Pilih Unit", screen: "home" },
    { label: "Panduan PME", screen: "home" },
    { label: "Tentang Lektur", screen: "tentang" },
  ];

  if (!open) return null;

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 300 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.38)" }} onClick={onClose} />
      <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 220, background: C.surfCard, display: "flex", flexDirection: "column", boxShadow: "-4px 0 20px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "14px 16px", borderBottom: `0.5px solid ${C.border}` }}>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.midTone, padding: 0 }}>
            <X size={20} />
          </button>
        </div>
        {links.map((link, i) => (
          <div key={link.label}>
            {i > 0 && <div style={{ height: 0.5, background: C.border }} />}
            <button
              onClick={() => { goTo(link.screen); onClose(); }}
              style={{ width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", padding: "14px 20px", fontSize: 14, fontWeight: 500, color: C.textPri, fontFamily: "inherit" }}
            >
              {link.label}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Top bar — standard ───────────────────────────────────────────────────────

function TopBar({ unit, onHome, onMenu }: { unit?: string; onHome?: () => void; onMenu: () => void }) {
  return (
    <div style={{ background: C.dark, padding: "11px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
      <button onClick={onHome} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <LogoMark size={26} bg={C.darkMid} />
        <span className="font-[Viga]" style={{ color: "white", fontWeight: 700, fontSize: 14, letterSpacing: "0.08em" }}>LEKTUR</span>
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {unit && (
          <span style={{ background: "rgba(255,255,255,0.12)", color: "white", fontSize: 12, fontWeight: 500, padding: "3px 11px", borderRadius: 20 }}>
            {unit}
          </span>
        )}
        <button onClick={onMenu} style={{ background: "none", border: "none", cursor: "pointer", padding: 2, color: "white", display: "flex" }}>
          <Menu size={20} color="white" />
        </button>
      </div>
    </div>
  );
}

// ─── Top bar — Tentang Lektur ─────────────────────────────────────────────────

function TentangTopBar({ onBack, onMenu }: { onBack: () => void; onMenu: () => void }) {
  return (
    <div style={{ background: C.footerBg, padding: "11px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, color: "white", display: "flex", alignItems: "center" }}>
        <ChevronLeft size={20} color="white" />
      </button>
      <span style={{ fontSize: 14, fontWeight: 600, color: "white" }}>Tentang Lektur</span>
      <button onClick={onMenu} style={{ background: "none", border: "none", cursor: "pointer", padding: 2, color: "white", display: "flex" }}>
        <Menu size={20} color="white" />
      </button>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ goTo }: { goTo: (s: Screen) => void }) {
  const navLinks: { label: string; screen: Screen }[] = [
    { label: "Beranda", screen: "home" },
    { label: "Pilih Unit", screen: "home" },
    { label: "Panduan PME", screen: "home" },
    { label: "Tentang Lektur", screen: "tentang" },
  ];

  return (
    <div style={{ background: C.footerBg, padding: "24px 16px", textAlign: "center" }}>
      {/* Row 1 — Brand */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <LogoMark size={18} bg={C.darkMid} />
          <span className="font-[Viga]" style={{ fontSize: 13, fontWeight: 700, color: "white", letterSpacing: "0.08em" }}>LEKTUR</span>
        </div>
        <div style={{ fontSize: 11, fontWeight: 400, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>
          Navigasi Bacaan. Navigasi Pikiran.
        </div>
      </div>

      {/* Row 2 — PME badge strip */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: 14 }}>
        <span style={{ background: C.planBg, color: C.planText, fontSize: 10, fontWeight: 600, padding: "3px 9px", borderRadius: 20 }}>Planning</span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", margin: "0 6px" }}>·</span>
        <span style={{ background: C.monBg, color: C.monText, fontSize: 10, fontWeight: 600, padding: "3px 9px", borderRadius: 20 }}>Monitoring</span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", margin: "0 6px" }}>·</span>
        <span style={{ background: C.evalBg, color: C.evalText, fontSize: 10, fontWeight: 600, padding: "3px 9px", borderRadius: 20, border: `1px solid ${C.evalBorder}` }}>Evaluating</span>
      </div>

      {/* Row 3 — Nav links */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: 14, flexWrap: "wrap" }}>
        {navLinks.map((link, i) => (
          <span key={link.label} style={{ display: "inline-flex", alignItems: "center" }}>
            {i > 0 && <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", margin: "0 5px" }}>·</span>}
            <button onClick={() => goTo(link.screen)} style={{ fontSize: 11, fontWeight: 400, color: "rgba(255,255,255,0.65)", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
              {link.label}
            </button>
          </span>
        ))}
      </div>

      {/* Row 4 — Academic credit */}
      <div style={{ fontSize: 11, fontWeight: 400, color: "rgba(255,255,255,0.45)", marginTop: 10, lineHeight: 1.5 }}>
        Lektur — Bahan Ajar Digital Membaca Pemahaman Kelas XI SMA.
      </div>

      {/* Row 5 — Copyright */}
      <div style={{ fontSize: 10, fontWeight: 400, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>
        © 2026 Lektur. All rights reserved.
      </div>
    </div>
  );
}

// ─── PME Indicator ────────────────────────────────────────────────────────────

function PMEIndicator({ active }: { active: "P" | "M" | "E" }) {
  const steps = [{ key: "P", label: "Planning" }, { key: "M", label: "Monitoring" }, { key: "E", label: "Evaluating" }];
  const order = ["P", "M", "E"];
  const activeIdx = order.indexOf(active);

  return (
    <div style={{ padding: "12px 16px 0" }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        {steps.map((step, i) => {
          const idx = order.indexOf(step.key);
          const isCompleted = idx < activeIdx;
          const isActive = step.key === active;
          return (
            <div key={step.key} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : 0 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, flexShrink: 0, background: isCompleted ? C.midTone : isActive ? C.accent : C.border, color: "white" }}>
                  {isCompleted ? <Check size={12} strokeWidth={2.5} /> : step.key}
                </div>
                <span style={{ fontSize: 11, fontWeight: 400, color: isActive ? C.accent : C.textMut, marginTop: 4, whiteSpace: "nowrap" }}>
                  {step.label}
                </span>
              </div>
              {i < 2 && (
                <div style={{ flex: 1, height: 2, background: isCompleted ? C.midTone : C.border, margin: "0 4px", marginBottom: 18 }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────

function ProgressBar({ percent, label }: { percent: number; label: string }) {
  return (
    <div style={{ padding: "10px 16px 4px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 11, fontWeight: 400, color: C.textMut }}>{label}</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: C.accent }}>{percent}%</span>
      </div>
      <div style={{ height: 5, background: C.border, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ width: `${percent}%`, height: "100%", background: C.accent, borderRadius: 10, transition: "width 0.4s ease" }} />
      </div>
    </div>
  );
}

// ─── Tag pill ─────────────────────────────────────────────────────────────────

function TagPill({ icon, label, variant }: { icon: React.ReactNode; label: string; variant: "plan" | "mon" | "eval" }) {
  const map = {
    plan: { bg: C.planBg, text: C.planText, border: "none" },
    mon:  { bg: C.monBg,  text: C.monText,  border: "none" },
    eval: { bg: C.evalBg, text: C.evalText,  border: `1px solid ${C.evalBorder}` },
  };
  const { bg, text, border } = map[variant];
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: bg, color: text, borderRadius: 20, padding: "4px 10px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", border }}>
      {icon}{label}
    </div>
  );
}

// ─── Buttons ──────────────────────────────────────────────────────────────────

function PrimaryBtn({ children, onClick, fullWidth, color }: { children: React.ReactNode; onClick?: () => void; fullWidth?: boolean; color?: string }) {
  return (
    <button onClick={onClick} style={{ background: color ?? C.accent, color: "white", border: "none", borderRadius: 10, padding: "11px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", width: fullWidth ? "100%" : "auto", textAlign: "center", fontFamily: "inherit" }}>
      {children}
    </button>
  );
}

function GhostBtn({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} style={{ background: "none", color: C.textSec, border: `1px solid ${C.border}`, borderRadius: 10, padding: "11px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
      {children}
    </button>
  );
}

// ─── Confirmation modal ───────────────────────────────────────────────────────

function ConfirmModal({
  icon,
  title,
  subtitle,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 200, display: "flex", alignItems: "flex-end" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} onClick={onCancel} />
      <div style={{ position: "relative", width: "100%", background: C.surfCard, borderRadius: "16px 16px 0 0", padding: "24px 20px 32px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: C.lightSurf, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {icon}
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color: C.textPri, textAlign: "center", marginTop: 12, lineHeight: 1.35 }}>{title}</div>
        <div style={{ fontSize: 12, fontWeight: 400, color: C.textSec, textAlign: "center", marginTop: 6, lineHeight: 1.5 }}>{subtitle}</div>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8, marginTop: 20 }}>
          <button onClick={onConfirm} style={{ background: C.dark, color: "white", border: "none", borderRadius: 10, padding: "12px 18px", fontSize: 13, fontWeight: 500, cursor: "pointer", width: "100%", fontFamily: "inherit" }}>
            {confirmLabel}
          </button>
          <button onClick={onCancel} style={{ background: "none", border: "none", color: C.textSec, fontSize: 13, fontWeight: 400, cursor: "pointer", padding: "10px", fontFamily: "inherit" }}>
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Screen 1 — Login ─────────────────────────────────────────────────────────

function Screen1Login({ onNext }: { onNext: () => void }) {
  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 24px", background: C.surfPage }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, marginBottom: 32 }}>
        <LogoMark size={54} bg={C.dark} />
        <span className="font-[Viga]" style={{ fontSize: 18, fontWeight: 600, color: C.textPri, letterSpacing: "0.08em" }}>LEKTUR</span>
        <span style={{ fontSize: 13, fontWeight: 400, color: C.textSec, textAlign: "center", lineHeight: 1.65, fontStyle: "italic" }}>
          Navigasi Bacaan, Navigasi Pikiran.
        </span>
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
        {["Nama lengkap", "Kelas", "Kode akses"].map((ph) => (
          <input key={ph} placeholder={ph} style={{ background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 14px", fontSize: 13, fontWeight: 400, color: C.textPri, outline: "none", fontFamily: "inherit" }} />
        ))}
      </div>

      <PrimaryBtn onClick={onNext} fullWidth>Masuk</PrimaryBtn>

      <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0", width: "100%" }}>
        <div style={{ flex: 1, height: 1, background: C.border }} />
        <span style={{ fontSize: 11, fontWeight: 400, color: C.textMut }}>atau</span>
        <div style={{ flex: 1, height: 1, background: C.border }} />
      </div>

      <button style={{ width: "100%", background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: "11px 18px", fontSize: 13, fontWeight: 500, color: C.textPri, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "inherit" }}>
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        Lanjut dengan Google
      </button>
    </div>
  );
}

// ─── Screen 2 — Home ─────────────────────────────────────────────────────────

function Screen2Home({ onNext, onUnit, goTo }: { onNext: () => void; onUnit: (n: number) => void; goTo: (s: Screen) => void }) {
  const steps = [
    { num: "1", numBg: C.planBg, numColor: C.planText, title: "Petakan Rute", desc: "Amati judul dan prediksi alur argumen penulis.", pillLabel: "Planning" },
    { num: "2", numBg: C.monBg,  numColor: C.monText,  title: "Telusuri Jalur", desc: "Cek pemahamanmu di setiap jeda blok teks.",    pillLabel: "Monitoring" },
    { num: "3", numBg: C.evalBg, numColor: C.evalText, title: "Tinjau Puncak", desc: "Nilai kekuatan argumen setelah selesai membaca.", pillLabel: "Evaluating", pillBorder: `1px solid ${C.evalBorder}` },
  ];

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
      {/* Hero */}
      <div style={{ background: `linear-gradient(145deg, ${C.dark} 0%, ${C.darkMid} 100%)`, padding: "20px 16px 22px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.12)", borderRadius: 20, padding: "4px 10px", marginBottom: 12 }}>
          <Star size={10} fill="white" color="white" />
          <span style={{ color: "white", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Kelas XI · Teks Argumentatif</span>
        </div>

        <p style={{ color: "white", fontSize: 18, fontWeight: 600, lineHeight: 1.4, margin: "0 0 16px", textAlign: "center" }}>
          Panduan Membaca Interaktif Berbasis Strategi Metakognitif: Planning, Monitoring, dan Evaluating.
        </p>

        <div style={{ display: "flex", flexDirection: "row", flexWrap: "nowrap", alignItems: "center", gap: 6, width: "100%", overflowX: "auto", marginBottom: 16 }}>
          {(
            [
              ["1 Unit Selesai",    <CheckCircle2 key="c" size={11} />],
              ["67% Selesai",       <BarChart2    key="b" size={11} />],
              ["12 Menit Hari Ini", <Clock        key="k" size={11} />],
            ] as [string, React.ReactNode][]
          ).map(([label, ico]) => (
            <span key={label} style={{
              display: "inline-flex", flexDirection: "row", flexWrap: "nowrap",
              alignItems: "center", gap: 5,
              background: "rgba(255,255,255,0.12)", borderRadius: 20,
              paddingTop: 5, paddingBottom: 5, paddingLeft: 10, paddingRight: 10,
              color: "white", fontSize: 10, fontWeight: 500, lineHeight: 1,
              whiteSpace: "nowrap", flexShrink: 0,
            }}>
              {ico}{label}
            </span>
          ))}
        </div>

        <button onClick={onNext} style={{ background: C.accent, color: "white", border: "none", borderRadius: 10, padding: "10px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
          Lanjut Belajar <ArrowRight size={14} />
        </button>
      </div>

      {/* How-to — vertical rows */}
      <div style={{ padding: "16px 16px 8px", background: C.surfPage }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: C.textMut, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 14 }}>
          Cara Menggunakan Lektur
        </div>
        <div>
          {steps.map((s, i) => (
            <div key={s.num}>
              {i > 0 && <div style={{ height: 0.5, background: C.border }} />}
              <div style={{ display: "flex", alignItems: "center", padding: "12px 0" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: s.numBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: s.numColor, flexShrink: 0, border: s.pillBorder ?? "none" }}>
                  {s.num}
                </div>
                <div style={{ flex: 1, padding: "0 12px" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.textPri }}>{s.title}</div>
                  <div style={{ fontSize: 12, fontWeight: 400, color: C.textSec, lineHeight: 1.5, marginTop: 2 }}>{s.desc}</div>
                </div>
                <span style={{ background: s.numBg, color: s.numColor, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", padding: "3px 8px", borderRadius: 20, flexShrink: 0, border: s.pillBorder ?? "none" }}>
                  {s.pillLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Units */}
      <div style={{ padding: "4px 16px 16px", display: "flex", flexDirection: "column", gap: 10, background: C.surfPage, flex: 1 }}>
        <div style={{ height: 0.5, background: C.border, marginBottom: 8 }} />
        <div style={{ fontSize: 11, fontWeight: 600, color: C.textMut, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 2 }}>Pilih Unit</div>

        {/* Unit 1 — done */}
        <div onClick={() => onUnit(1)} style={{ background: C.surfCard, borderRadius: 12, padding: "14px", boxShadow: "0 1px 3px rgba(10,27,46,0.08)", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", border: `1px solid ${C.border}` }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: C.monBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <CheckCircle2 size={20} color={C.monText} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri }}>Unit 1 — Teks Pendek</div>
            <div style={{ fontSize: 11, fontWeight: 400, color: C.textMut, marginTop: 2 }}>±150 kata · jalur landai</div>
          </div>
          <span style={{ background: C.monBg, color: C.monText, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", padding: "3px 9px", borderRadius: 20 }}>Selesai</span>
        </div>

        {/* Unit 2 — active */}
        <div onClick={() => onUnit(2)} style={{ background: C.surfCard, borderRadius: 12, padding: "14px", boxShadow: "0 1px 3px rgba(10,27,46,0.08)", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", border: `1.5px solid ${C.accent}` }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: C.planBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <BookOpen size={18} color={C.planText} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri }}>Unit 2 — Teks Sedang</div>
            <div style={{ fontSize: 11, fontWeight: 400, color: C.textMut, marginTop: 2 }}>±250 kata · jalur berakar</div>
          </div>
          <span style={{ background: C.planBg, color: C.planText, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", padding: "3px 9px", borderRadius: 20 }}>Lanjut</span>
        </div>

        {/* Unit 3 — locked */}
        <div style={{ background: C.surfCard, borderRadius: 12, padding: "14px", boxShadow: "0 1px 3px rgba(10,27,46,0.08)", display: "flex", alignItems: "center", gap: 12, border: `1px solid ${C.border}`, opacity: 0.48 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: C.lightSurf, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Lock size={18} color={C.muted} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri }}>Unit 3 — Teks Panjang</div>
            <div style={{ fontSize: 11, fontWeight: 400, color: C.textMut, marginTop: 2 }}>±400 kata · jalur terjal</div>
          </div>
          <span style={{ background: C.lightSurf, color: C.muted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", padding: "3px 9px", borderRadius: 20 }}>Terkunci</span>
        </div>
      </div>

      <Footer goTo={goTo} />
    </div>
  );
}

// ─── Screen 3 — Planning ──────────────────────────────────────────────────────

function Screen3Planning({ goTo }: { goTo: (s: Screen) => void }) {
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [confirming, setConfirming] = useState(false);

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: C.surfCard }}>
      <PMEIndicator active="P" />
      <ProgressBar percent={15} label="Tahap planning" />

      <div style={{ flex: 1, overflow: "auto", padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        <TagPill icon={<ClipboardList size={12} />} label="Sebelum membaca" variant="plan" />

        <div style={{ background: C.surfPage, borderRadius: 10, padding: "12px 14px", fontSize: 13, fontWeight: 400, color: C.textSec, lineHeight: 1.65 }}>
          Sebelum membaca teks utuh, lihat judul dan paragraf pembuka berikut. Prediksi arah argumen penulisnya dulu.
        </div>

        <div style={{ borderLeft: `3px solid ${C.accent}`, background: C.surfPage, borderRadius: "0 8px 8px 0", padding: "12px 14px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.textMut, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>
            Judul + paragraf pembuka
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri, marginBottom: 8, lineHeight: 1.35 }}>
            Larangan plastik sekali pakai: solusi atau hambatan?
          </div>
          <p style={{ fontSize: 13, fontWeight: 400, color: C.textSec, lineHeight: 1.65, margin: 0 }}>
            Pemerintah baru-baru ini mengeluarkan kebijakan larangan penggunaan plastik sekali pakai di berbagai kota besar. Kebijakan ini menuai pro dan kontra dari masyarakat luas, mulai dari pelaku usaha kecil hingga pegiat lingkungan hidup.
          </p>
        </div>

        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri, marginBottom: 8 }}>Tulis prediksimu:</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <textarea value={val1} onChange={(e) => setVal1(e.target.value)} placeholder="Menurutku, penulis akan berargumen bahwa..." style={{ minHeight: 52, background: C.surfCard, border: `1.5px solid ${C.accent}`, borderRadius: 9, padding: "10px 12px", fontSize: 13, fontWeight: 400, color: C.textPri, outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65 }} />
            <textarea value={val2} onChange={(e) => setVal2(e.target.value)} placeholder="Argumen yang mungkin muncul:" style={{ minHeight: 52, background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 9, padding: "10px 12px", fontSize: 13, fontWeight: 400, color: C.textPri, outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65 }} />
          </div>
        </div>

        <PrimaryBtn onClick={() => setConfirming(true)} fullWidth>Simpan Prediksi</PrimaryBtn>

        <div style={{ marginLeft: -16, marginRight: -16, marginTop: 4 }}>
          <Footer goTo={goTo} />
        </div>
      </div>
      {confirming && (
        <ConfirmModal
          icon={<Check size={20} color={C.accent} strokeWidth={2.5} />}
          title="Sudah yakin dengan prediksimu?"
          subtitle="Kamu masih bisa kembali dan mengubahnya sebelum ini."
          confirmLabel="Ya, Lanjutkan"
          onConfirm={() => { setConfirming(false); goTo("modal"); }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

// ─── Screen 4 — Monitoring ────────────────────────────────────────────────────

function Screen4Monitoring({ goTo }: { goTo: (s: Screen) => void }) {
  const [checked, setChecked] = useState([true, false, false]);
  const [note, setNote] = useState("");
  const [confirming, setConfirming] = useState(false);

  const checkItems = ["Aku paham argumen di blok ini", "Blok ini masih mendukung prediksi awalku", "Ada bagian yang belum aku mengerti"];

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: C.surfCard }}>
      <PMEIndicator active="M" />
      <ProgressBar percent={55} label="Membaca blok 2" />

      <div style={{ flex: 1, overflow: "auto", padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <TagPill icon={<Eye size={12} />} label="Saat membaca" variant="mon" />
          <span style={{ background: C.monBg, color: C.monText, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", padding: "3px 10px", borderRadius: 20 }}>Blok 2 dari 3</span>
        </div>

        <div style={{ borderLeft: `3px solid ${C.midTone}`, background: C.surfPage, borderRadius: "0 8px 8px 0", padding: "12px 14px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.textMut, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>Blok 2 — argumen utama</div>
          <p style={{ fontSize: 13, fontWeight: 400, color: C.textSec, lineHeight: 1.65, margin: 0 }}>
            Para pendukung kebijakan ini berargumen bahwa larangan plastik dapat mengurangi sampah laut hingga 40% dalam lima tahun. Data dari Kementerian Lingkungan Hidup menunjukkan bahwa plastik sekali pakai menyumbang 60% dari total sampah sungai nasional. Tanpa intervensi tegas, kerusakan ekosistem akan terus berlanjut.
          </p>
        </div>

        <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri }}>Cek pemahamanmu sebelum lanjut:</div>

        <div style={{ background: C.surfPage, borderRadius: 12, padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
          {checkItems.map((item, i) => (
            <button key={i} onClick={() => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left", fontFamily: "inherit" }}>
              <div style={{ width: 18, height: 18, borderRadius: 5, border: checked[i] ? "none" : `1.5px solid ${C.border}`, background: checked[i] ? C.accent : C.surfCard, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" }}>
                {checked[i] && <Check size={11} color="white" strokeWidth={3} />}
              </div>
              <span style={{ fontSize: 13, fontWeight: 400, color: C.textPri, lineHeight: 1.5 }}>{item}</span>
            </button>
          ))}
        </div>

        <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Bagian yang belum jelas:" style={{ minHeight: 40, background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 9, padding: "10px 12px", fontSize: 13, fontWeight: 400, color: C.textPri, outline: "none", resize: "vertical", fontFamily: "inherit" }} />

        <PrimaryBtn onClick={() => setConfirming(true)} fullWidth>Tandai Blok Selesai</PrimaryBtn>

        <div style={{ marginLeft: -16, marginRight: -16, marginTop: 4 }}>
          <Footer goTo={goTo} />
        </div>
      </div>
      {confirming && (
        <ConfirmModal
          icon={<Check size={20} color={C.accent} strokeWidth={2.5} />}
          title="Lanjut ke blok berikutnya?"
          subtitle="Kamu masih bisa kembali dan mengubahnya sebelum ini."
          confirmLabel="Ya, Lanjutkan"
          onConfirm={() => { setConfirming(false); goTo("evalMC"); }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

// ─── Screen 5 — Evaluating MC ─────────────────────────────────────────────────

function Screen5EvalMC({ goTo }: { goTo: (s: Screen) => void }) {
  const [confirming, setConfirming] = useState(false);
  const options = [
    { key: "A", text: "Larangan plastik hanya membebani pedagang kecil tanpa solusi alternatif yang jelas." },
    { key: "B", text: "Larangan plastik didukung data konkret dan sejalan dengan komitmen lingkungan nasional." },
    { key: "C", text: "Masyarakat belum siap menghadapi perubahan kebiasaan konsumsi plastik." },
    { key: "D", text: "Pemerintah perlu menyediakan insentif bagi pelaku usaha yang terdampak kebijakan ini." },
    { key: "E", text: "Kebijakan ini hanya efektif di kota besar dan tidak bisa diterapkan di daerah terpencil." },
  ];
  const correct = "B";
  const wrong = "A";

  const optStyle = (k: string) => {
    if (k === wrong) return { border: `1px solid ${C.wrongBorder}`, background: C.wrongBg };
    if (k === correct) return { border: `1px solid ${C.midTone}`, background: C.correctBg };
    return { border: `1px solid ${C.border}`, background: C.surfCard };
  };
  const circStyle = (k: string) => {
    if (k === wrong) return { background: C.lightSurf, color: C.wrongText };
    if (k === correct) return { background: C.midTone, color: "white" };
    return { background: C.lightSurf, color: C.muted };
  };

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: C.surfCard }}>
      <PMEIndicator active="E" />
      <ProgressBar percent={90} label="Hampir selesai!" />

      <div style={{ flex: 1, overflow: "auto", padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        <TagPill icon={<Scale size={12} />} label="Setelah membaca" variant="eval" />
        <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri, lineHeight: 1.4 }}>Manakah argumen yang paling kuat dalam teks ini?</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {options.map((opt) => (
            <button key={opt.key} style={{ display: "flex", alignItems: "flex-start", gap: 10, borderRadius: 10, padding: "12px", cursor: "pointer", textAlign: "left", fontFamily: "inherit", ...optStyle(opt.key) }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, flexShrink: 0, ...circStyle(opt.key) }}>{opt.key}</div>
              <span style={{ fontSize: 13, fontWeight: 400, color: C.textPri, lineHeight: 1.65 }}>{opt.text}</span>
            </button>
          ))}
        </div>

        <div style={{ background: C.wrongBg, border: `0.5px solid ${C.wrongBorder}`, borderRadius: 10, padding: "10px 12px", fontSize: 13, fontWeight: 400, color: C.wrongText, lineHeight: 1.65, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <AlertTriangle size={13} style={{ marginTop: 2, flexShrink: 0 }} />
          <span>Opsi A adalah kontra-argumen, bukan argumen terkuat. Ia menyoroti kelemahan kebijakan, bukan kekuatan argumen pendukungnya.</span>
        </div>
        <div style={{ background: C.correctBg, border: `0.5px solid ${C.midTone}`, borderRadius: 10, padding: "10px 12px", fontSize: 13, fontWeight: 400, color: C.correctText, lineHeight: 1.65, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <Check size={13} style={{ marginTop: 2, flexShrink: 0 }} />
          <span>Opsi B paling kuat karena didukung data konkret dari Kementerian Lingkungan Hidup dan relevan dengan topik utama teks.</span>
        </div>

        <PrimaryBtn onClick={() => setConfirming(true)} fullWidth>Kunci Jawaban</PrimaryBtn>

        <div style={{ marginLeft: -16, marginRight: -16, marginTop: 4 }}>
          <Footer goTo={goTo} />
        </div>
      </div>
      {confirming && (
        <ConfirmModal
          icon={<Check size={20} color={C.accent} strokeWidth={2.5} />}
          title="Yakin dengan jawaban pilihanmu?"
          subtitle="Jawaban yang sudah dikunci tidak bisa diubah."
          confirmLabel="Ya, Lanjutkan"
          onConfirm={() => { setConfirming(false); goTo("essay"); }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

// ─── Screen 6 — Essay ─────────────────────────────────────────────────────────

function Screen6Essay({ goTo }: { goTo: (s: Screen) => void }) {
  const [essay, setEssay] = useState("");
  const [confirming, setConfirming] = useState(false);

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: C.surfCard }}>
      <PMEIndicator active="E" />
      <ProgressBar percent={92} label="Soal esai" />

      <div style={{ flex: 1, overflow: "auto", padding: "12px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        <TagPill icon={<Scale size={12} />} label="Soal esai" variant="eval" />
        <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri, lineHeight: 1.4 }}>
          Evaluasi efektivitas kebijakan larangan plastik berdasarkan argumen-argumen yang kamu baca dalam teks.
        </div>

        <div style={{ background: C.planBg, border: `1px solid ${C.border}`, borderRadius: 9, padding: "10px 12px", display: "flex", gap: 8, alignItems: "flex-start" }}>
          <Info size={13} color={C.darkMid} style={{ marginTop: 2, flexShrink: 0 }} />
          <span style={{ fontSize: 13, fontWeight: 400, color: C.planText, lineHeight: 1.65 }}>Perhatikan kata kerja dalam soal. "Evaluasi" artinya kamu harus menyatakan pendapatmu dan memberikan bukti dari teks.</span>
        </div>

        <textarea value={essay} onChange={(e) => setEssay(e.target.value)} placeholder="Tulis jawabanmu di sini..." style={{ minHeight: 120, background: C.surfPage, border: `1px solid ${C.border}`, borderRadius: 9, padding: "12px 14px", fontSize: 13, fontWeight: 400, color: C.textPri, outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65 }} />

        <PrimaryBtn onClick={() => setConfirming(true)} fullWidth>Kumpulkan Jawaban</PrimaryBtn>

        <div style={{ marginLeft: -16, marginRight: -16, marginTop: 4 }}>
          <Footer goTo={goTo} />
        </div>
      </div>
      {confirming && (
        <ConfirmModal
          icon={<Send size={18} color={C.accent} />}
          title="Siap mengumpulkan jawabanmu?"
          subtitle="Jawaban yang sudah dikunci tidak bisa diubah."
          confirmLabel="Ya, Lanjutkan"
          onConfirm={() => { setConfirming(false); goTo("reflection"); }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

// ─── Screen 7 — Reflection ────────────────────────────────────────────────────

function Screen7Reflection({ onNext, onHome, goTo }: { onNext: () => void; onHome: () => void; goTo: (s: Screen) => void }) {
  const [reflection, setReflection] = useState("");
  const [selfChecked, setSelfChecked] = useState([false, false, false]);
  const [confirming, setConfirming] = useState(false);

  const selfItems = ["Saya bisa memprediksi isi teks sebelum membaca", "Saya bisa memantau pemahaman saat membaca", "Saya bisa menilai kekuatan argumen dalam teks"];

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: C.surfCard }}>
      <ProgressBar percent={100} label="Selesai!" />

      <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px 16px", display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.planBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Trophy size={28} color={C.planText} strokeWidth={1.8} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: C.textPri }}>Unit 2 selesai!</div>
            <div style={{ fontSize: 13, fontWeight: 400, color: C.textSec, marginTop: 6, lineHeight: 1.65 }}>Kamu sudah melewati ketiga tahap PME untuk teks ini.</div>
          </div>

          <div style={{ width: "100%", background: C.surfPage, borderRadius: 12, padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.textPri }}>Refleksi cepat</div>
            <div style={{ fontSize: 13, fontWeight: 400, color: C.textSec }}>Strategi mana yang paling membantumu hari ini?</div>
            <textarea value={reflection} onChange={(e) => setReflection(e.target.value)} style={{ minHeight: 60, background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 9, padding: "10px 12px", fontSize: 13, fontWeight: 400, color: C.textPri, outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65 }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 2 }}>
              {selfItems.map((item, i) => (
                <button key={i} onClick={() => setSelfChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left", fontFamily: "inherit" }}>
                  <div style={{ width: 18, height: 18, borderRadius: 5, border: selfChecked[i] ? "none" : `1.5px solid ${C.border}`, background: selfChecked[i] ? C.accent : C.surfCard, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {selfChecked[i] && <Check size={11} color="white" strokeWidth={3} />}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 400, color: C.textPri, lineHeight: 1.5 }}>{item}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
            <PrimaryBtn onClick={() => setConfirming(true)} fullWidth>Selesaikan Unit</PrimaryBtn>
            <GhostBtn onClick={onHome}>Kembali ke Beranda</GhostBtn>
          </div>
        </div>

        <Footer goTo={goTo} />
      </div>
      {confirming && (
        <ConfirmModal
          icon={<Check size={20} color={C.accent} strokeWidth={2.5} />}
          title="Tandai unit ini sebagai selesai?"
          subtitle="Jawaban yang sudah dikunci tidak bisa diubah."
          confirmLabel="Ya, Lanjutkan"
          onConfirm={() => { setConfirming(false); onNext(); }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

// ─── Screen 9 — Completion ────────────────────────────────────────────────────

function Screen9Completion({ onHome }: { onHome: () => void }) {
  const [note, setNote] = useState("");
  const [confirming, setConfirming] = useState(false);

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: C.surfCard }}>
      <div style={{ flex: 1, overflow: "auto", padding: "28px 32px 32px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: C.planBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Trophy size={36} color={C.accent} strokeWidth={1.6} />
        </div>

        <div style={{ fontSize: 18, fontWeight: 600, color: C.textPri, textAlign: "center", marginTop: 20 }}>Semua unit selesai.</div>
        <div style={{ fontSize: 13, fontWeight: 400, color: C.textSec, textAlign: "center", lineHeight: 1.65, maxWidth: 280, marginTop: 8 }}>
          Kamu telah melewati ketiga tahap PME untuk tiga teks argumentatif.
        </div>

        <div style={{ width: "100%", height: 1, background: C.border, margin: "24px 0" }} />

        <div style={{ width: "100%", background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.textMut, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Pencapaianmu</div>
          {[
            { icon: <BookOpen size={15} color={C.textSec} />, label: "Unit diselesaikan", value: "3 / 3" },
            { icon: <Layers size={15} color={C.textSec} />, label: "Tahap PME dilalui", value: "9 tahap" },
            { icon: <Clock size={15} color={C.textSec} />, label: "Sesi belajar", value: "3 sesi" },
          ].map((row, i) => (
            <div key={i}>
              {i > 0 && <div style={{ height: 0.5, background: C.border, margin: "10px 0" }} />}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {row.icon}
                <span style={{ fontSize: 13, fontWeight: 400, color: C.textSec, flex: 1 }}>{row.label}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: C.accent }}>{row.value}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ width: "100%", background: C.surfPage, borderRadius: 10, padding: 14, marginTop: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 400, color: C.textMut, marginBottom: 8 }}>Catatan refleksi terakhir</div>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Apa strategi yang paling membantumu setelah menggunakan Lektur?" style={{ width: "100%", minHeight: 72, background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 12px", fontSize: 13, fontWeight: 400, color: C.textPri, outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65, boxSizing: "border-box" }} />
        </div>

        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 4, marginTop: 24 }}>
          <PrimaryBtn onClick={() => setConfirming(true)} fullWidth>Tutup Sesi</PrimaryBtn>
          <button style={{ background: "none", border: "none", color: C.accent, fontSize: 13, fontWeight: 500, cursor: "pointer", padding: "10px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "inherit" }}>
            <Share2 size={14} />Bagikan pencapaianmu
          </button>
        </div>
      </div>
      {confirming && (
        <ConfirmModal
          icon={<Check size={20} color={C.accent} strokeWidth={2.5} />}
          title="Akhiri sesi belajarmu?"
          subtitle="Jawaban yang sudah dikunci tidak bisa diubah."
          confirmLabel="Ya, Selesai"
          onConfirm={() => { setConfirming(false); onHome(); }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

// ─── Screen 8 — Modal ─────────────────────────────────────────────────────────

function Screen8Modal({ onClose, onNext }: { onClose: () => void; onNext: () => void }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(10,27,46,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }}>
      <div style={{ background: C.surfCard, borderRadius: 16, padding: "22px 20px", width: "100%", maxWidth: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <button onClick={onClose} style={{ alignSelf: "flex-end", background: "none", border: "none", cursor: "pointer", color: C.textMut, padding: 0, marginBottom: -8 }}>
          <X size={16} />
        </button>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.planBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Check size={24} color={C.accent} strokeWidth={2.5} />
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: C.textPri, marginBottom: 8 }}>Planning selesai!</div>
          <p style={{ fontSize: 13, fontWeight: 400, color: C.textSec, lineHeight: 1.65, margin: 0 }}>
            Bagus! Prediksimu sudah tersimpan. Sekarang saatnya membaca teks secara keseluruhan dan memantau pemahamanmu.{" "}
            <strong>Jangan lupa centang setiap blok setelah membacanya.</strong>
          </p>
        </div>
        <PrimaryBtn onClick={onNext} fullWidth>Lanjut ke Monitoring →</PrimaryBtn>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, fontWeight: 400, color: C.textMut }}>Progress keseluruhan</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: C.accent }}>33%</span>
          </div>
          <div style={{ height: 5, background: C.border, borderRadius: 10, overflow: "hidden" }}>
            <div style={{ width: "33%", height: "100%", background: C.accent, borderRadius: 10 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Screen Tentang Lektur ────────────────────────────────────────────────────

function ScreenTentang({ goTo }: { goTo: (s: Screen) => void }) {
  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", background: C.surfPage }}>
      <div style={{ padding: "16px 16px 24px", display: "flex", flexDirection: "column", gap: 0 }}>

        {/* Block 1 — Hero identity */}
        <div style={{ background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 20px", textAlign: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <LogoMark size={44} bg={C.dark} />
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: C.textPri, marginTop: 12, letterSpacing: "0.06em" }}>LEKTUR</div>
          <div style={{ fontSize: 12, fontWeight: 400, color: C.textSec, lineHeight: 1.6, maxWidth: 260, margin: "6px auto 0" }}>
            Bahan Ajar Digital Membaca Pemahaman Teks Argumentatif Berbasis Strategi Metakognitif PME
          </div>
        </div>

        {/* Block 2 — Apa itu Lektur */}
        <div style={{ background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.textPri, marginBottom: 8 }}>Apa itu Lektur?</div>
          <p style={{ fontSize: 13, fontWeight: 400, color: C.textSec, lineHeight: 1.65, margin: 0 }}>
            Lektur adalah bahan ajar digital interaktif yang dirancang untuk membantu siswa kelas XI SMA memahami teks argumentatif secara lebih mendalam dan terstruktur. Melalui tiga tahap strategi metakognitif, Planning, Monitoring, dan Evaluating, Lektur memandu proses berpikirmu sebelum, saat, dan setelah membaca.
          </p>
        </div>

        {/* Block 3 — Untuk siapa */}
        <div style={{ background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.textPri, marginBottom: 8 }}>Untuk siapa Lektur dibuat?</div>
          <p style={{ fontSize: 13, fontWeight: 400, color: C.textSec, lineHeight: 1.65, margin: 0 }}>
            Lektur dikembangkan khusus untuk peserta didik kelas XI SMA sebagai pendamping belajar membaca pemahaman teks argumentatif, selaras dengan Capaian Pembelajaran Fase F Kurikulum Merdeka yang menuntut kemampuan evaluatif berbasis logika berpikir.
          </p>
        </div>

        {/* Block 4 — Cara menggunakan */}
        <div style={{ background: C.surfCard, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.textPri, marginBottom: 12 }}>Cara menggunakan Lektur</div>
          {[
            { num: "1", bg: C.planBg, col: C.planText, title: "Masuk ke aplikasi", desc: "Masukkan nama, kelas, dan kode akses dari gurumu." },
            { num: "2", bg: C.planBg, col: C.planText, title: "Pilih unit", desc: "Mulai dari Unit 1 dan selesaikan secara berurutan. Setiap unit memiliki teks dengan tingkat kompleksitas yang meningkat." },
            { num: "3", bg: C.monBg,  col: C.monText,  title: "Ikuti tiga tahap PME", desc: "Setiap unit terdiri dari: Planning, Monitoring, dan Evaluating." },
            { num: "4", bg: C.evalBg, col: C.evalText,  title: "Selesaikan refleksi", desc: "Setiap tahap diakhiri dengan refleksi singkat untuk mengukur perkembangan strategi membacamu." },
          ].map((step, i) => (
            <div key={step.num}>
              {i > 0 && <div style={{ height: 0.5, background: C.border }} />}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "10px 0" }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: step.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: step.col, flexShrink: 0 }}>
                  {step.num}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.textPri }}>{step.title}</div>
                  <div style={{ fontSize: 12, fontWeight: 400, color: C.textSec, marginTop: 2, lineHeight: 1.5 }}>{step.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Block 5 — Tiga tahap PME */}
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.textPri, marginBottom: 10 }}>Tiga tahap strategi membaca</div>
          {[
            {
              bg: C.planBg, col: C.planText,
              stageLabel: "Planning",
              title: "Petakan Rute",
              body: "Sebelum membaca teks utuh, amati judul dan paragraf pembuka. Prediksi klaim penulis dan kemungkinan arah argumennya. Ini membangun peta baca yang membantumu tidak tersesat di tengah teks panjang.",
            },
            {
              bg: C.monBg, col: C.monText,
              stageLabel: "Monitoring",
              title: "Telusuri Jalur",
              body: "Teks disajikan per blok. Di setiap jeda, kamu akan diminta mengecek pemahamanmu: apakah isi blok ini sesuai prediksi awalmu? Monitoring mencegahmu kehilangan arah di tengah bacaan.",
            },
            {
              bg: C.evalBg, col: C.evalText, border: `1px solid ${C.evalBorder}`,
              stageLabel: "Evaluating",
              title: "Tinjau Puncak",
              body: "Setelah selesai membaca, nilai kekuatan argumen penulis. Apakah klaim didukung bukti yang kuat? Apakah penalarannya logis? Tahap ini melatih kemampuan berpikir kritis yang dituntut Kurikulum Merdeka Fase F.",
            },
          ].map((card, i) => (
            <div key={card.title} style={{ background: card.bg, borderRadius: 10, padding: 14, marginBottom: i < 2 ? 8 : 0, border: card.border ?? "none" }}>
              <div style={{ display: "inline-flex", alignItems: "center" }}>
                <span style={{ background: "rgba(255,255,255,0.5)", color: card.col, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", padding: "2px 8px", borderRadius: 20 }}>
                  {card.stageLabel}
                </span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: card.col, marginTop: 8 }}>{card.title}</div>
              <p style={{ fontSize: 12, fontWeight: 400, color: card.col, opacity: 0.82, lineHeight: 1.65, margin: "6px 0 0" }}>{card.body}</p>
            </div>
          ))}
        </div>

        {/* Block 6 — Academic credit */}
        <div style={{ fontSize: 11, fontWeight: 400, color: C.textMut, lineHeight: 1.6, textAlign: "center", marginBottom: 8, padding: "0 8px" }}>
          Dikembangkan sebagai bahan ajar digital dalam penelitian skripsi Program Studi Pendidikan Bahasa dan Sastra Indonesia, Universitas Pendidikan Indonesia, 2026.
        </div>
      </div>

      <Footer goTo={goTo} />
    </div>
  );
}

// ─── Screen nav tabs ──────────────────────────────────────────────────────────

const SCREEN_ORDER: Screen[] = ["login", "home", "planning", "modal", "monitoring", "evalMC", "essay", "reflection", "completion", "tentang"];
const SCREEN_LABELS: Record<Screen, string> = {
  login: "Login", home: "Beranda", planning: "Planning", modal: "Modal",
  monitoring: "Monitoring", evalMC: "Evaluasi PG", essay: "Esai",
  reflection: "Selesai", completion: "Completion", tentang: "Tentang",
};

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const go = (s: Screen) => setScreen(s);

  const isStandardTopBar = screen !== "login" && screen !== "home" && screen !== "tentang" && screen !== "completion";
  const isDarkStatusBar = isStandardTopBar || screen === "home" || screen === "tentang" || screen === "completion";

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#C4D2E1", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px" }}>
      {/* Screen selector */}
      <div style={{ position: "fixed", top: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5, zIndex: 100, background: "rgba(255,255,255,0.94)", borderRadius: 20, padding: "6px 10px", boxShadow: "0 2px 14px rgba(10,27,46,0.14)", flexWrap: "wrap", justifyContent: "center", maxWidth: 520 }}>
        {SCREEN_ORDER.map((s) => (
          <button key={s} onClick={() => go(s)} style={{ fontSize: 11, fontWeight: 500, padding: "4px 10px", borderRadius: 14, border: "none", cursor: "pointer", background: screen === s ? C.dark : "transparent", color: screen === s ? "white" : C.muted, fontFamily: "inherit", transition: "all 0.15s" }}>
            {SCREEN_LABELS[s]}
          </button>
        ))}
      </div>

      {/* Phone shell */}
      <div style={{ width: 390, height: 844, background: C.surfCard, borderRadius: 40, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 28px 80px rgba(10,27,46,0.25)", position: "relative", marginTop: 48 }}>

        {/* Status bar */}
        <div style={{ height: 44, background: isDarkStatusBar ? C.dark : C.surfPage, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", flexShrink: 0 }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: isDarkStatusBar ? "white" : C.textPri }}>9:41</span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 4, height: 4 + i * 2, background: isDarkStatusBar ? "rgba(255,255,255,0.65)" : C.muted, borderRadius: 1 }} />
            ))}
            <div style={{ width: 16, height: 8, borderRadius: 2, border: `1.5px solid ${isDarkStatusBar ? "rgba(255,255,255,0.65)" : C.muted}`, marginLeft: 4, display: "flex", alignItems: "center", padding: "0 1px" }}>
              <div style={{ width: "70%", height: 4, borderRadius: 1, background: isDarkStatusBar ? "rgba(255,255,255,0.65)" : C.muted }} />
            </div>
          </div>
        </div>

        {/* Top bars */}
        {screen === "home" && <TopBar onHome={() => {}} onMenu={() => setDrawerOpen(true)} />}
        {screen === "completion" && <TopBar onHome={() => go("home")} onMenu={() => setDrawerOpen(true)} />}
        {isStandardTopBar && <TopBar unit="Unit 2" onHome={() => go("home")} onMenu={() => setDrawerOpen(true)} />}
        {screen === "tentang" && <TentangTopBar onBack={() => go("home")} onMenu={() => setDrawerOpen(true)} />}

        {/* Screen content */}
        <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", position: "relative" }}>
          {screen === "login" && <Screen1Login onNext={() => go("home")} />}
          {screen === "home" && <Screen2Home onNext={() => go("planning")} onUnit={(n) => go(n === 1 ? "reflection" : "planning")} goTo={go} />}
          {screen === "planning" && <Screen3Planning goTo={go} />}
          {screen === "modal" && (
            <>
              <Screen3Planning goTo={go} />
              <Screen8Modal onClose={() => go("planning")} onNext={() => go("monitoring")} />
            </>
          )}
          {screen === "monitoring" && <Screen4Monitoring goTo={go} />}
          {screen === "evalMC" && <Screen5EvalMC goTo={go} />}
          {screen === "essay" && <Screen6Essay goTo={go} />}
          {screen === "reflection" && <Screen7Reflection onNext={() => go("completion")} onHome={() => go("home")} goTo={go} />}
          {screen === "completion" && <Screen9Completion onHome={() => go("home")} />}
          {screen === "tentang" && <ScreenTentang goTo={go} />}

          {/* Nav drawer */}
          <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} goTo={(s) => { go(s); setDrawerOpen(false); }} />
        </div>

        {/* Home pill */}
        <div style={{ height: 34, background: screen === "login" ? C.surfPage : C.surfCard, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <div style={{ width: 120, height: 5, borderRadius: 3, background: C.border }} />
        </div>
      </div>
    </div>
  );
}
