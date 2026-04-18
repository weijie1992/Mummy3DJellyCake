// Landing page

function Landing({ setRoute, openProduct }) {
  const featured = window.CAKES.slice(0, 3);
  return (
    <main>
      {/* HERO */}
      <section style={{
        position: "relative", padding: "60px 40px 120px", overflow: "hidden"
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div className="mono" style={{
            color: "var(--ink-mute)", marginBottom: 40,
            display: "flex", alignItems: "center", gap: 12
          }}>
            <span style={{ width: 20, height: 1, background: "var(--ink-mute)" }} />
            Spring Collection · No. 04
          </div>
          <div style={{
            display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "center"
          }}>
            <div>
              <h1 className="serif" style={{
                fontSize: 108, lineHeight: 0.95, fontWeight: 300,
                letterSpacing: "-0.02em", marginBottom: 28
              }}>
                Gardens<br />
                <em style={{ fontStyle: "italic", color: "var(--rose)" }}>suspended</em><br />
                in jelly.
              </h1>
              <p style={{
                fontSize: 18, lineHeight: 1.6, color: "var(--ink-soft)",
                maxWidth: 440, marginBottom: 40
              }}>
                We pipe flowers inside translucent domes of fruit jelly — one at a time,
                the morning you collect them. Eight blooms in the Spring catalog.
              </p>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <button onClick={() => setRoute("/shop")} style={{
                  padding: "16px 32px", background: "var(--ink)", color: "var(--bg)",
                  borderRadius: 999, fontSize: 14, letterSpacing: "0.04em",
                  display: "inline-flex", alignItems: "center", gap: 10
                }}>
                  Browse the catalog <Icon name="arrow" size={14} />
                </button>
                <button onClick={() => setRoute("/about")} style={{
                  padding: "16px 28px", fontSize: 14, color: "var(--ink-soft)",
                  letterSpacing: "0.04em", borderBottom: "1px solid var(--line)"
                }}>
                  Read our story
                </button>
              </div>
              <div style={{
                marginTop: 64, display: "flex", gap: 40, paddingTop: 28,
                borderTop: "1px solid var(--line-soft)"
              }}>
                {[
                  ["8", "cakes in Spring"],
                  ["48h", "notice for orders"],
                  ["1", "studio, Brooklyn"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <div className="serif" style={{ fontSize: 34, lineHeight: 1 }}>{n}</div>
                    <div className="mono" style={{ color: "var(--ink-mute)", marginTop: 6 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative", height: 560 }}>
              {/* background soft wash */}
              <div style={{
                position: "absolute", inset: "-10% -20% -10% -10%",
                background: "radial-gradient(ellipse at 50% 50%, oklch(94% 0.03 15) 0%, transparent 60%)",
                filter: "blur(20px)"
              }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <JellyDome cake={featured[0]} size={460} />
              </div>
              {/* floating price tag */}
              <div style={{
                position: "absolute", top: 80, right: 20,
                background: "var(--bg-card)", border: "1px solid var(--line)",
                padding: "14px 18px", borderRadius: 12, minWidth: 180,
                boxShadow: "0 20px 50px oklch(30% 0.02 40 / 0.08)"
              }}>
                <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 4 }}>featured</div>
                <div className="serif" style={{ fontSize: 22 }}>{featured[0].name}</div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 2 }}>{featured[0].flavor}</div>
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--line-soft)"
                }}>
                  <span className="serif" style={{ fontSize: 20 }}>${featured[0].price}</span>
                  <button onClick={() => openProduct(featured[0].id)} style={{
                    fontSize: 11, color: "var(--ink)",
                    display: "inline-flex", alignItems: "center", gap: 4
                  }} className="mono">
                    View <Icon name="arrow" size={11} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRESS STRIP */}
      <section style={{
        padding: "32px 40px", borderTop: "1px solid var(--line-soft)",
        borderBottom: "1px solid var(--line-soft)"
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 60, alignItems: "center"
        }}>
          {window.PRESS.map(p => (
            <div key={p.source} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span className="serif" style={{ fontSize: 20, fontStyle: "italic", color: "var(--ink-soft)", lineHeight: 1.3 }}>
                {p.line}
              </span>
              <span className="mono" style={{ color: "var(--ink-mute)" }}>— {p.source}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED GRID */}
      <section style={{ padding: "120px 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 64 }}>
            <div>
              <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 16 }}>01 — The Catalog</div>
              <h2 className="serif" style={{ fontSize: 64, lineHeight: 1, fontWeight: 300 }}>
                Eight cakes,<br /><em style={{ fontStyle: "italic" }}>in bloom.</em>
              </h2>
            </div>
            <button onClick={() => setRoute("/shop")} className="mono" style={{
              color: "var(--ink)", display: "inline-flex", alignItems: "center", gap: 8,
              paddingBottom: 4, borderBottom: "1px solid var(--ink)"
            }}>
              View all <Icon name="arrow" size={12} />
            </button>
          </div>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40
          }}>
            {featured.map((c, i) => (
              <button key={c.id} onClick={() => openProduct(c.id)}
                style={{
                  textAlign: "left", display: "flex", flexDirection: "column",
                  background: "var(--bg-card)", border: "1px solid var(--line-soft)",
                  borderRadius: 16, padding: 28, cursor: "pointer",
                  transition: "all 300ms ease"
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 30px 60px oklch(30% 0.02 40 / 0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ height: 320, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <JellyDome cake={c} size={280} showLabel={false} />
                </div>
                <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 10 }}>
                  0{i+1} · {c.size.split("·")[0].trim()}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                  <span className="serif" style={{ fontSize: 28 }}>{c.name}</span>
                  <span className="serif" style={{ fontSize: 22, color: "var(--ink-soft)" }}>${c.price}</span>
                </div>
                <div style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.5 }}>
                  {c.tagline}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS / EDITORIAL */}
      <section style={{ padding: "80px 40px", background: "var(--bg-warm)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div style={{
              aspectRatio: "4/5", borderRadius: 12,
              background: "linear-gradient(135deg, oklch(92% 0.03 30), oklch(88% 0.05 150))",
              position: "relative", overflow: "hidden",
              display: "flex", alignItems: "flex-end", padding: 24
            }}>
              {/* placeholder photo treatment */}
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: "repeating-linear-gradient(45deg, oklch(95% 0.02 50 / 0.2) 0, oklch(95% 0.02 50 / 0.2) 1px, transparent 1px, transparent 18px)"
              }} />
              <div className="mono" style={{
                position: "relative", color: "var(--ink-soft)", fontSize: 10
              }}>
                photo · hands piping a peony inside an unset jelly dome, natural window light
              </div>
            </div>
            <div>
              <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 16 }}>02 — The Process</div>
              <h2 className="serif" style={{ fontSize: 56, lineHeight: 1, fontWeight: 300, marginBottom: 32 }}>
                Every flower,<br /><em style={{ fontStyle: "italic" }}>piped by hand.</em>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  ["First", "The jelly sets clear. We use agar for translucency, never gelatin."],
                  ["Second", "Sweet bean paste is tinted with beet, matcha, saffron — never artificial color."],
                  ["Third", "Each petal is piped through a 0.6mm needle, directly into the dome."],
                  ["Finally", "A second pour seals the garden. Four hours to set. Collect the same day."]
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 20, paddingBottom: 16, borderBottom: "1px solid var(--line-soft)" }}>
                    <span className="mono" style={{ color: "var(--rose)", paddingTop: 2 }}>{k}</span>
                    <span style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.6 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET CTA */}
      <section style={{ padding: "140px 40px", textAlign: "center" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <Sprig style={{ marginBottom: 32 }} />
          <h2 className="serif" style={{ fontSize: 72, lineHeight: 1.02, fontWeight: 300 }}>
            A cake for<br />
            <em style={{ fontStyle: "italic", color: "var(--rose)" }}>your</em> occasion.
          </h2>
          <p style={{ fontSize: 17, color: "var(--ink-soft)", marginTop: 24, marginBottom: 40, lineHeight: 1.6 }}>
            Birthdays, anniversaries, apologies, arrivals.<br />
            We ship domestically and deliver in NYC & Brooklyn.
          </p>
          <button onClick={() => setRoute("/shop")} style={{
            padding: "18px 40px", background: "var(--ink)", color: "var(--bg)",
            borderRadius: 999, fontSize: 14, letterSpacing: "0.04em",
            display: "inline-flex", alignItems: "center", gap: 10
          }}>
            Shop the catalog <Icon name="arrow" size={14} />
          </button>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { Landing });
