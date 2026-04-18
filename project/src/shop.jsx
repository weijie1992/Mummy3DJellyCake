// Shop catalog page

function Shop({ openProduct, addToCart }) {
  const [collection, setCollection] = React.useState("all");
  const [sort, setSort] = React.useState("featured");
  const [view, setView] = React.useState("grid"); // grid | editorial

  const filtered = React.useMemo(() => {
    let items = [...window.CAKES];
    if (collection === "signature") items = items.filter((_, i) => i < 3);
    if (collection === "petite") items = items.filter(c => c.size.startsWith("5\""));
    if (collection === "seasonal") items = items.filter(c => ["cherry-moon", "garden-bouquet"].includes(c.id));
    if (sort === "price-asc") items.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") items.sort((a, b) => b.price - a.price);
    return items;
  }, [collection, sort]);

  return (
    <main style={{ padding: "40px 40px 80px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 48, paddingBottom: 32, borderBottom: "1px solid var(--line-soft)" }}>
          <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 20 }}>
            The catalog · Spring 2026
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
            <h1 className="serif" style={{ fontSize: 88, lineHeight: 0.95, fontWeight: 300 }}>
              Every cake,<br /><em style={{ fontStyle: "italic" }}>made to order.</em>
            </h1>
            <div style={{ maxWidth: 320, color: "var(--ink-soft)", fontSize: 14, lineHeight: 1.6, paddingBottom: 8 }}>
              Order 48 hours ahead. Each cake is prepared the morning of your pickup window.
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: 48
        }}>
          <div style={{ display: "flex", gap: 0, background: "var(--bg-warm)", padding: 4, borderRadius: 999 }}>
            {window.COLLECTIONS.map(c => (
              <button key={c.id} onClick={() => setCollection(c.id)} style={{
                padding: "8px 18px", borderRadius: 999,
                fontSize: 13, color: collection === c.id ? "var(--ink)" : "var(--ink-soft)",
                background: collection === c.id ? "var(--bg)" : "transparent",
                boxShadow: collection === c.id ? "0 1px 3px oklch(30% 0.02 40 / 0.08)" : "none",
                transition: "all 200ms ease"
              }}>
                {c.name} <span style={{ color: "var(--ink-mute)", marginLeft: 4, fontSize: 11 }}>{c.count}</span>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <div style={{ display: "flex", border: "1px solid var(--line)", borderRadius: 6 }}>
              <button onClick={() => setView("grid")} style={{
                padding: "6px 10px", background: view === "grid" ? "var(--ink)" : "transparent",
                color: view === "grid" ? "var(--bg)" : "var(--ink-soft)",
                borderRadius: 5, fontSize: 11
              }} className="mono">Grid</button>
              <button onClick={() => setView("editorial")} style={{
                padding: "6px 10px", background: view === "editorial" ? "var(--ink)" : "transparent",
                color: view === "editorial" ? "var(--bg)" : "var(--ink-soft)",
                borderRadius: 5, fontSize: 11
              }} className="mono">List</button>
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{
              padding: "8px 12px", background: "transparent", border: "1px solid var(--line)",
              borderRadius: 6, fontSize: 13, color: "var(--ink-soft)"
            }}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low → high</option>
              <option value="price-desc">Price: high → low</option>
            </select>
          </div>
        </div>

        {/* Product grid */}
        {view === "grid" ? (
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, rowGap: 56
          }}>
            {filtered.map((c, i) => (
              <div key={c.id} style={{ cursor: "pointer" }}
                onClick={() => openProduct(c.id)}>
                <div style={{
                  height: 260, background: "var(--bg-warm)", borderRadius: 12,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 18, position: "relative", overflow: "hidden",
                  transition: "background 300ms"
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "oklch(95% 0.018 55)"}
                  onMouseLeave={e => e.currentTarget.style.background = "var(--bg-warm)"}
                >
                  <JellyDome cake={c} size={210} showLabel={false} />
                  <button onClick={(e) => { e.stopPropagation(); addToCart(c.id); }}
                    style={{
                      position: "absolute", bottom: 14, right: 14,
                      width: 36, height: 36, borderRadius: "50%",
                      background: "var(--ink)", color: "var(--bg)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      opacity: 0, transition: "opacity 200ms"
                    }}
                    className="add-btn"
                  >
                    <Icon name="plus" size={14} />
                  </button>
                </div>
                <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 6, fontSize: 10 }}>
                  № {String(i+1).padStart(2, "0")} · {c.size.split("·")[0].trim()}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span className="serif" style={{ fontSize: 22 }}>{c.name}</span>
                  <span className="serif" style={{ fontSize: 18, color: "var(--ink-soft)" }}>${c.price}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4 }}>{c.flavor}</div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {filtered.map((c, i) => (
              <div key={c.id} onClick={() => openProduct(c.id)} style={{
                display: "grid", gridTemplateColumns: "80px 180px 1fr auto auto",
                gap: 40, alignItems: "center",
                padding: "24px 0", borderBottom: "1px solid var(--line-soft)",
                cursor: "pointer", transition: "background 200ms"
              }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg-warm)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div className="mono" style={{ color: "var(--ink-mute)" }}>№ {String(i+1).padStart(2, "0")}</div>
                <JellyDome cake={c} size={140} showLabel={false} floating={false} />
                <div>
                  <div className="serif" style={{ fontSize: 28, marginBottom: 4 }}>{c.name}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>{c.tagline}</div>
                  <div className="mono" style={{ color: "var(--ink-mute)", marginTop: 6 }}>{c.flavor} · {c.size}</div>
                </div>
                <span className="serif" style={{ fontSize: 24 }}>${c.price}</span>
                <button onClick={(e) => { e.stopPropagation(); addToCart(c.id); }} style={{
                  padding: "10px 20px", borderRadius: 999, border: "1px solid var(--ink)",
                  fontSize: 12, letterSpacing: "0.04em"
                }}>
                  Add to cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .add-btn { opacity: 0; }
        div:hover > .add-btn { opacity: 1; }
        *:hover > .add-btn { opacity: 1; }
      `}</style>
    </main>
  );
}

Object.assign(window, { Shop });
