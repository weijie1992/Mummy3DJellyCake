// Tweaks panel — exposed via the toolbar toggle

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "rose",
  "serif": "cormorant",
  "density": "airy",
  "heroVariant": "split"
}/*EDITMODE-END*/;

const ACCENT_MAP = {
  rose:   { val: "oklch(72% 0.09 15)",  soft: "oklch(92% 0.035 15)",  label: "Rose" },
  peach:  { val: "oklch(75% 0.1 50)",   soft: "oklch(93% 0.04 50)",   label: "Peach" },
  sage:   { val: "oklch(70% 0.08 150)", soft: "oklch(92% 0.03 150)",  label: "Sage" },
  lilac:  { val: "oklch(70% 0.09 310)", soft: "oklch(92% 0.03 310)",  label: "Lilac" },
  butter: { val: "oklch(78% 0.11 95)",  soft: "oklch(93% 0.05 95)",   label: "Butter" },
  ink:    { val: "oklch(30% 0.02 230)", soft: "oklch(90% 0.01 230)",  label: "Ink" },
};

const SERIF_MAP = {
  cormorant: { name: "Cormorant Garamond", stack: "'Cormorant Garamond', Georgia, serif" },
  dmSerif:   { name: "DM Serif Display",   stack: "'DM Serif Display', Georgia, serif" },
  playfair:  { name: "Playfair Display",   stack: "'Playfair Display', Georgia, serif" },
  eb:        { name: "EB Garamond",        stack: "'EB Garamond', Georgia, serif" },
};

function applyTweaks(tweaks) {
  const root = document.documentElement.style;
  const a = ACCENT_MAP[tweaks.accent] || ACCENT_MAP.rose;
  root.setProperty("--rose", a.val);
  root.setProperty("--rose-soft", a.soft);
  const s = SERIF_MAP[tweaks.serif] || SERIF_MAP.cormorant;
  root.setProperty("--serif", s.stack);
  // density
  if (tweaks.density === "compact") {
    root.setProperty("--density-pad", "0.8");
  } else {
    root.setProperty("--density-pad", "1");
  }
}

// Load non-default serif fonts on demand
const loadedFonts = new Set(["cormorant"]);
function ensureFont(serifKey) {
  if (loadedFonts.has(serifKey)) return;
  loadedFonts.add(serifKey);
  const fontParam = {
    dmSerif: "DM+Serif+Display",
    playfair: "Playfair+Display:wght@400;500;600",
    eb: "EB+Garamond:wght@400;500;600"
  }[serifKey];
  if (!fontParam) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${fontParam}&display=swap`;
  document.head.appendChild(link);
}

function TweaksPanel({ tweaks, setTweaks, onClose }) {
  const update = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    applyTweaks(next);
    if (k === "serif") ensureFont(v);
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, "*");
  };

  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, width: 320,
      background: "var(--bg)", border: "1px solid var(--line)",
      borderRadius: 16, padding: 20,
      boxShadow: "0 20px 60px oklch(20% 0.02 40 / 0.14)",
      zIndex: 200, fontFamily: "var(--sans)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <div className="mono" style={{ color: "var(--ink-mute)", fontSize: 10 }}>Bloomé</div>
          <div className="serif" style={{ fontSize: 22 }}>Tweaks</div>
        </div>
        <button onClick={onClose} style={{
          width: 28, height: 28, borderRadius: "50%", border: "1px solid var(--line)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <Icon name="close" size={12} />
        </button>
      </div>

      <Group label="Accent">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
          {Object.entries(ACCENT_MAP).map(([k, v]) => (
            <button key={k} onClick={() => update("accent", k)} title={v.label}
              style={{
                aspectRatio: 1, borderRadius: "50%", background: v.val,
                border: tweaks.accent === k ? "2px solid var(--ink)" : "2px solid transparent",
                outline: "1px solid var(--line)"
              }}
            />
          ))}
        </div>
      </Group>

      <Group label="Display serif">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {Object.entries(SERIF_MAP).map(([k, v]) => (
            <button key={k} onClick={() => update("serif", k)} style={{
              padding: "10px 12px", borderRadius: 8,
              border: tweaks.serif === k ? "1px solid var(--ink)" : "1px solid var(--line)",
              textAlign: "left", background: tweaks.serif === k ? "var(--bg-warm)" : "transparent"
            }}>
              <div style={{ fontFamily: v.stack, fontSize: 20, lineHeight: 1 }}>Aa</div>
              <div className="mono" style={{ color: "var(--ink-mute)", marginTop: 4, fontSize: 9 }}>
                {v.name}
              </div>
            </button>
          ))}
        </div>
      </Group>

      <Group label="Density">
        <div style={{ display: "flex", gap: 6 }}>
          {["airy", "compact"].map(d => (
            <button key={d} onClick={() => update("density", d)} style={{
              flex: 1, padding: "8px 12px", borderRadius: 8,
              border: tweaks.density === d ? "1px solid var(--ink)" : "1px solid var(--line)",
              background: tweaks.density === d ? "var(--bg-warm)" : "transparent",
              fontSize: 12, textTransform: "capitalize"
            }}>{d}</button>
          ))}
        </div>
      </Group>

      <Group label="Hero variant" last>
        <div style={{ display: "flex", gap: 6 }}>
          {[
            { id: "split", label: "Split" },
            { id: "centered", label: "Centered" }
          ].map(o => (
            <button key={o.id} onClick={() => update("heroVariant", o.id)} style={{
              flex: 1, padding: "8px 12px", borderRadius: 8,
              border: tweaks.heroVariant === o.id ? "1px solid var(--ink)" : "1px solid var(--line)",
              background: tweaks.heroVariant === o.id ? "var(--bg-warm)" : "transparent",
              fontSize: 12
            }}>{o.label}</button>
          ))}
        </div>
      </Group>
    </div>
  );
}

function Group({ label, children, last }) {
  return (
    <div style={{ marginBottom: last ? 0 : 18 }}>
      <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 8, fontSize: 10 }}>{label}</div>
      {children}
    </div>
  );
}

Object.assign(window, { TweaksPanel, TWEAK_DEFAULTS, applyTweaks, ensureFont });
