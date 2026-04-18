// Product detail page

function Product({ cakeId, openProduct, addToCart, setRoute }) {
  const cake = window.CAKES.find(c => c.id === cakeId) || window.CAKES[0];
  const [qty, setQty] = React.useState(1);
  const [pickupDay, setPickupDay] = React.useState("sat");
  const related = window.CAKES.filter(c => c.id !== cake.id).slice(0, 3);
  const [justAdded, setJustAdded] = React.useState(false);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(cake.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <main style={{ padding: "20px 40px 80px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* breadcrumb */}
        <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 32 }}>
          <button onClick={() => setRoute("/shop")} style={{ color: "inherit" }}>Shop</button>
          {" / "}
          <span style={{ color: "var(--ink)" }}>{cake.name}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80 }}>
          {/* Image column */}
          <div>
            <div style={{
              height: 620, background: "var(--bg-warm)", borderRadius: 20,
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden"
            }}>
              <JellyDome cake={cake} size={460} showLabel={false} />
              <div className="mono" style={{
                position: "absolute", bottom: 16, left: 20,
                color: "var(--ink-mute)", fontSize: 9
              }}>
                photo 01 · top-down on dark ceramic plate
              </div>
            </div>
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 12
            }}>
              {[1, 2, 3, 4].map(n => (
                <div key={n} style={{
                  aspectRatio: "1", background: "var(--bg-warm)", borderRadius: 8,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  border: n === 1 ? "1px solid var(--ink)" : "1px solid transparent"
                }}>
                  <div style={{
                    width: "70%", height: "70%", borderRadius: "50%",
                    background: cake.bg, opacity: 0.9
                  }} />
                </div>
              ))}
            </div>
          </div>

          {/* Info column */}
          <div style={{ paddingTop: 20 }}>
            <div className="mono" style={{ color: "var(--rose)", marginBottom: 12 }}>
              {cake.id === "garden-bouquet" ? "★ Signature" : "Spring 2026"}
            </div>
            <h1 className="serif" style={{ fontSize: 72, lineHeight: 0.98, fontWeight: 300, marginBottom: 16 }}>
              {cake.name}
            </h1>
            <p style={{ fontSize: 18, color: "var(--ink-soft)", fontStyle: "italic", marginBottom: 28 }}>
              {cake.tagline}
            </p>
            <p style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.7, marginBottom: 36 }}>
              {cake.blurb}
            </p>

            <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 32 }}>
              <span className="serif" style={{ fontSize: 48 }}>${cake.price}</span>
              <span className="mono" style={{ color: "var(--ink-mute)" }}>{cake.size}</span>
            </div>

            {/* Spec grid */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
              borderTop: "1px solid var(--line-soft)",
              borderBottom: "1px solid var(--line-soft)",
              marginBottom: 32
            }}>
              {[
                ["Flavor", cake.flavor],
                ["Allergens", "Contains tree nuts"],
                ["Serves", cake.size.split("·")[1].trim()],
                ["Keeps", "3 days refrigerated"]
              ].map(([k, v], i) => (
                <div key={k} style={{
                  padding: "18px 0",
                  borderRight: i % 2 === 0 ? "1px solid var(--line-soft)" : "none",
                  paddingRight: i % 2 === 0 ? 24 : 0,
                  paddingLeft: i % 2 === 1 ? 24 : 0,
                  borderBottom: i < 2 ? "1px solid var(--line-soft)" : "none"
                }}>
                  <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 4 }}>{k}</div>
                  <div style={{ fontSize: 14 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Pickup */}
            <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 12 }}>Pickup window</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
              {[
                { id: "sat", d: "Sat", dt: "Apr 25", t: "10am–2pm" },
                { id: "sun", d: "Sun", dt: "Apr 26", t: "10am–2pm" },
                { id: "next", d: "Next week", dt: "May 02+", t: "scheduled" },
              ].map(d => (
                <button key={d.id} onClick={() => setPickupDay(d.id)} style={{
                  flex: 1, padding: "12px", textAlign: "center",
                  border: pickupDay === d.id ? "1px solid var(--ink)" : "1px solid var(--line)",
                  borderRadius: 10, background: pickupDay === d.id ? "var(--bg-warm)" : "transparent"
                }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{d.d}</div>
                  <div className="mono" style={{ color: "var(--ink-mute)", marginTop: 3, fontSize: 10 }}>
                    {d.dt} · {d.t}
                  </div>
                </button>
              ))}
            </div>

            {/* Qty + add */}
            <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
              <div style={{
                display: "flex", alignItems: "center", border: "1px solid var(--line)",
                borderRadius: 999, padding: "0 6px"
              }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{
                  width: 36, height: 44, color: "var(--ink-soft)"
                }}><Icon name="minus" size={14} /></button>
                <span style={{ minWidth: 24, textAlign: "center", fontSize: 15 }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{
                  width: 36, height: 44, color: "var(--ink-soft)"
                }}><Icon name="plus" size={14} /></button>
              </div>
              <button onClick={handleAdd} style={{
                flex: 1, padding: "14px 28px", background: justAdded ? "var(--sage)" : "var(--ink)",
                color: "var(--bg)", borderRadius: 999,
                fontSize: 14, letterSpacing: "0.04em",
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
                transition: "background 300ms"
              }}>
                {justAdded ? (<><Icon name="check" size={14} /> Added to cart</>) : (<>Add to cart · ${(cake.price * qty).toFixed(0)}</>)}
              </button>
              <button style={{
                width: 52, border: "1px solid var(--line)", borderRadius: 999,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Icon name="heart" size={16} />
              </button>
            </div>

            <div style={{
              marginTop: 24, padding: "14px 16px", background: "var(--bg-warm)", borderRadius: 10,
              display: "flex", gap: 12, alignItems: "flex-start"
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--sage)", marginTop: 6 }} />
              <div style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.5 }}>
                Made fresh morning of pickup. Please collect within your window — jellies are most beautiful on day one.
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        <div style={{ marginTop: 140 }}>
          <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 16 }}>Also in the catalog</div>
          <h3 className="serif" style={{ fontSize: 40, fontWeight: 300, marginBottom: 40 }}>
            <em>You might also love</em>
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {related.map(c => (
              <button key={c.id} onClick={() => openProduct(c.id)} style={{
                textAlign: "left", display: "flex", flexDirection: "column",
                background: "var(--bg-warm)", borderRadius: 14, padding: 24, cursor: "pointer"
              }}>
                <div style={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <JellyDome cake={c} size={200} showLabel={false} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 16 }}>
                  <span className="serif" style={{ fontSize: 22 }}>{c.name}</span>
                  <span className="serif" style={{ fontSize: 18, color: "var(--ink-soft)" }}>${c.price}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{c.flavor}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

Object.assign(window, { Product });
