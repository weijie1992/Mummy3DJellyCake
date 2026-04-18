// Visual primitives — jelly dome placeholder, dividers, etc.

// Renders a soft gradient "jelly dome" as product imagery placeholder.
// Layers: backdrop plate + radial dome + floating flower "blobs" + highlight.
function JellyDome({ cake, size = 280, showLabel = true, floating = true }) {
  const s = size;
  const plateColor = "oklch(28% 0.04 230)";
  const flowers = cake.palette.slice(0, 4);
  return (
    <div style={{
      position: "relative", width: s, height: s, margin: "0 auto",
      display: "flex", alignItems: "center", justifyContent: "center",
      animation: floating ? "jellyFloat 8s ease-in-out infinite" : "none"
    }}>
      {/* soft shadow */}
      <div style={{
        position: "absolute", bottom: 4, left: "12%", right: "12%", height: 14,
        background: "radial-gradient(ellipse, oklch(60% 0.02 40 / 0.35), transparent 70%)",
        filter: "blur(6px)"
      }} />
      {/* ceramic plate ring */}
      <div style={{
        position: "absolute", inset: "6%",
        borderRadius: "50%",
        background: `radial-gradient(circle at 50% 45%, ${plateColor} 62%, oklch(22% 0.04 230) 100%)`,
        boxShadow: "inset 0 -8px 20px oklch(15% 0.04 230 / 0.4), 0 8px 24px oklch(20% 0.02 40 / 0.12)"
      }} />
      {/* jelly dome */}
      <div style={{
        position: "absolute", inset: "11%",
        borderRadius: "50%",
        background: cake.bg,
        boxShadow: "inset 0 -14px 30px oklch(40% 0.04 180 / 0.25), inset 0 10px 20px oklch(100% 0 0 / 0.25)",
        overflow: "hidden"
      }}>
        {/* flower blobs inside the dome */}
        {flowers.map((c, i) => {
          const positions = [
            { top: "18%", left: "30%", size: 48 },
            { top: "44%", left: "18%", size: 64 },
            { top: "55%", left: "50%", size: 58 },
            { top: "25%", left: "60%", size: 36 },
          ][i];
          return (
            <div key={i} style={{
              position: "absolute",
              top: positions.top, left: positions.left,
              width: positions.size, height: positions.size,
              borderRadius: "50%",
              background: `radial-gradient(circle at 40% 35%, oklch(98% 0 0 / 0.8), ${c} 40%, ${c} 75%, transparent 100%)`,
              filter: "blur(2px)",
              mixBlendMode: "screen",
              opacity: 0.9
            }} />
          );
        })}
        {/* green stems / leaves */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 70% 80%, oklch(78% 0.06 150 / 0.45), transparent 35%), radial-gradient(ellipse at 20% 70%, oklch(80% 0.07 155 / 0.4), transparent 30%)",
          filter: "blur(4px)"
        }} />
        {/* top highlight */}
        <div style={{
          position: "absolute", top: "8%", left: "20%", width: "40%", height: "18%",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, oklch(100% 0 0 / 0.55), transparent 70%)",
          filter: "blur(3px)"
        }} />
      </div>
      {showLabel && (
        <div className="mono" style={{
          position: "absolute", bottom: -22, left: 0, right: 0,
          textAlign: "center", color: "var(--ink-mute)", fontSize: 9
        }}>
          photo · {cake.id}
        </div>
      )}
      <style>{`
        @keyframes jellyFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

// Small inline icon set (stroke-only, minimal)
function Icon({ name, size = 16, stroke = 1.5 }) {
  const paths = {
    cart: <><path d="M3 3h2l2 12h12l2-8H6" /><circle cx="9" cy="20" r="1.2" /><circle cx="18" cy="20" r="1.2" /></>,
    heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
    search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></>,
    arrowLeft: <><path d="M19 12H5" /><path d="m11 5-7 7 7 7" /></>,
    close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    check: <path d="m5 12 5 5 9-11" />,
    star: <path d="M12 4l2.3 5 5.7.6-4.2 4 1.2 5.6L12 16.5 7 19.2l1.2-5.6L4 9.6 9.7 9z" />
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "40px 0" }}>
      <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
      {label && <span className="mono" style={{ color: "var(--ink-mute)" }}>{label}</span>}
      <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
    </div>
  );
}

// Seasonal sprig — small decorative element (CSS only, no SVG drawing)
function Sprig({ style }) {
  return (
    <div style={{
      display: "inline-block", width: 40, height: 2,
      background: "linear-gradient(90deg, transparent, var(--sage) 30%, var(--sage) 70%, transparent)",
      ...style
    }} />
  );
}

Object.assign(window, { JellyDome, Icon, Divider, Sprig });
