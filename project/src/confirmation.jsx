// Order confirmation

function Confirmation({ setRoute, orderId }) {
  return (
    <main style={{ padding: "80px 40px", maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
      <div style={{
        width: 80, height: 80, margin: "0 auto 32px",
        borderRadius: "50%", background: "var(--sage-soft)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "oklch(40% 0.08 150)"
      }}>
        <Icon name="check" size={32} stroke={1.8} />
      </div>
      <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 16 }}>
        Order № {orderId}
      </div>
      <h1 className="serif" style={{ fontSize: 72, lineHeight: 1, fontWeight: 300, marginBottom: 20 }}>
        Order placed.<br /><em style={{ fontStyle: "italic", color: "var(--rose)" }}>Thank you.</em>
      </h1>
      <p style={{ fontSize: 17, color: "var(--ink-soft)", lineHeight: 1.6, marginBottom: 48 }}>
        We'll start piping on the morning of your pickup window.<br />
        A confirmation is on its way to your inbox.
      </p>

      <div style={{
        background: "var(--bg-warm)", borderRadius: 16, padding: 28,
        textAlign: "left", marginBottom: 40
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div>
            <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 6 }}>Pickup</div>
            <div className="serif" style={{ fontSize: 22 }}>Saturday, Apr 25</div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>12pm – 2pm</div>
          </div>
          <div>
            <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 6 }}>Location</div>
            <div className="serif" style={{ fontSize: 22 }}>The Bloomé Studio</div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>184 Kent Ave · Brooklyn</div>
          </div>
        </div>
      </div>

      <button onClick={() => setRoute("/")} className="mono" style={{
        color: "var(--ink)", paddingBottom: 4, borderBottom: "1px solid var(--ink)",
        display: "inline-flex", alignItems: "center", gap: 8
      }}>
        Return home <Icon name="arrow" size={12} />
      </button>
    </main>
  );
}

Object.assign(window, { Confirmation });
