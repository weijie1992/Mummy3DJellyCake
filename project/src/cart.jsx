// Slide-in cart drawer

function Cart({ open, items, onClose, updateQty, removeItem, onCheckout }) {
  const lineItems = items.map(it => {
    const c = window.CAKES.find(x => x.id === it.id);
    return { ...it, cake: c };
  });
  const subtotal = lineItems.reduce((s, it) => s + it.cake.price * it.qty, 0);
  const delivery = subtotal > 0 ? 12 : 0;
  const total = subtotal + delivery;

  return (
    <>
      {/* backdrop */}
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, background: "oklch(20% 0.01 40 / 0.3)",
        opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none",
        transition: "opacity 250ms", zIndex: 60
      }} />
      {/* drawer */}
      <aside style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 460,
        background: "var(--bg)", boxShadow: "-20px 0 60px oklch(20% 0.02 40 / 0.12)",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)",
        zIndex: 61, display: "flex", flexDirection: "column"
      }}>
        {/* head */}
        <div style={{
          padding: "24px 28px", display: "flex", justifyContent: "space-between",
          alignItems: "center", borderBottom: "1px solid var(--line-soft)"
        }}>
          <div>
            <div className="mono" style={{ color: "var(--ink-mute)", fontSize: 10 }}>Your cart</div>
            <div className="serif" style={{ fontSize: 26 }}>
              {lineItems.length} {lineItems.length === 1 ? "cake" : "cakes"}
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 36, height: 36, borderRadius: "50%",
            border: "1px solid var(--line)", display: "flex",
            alignItems: "center", justifyContent: "center"
          }}>
            <Icon name="close" size={14} />
          </button>
        </div>

        {/* items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 28px" }}>
          {lineItems.length === 0 ? (
            <div style={{
              height: "100%", display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", textAlign: "center",
              color: "var(--ink-mute)", gap: 16
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%",
                background: "var(--bg-warm)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Icon name="cart" size={24} />
              </div>
              <div style={{ fontSize: 15, color: "var(--ink-soft)" }}>Your cart is empty</div>
              <button onClick={onClose} className="mono" style={{
                color: "var(--ink)", paddingBottom: 3, borderBottom: "1px solid var(--ink)"
              }}>Browse the catalog</button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column" }}>
              {lineItems.map(it => (
                <div key={it.id} style={{
                  display: "grid", gridTemplateColumns: "80px 1fr auto", gap: 16,
                  padding: "20px 0", borderBottom: "1px solid var(--line-soft)"
                }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: 10, background: "var(--bg-warm)",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <div style={{
                      width: 60, height: 60, borderRadius: "50%",
                      background: it.cake.bg, boxShadow: "inset 0 -4px 8px oklch(40% 0.04 180 / 0.2)"
                    }} />
                  </div>
                  <div>
                    <div className="serif" style={{ fontSize: 18 }}>{it.cake.name}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 2 }}>
                      {it.cake.size}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
                      <button onClick={() => updateQty(it.id, it.qty - 1)} style={{
                        width: 24, height: 24, border: "1px solid var(--line)", borderRadius: "50%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--ink-soft)"
                      }}><Icon name="minus" size={10} /></button>
                      <span style={{ fontSize: 13, minWidth: 16, textAlign: "center" }}>{it.qty}</span>
                      <button onClick={() => updateQty(it.id, it.qty + 1)} style={{
                        width: 24, height: 24, border: "1px solid var(--line)", borderRadius: "50%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--ink-soft)"
                      }}><Icon name="plus" size={10} /></button>
                      <button onClick={() => removeItem(it.id)} className="mono" style={{
                        marginLeft: 8, color: "var(--ink-mute)", fontSize: 10
                      }}>Remove</button>
                    </div>
                  </div>
                  <div className="serif" style={{ fontSize: 18, textAlign: "right" }}>
                    ${it.cake.price * it.qty}
                  </div>
                </div>
              ))}
              <div style={{
                marginTop: 16, padding: "14px 16px", background: "var(--sage-soft)",
                borderRadius: 10, fontSize: 12, color: "var(--ink-soft)",
                display: "flex", gap: 10, alignItems: "flex-start"
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--sage)", marginTop: 5 }} />
                <span>Choose a pickup window at checkout · Orders placed 48h ahead</span>
              </div>
            </div>
          )}
        </div>

        {/* footer */}
        {lineItems.length > 0 && (
          <div style={{ borderTop: "1px solid var(--line-soft)", padding: "20px 28px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--ink-soft)" }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--ink-soft)" }}>
                <span>Delivery / pickup</span>
                <span>${delivery.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid var(--line-soft)", marginTop: 6 }}>
                <span style={{ fontSize: 15 }}>Total</span>
                <span className="serif" style={{ fontSize: 26 }}>${total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={onCheckout} style={{
              width: "100%", padding: "16px", background: "var(--ink)", color: "var(--bg)",
              borderRadius: 999, fontSize: 14, letterSpacing: "0.04em",
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10
            }}>
              Checkout <Icon name="arrow" size={14} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

Object.assign(window, { Cart });
