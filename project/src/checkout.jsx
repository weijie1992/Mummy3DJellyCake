// Multi-step checkout page

function Checkout({ items, setRoute, onPlaceOrder }) {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState({
    email: "", name: "", phone: "",
    fulfill: "pickup", address: "", city: "Brooklyn", zip: "",
    day: "sat", time: "10",
    card: "", exp: "", cvc: "",
    gift: false, giftNote: ""
  });
  const up = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const lineItems = items.map(it => {
    const c = window.CAKES.find(x => x.id === it.id);
    return { ...it, cake: c };
  });
  const subtotal = lineItems.reduce((s, it) => s + it.cake.price * it.qty, 0);
  const delivery = form.fulfill === "delivery" ? 18 : 0;
  const total = subtotal + delivery;

  const steps = ["Contact", "Fulfillment", "Payment"];

  return (
    <main style={{ padding: "20px 40px 80px", maxWidth: 1280, margin: "0 auto" }}>
      <button onClick={() => setRoute("/shop")} className="mono" style={{
        color: "var(--ink-soft)", marginBottom: 32,
        display: "inline-flex", alignItems: "center", gap: 6
      }}>
        <Icon name="arrowLeft" size={12} /> Continue browsing
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 80 }}>
        {/* left - form */}
        <div>
          <h1 className="serif" style={{ fontSize: 56, lineHeight: 1, fontWeight: 300, marginBottom: 8 }}>
            Checkout
          </h1>
          <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 40 }}>
            Step 0{step} of 03 · {steps[step-1]}
          </div>

          {/* step nav */}
          <div style={{ display: "flex", gap: 4, marginBottom: 48 }}>
            {steps.map((s, i) => (
              <div key={s} style={{
                flex: 1, height: 3, borderRadius: 2,
                background: i < step ? "var(--ink)" : "var(--line)"
              }} />
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <Field label="Email" value={form.email} onChange={v => up("email", v)} placeholder="you@studio.com" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="Full name" value={form.name} onChange={v => up("name", v)} placeholder="Your name" />
                <Field label="Phone" value={form.phone} onChange={v => up("phone", v)} placeholder="(917) ..." />
              </div>
              <label style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 14, color: "var(--ink-soft)" }}>
                <input type="checkbox" checked={form.gift} onChange={e => up("gift", e.target.checked)} />
                This is a gift — add a handwritten note
              </label>
              {form.gift && (
                <Field label="Gift note" value={form.giftNote} onChange={v => up("giftNote", v)} placeholder="For Elena, with love —" textarea />
              )}
              <button onClick={() => setStep(2)} style={nextBtn}>
                Continue <Icon name="arrow" size={14} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 10 }}>Fulfillment</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    { id: "pickup", label: "Studio pickup", sub: "Brooklyn · free" },
                    { id: "delivery", label: "Courier", sub: "NYC & BK · $18" }
                  ].map(o => (
                    <button key={o.id} onClick={() => up("fulfill", o.id)} style={{
                      padding: 16, textAlign: "left",
                      border: form.fulfill === o.id ? "1px solid var(--ink)" : "1px solid var(--line)",
                      background: form.fulfill === o.id ? "var(--bg-warm)" : "transparent",
                      borderRadius: 10
                    }}>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{o.label}</div>
                      <div className="mono" style={{ color: "var(--ink-mute)", marginTop: 4 }}>{o.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {form.fulfill === "delivery" && (
                <>
                  <Field label="Address" value={form.address} onChange={v => up("address", v)} placeholder="Street address" />
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
                    <Field label="City" value={form.city} onChange={v => up("city", v)} />
                    <Field label="Zip" value={form.zip} onChange={v => up("zip", v)} placeholder="11211" />
                  </div>
                </>
              )}

              <div>
                <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 10 }}>Day</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                  {[
                    { id: "sat", d: "Sat · Apr 25" },
                    { id: "sun", d: "Sun · Apr 26" },
                    { id: "nxt", d: "Sat · May 02" }
                  ].map(d => (
                    <button key={d.id} onClick={() => up("day", d.id)} style={{
                      padding: 14, fontSize: 13,
                      border: form.day === d.id ? "1px solid var(--ink)" : "1px solid var(--line)",
                      background: form.day === d.id ? "var(--bg-warm)" : "transparent",
                      borderRadius: 10
                    }}>{d.d}</button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 10 }}>Window</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {["10–12", "12–2", "2–4", "4–6"].map((t, i) => (
                    <button key={t} onClick={() => up("time", String(10 + i*2))} style={{
                      padding: 14, fontSize: 13,
                      border: form.time === String(10 + i*2) ? "1px solid var(--ink)" : "1px solid var(--line)",
                      background: form.time === String(10 + i*2) ? "var(--bg-warm)" : "transparent",
                      borderRadius: 10
                    }}>{t}pm</button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => setStep(1)} style={backBtn}>
                  <Icon name="arrowLeft" size={14} /> Back
                </button>
                <button onClick={() => setStep(3)} style={{ ...nextBtn, flex: 1 }}>
                  Continue to payment <Icon name="arrow" size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <Field label="Card number" value={form.card} onChange={v => up("card", v)} placeholder="4242 4242 4242 4242" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="Expiry" value={form.exp} onChange={v => up("exp", v)} placeholder="04/28" />
                <Field label="CVC" value={form.cvc} onChange={v => up("cvc", v)} placeholder="123" />
              </div>
              <div style={{
                padding: 16, background: "var(--bg-warm)", borderRadius: 10,
                fontSize: 12, color: "var(--ink-soft)", display: "flex", gap: 10, alignItems: "flex-start"
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--sage)", marginTop: 5 }} />
                Payment is a mock — no card is charged.
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => setStep(2)} style={backBtn}>
                  <Icon name="arrowLeft" size={14} /> Back
                </button>
                <button onClick={onPlaceOrder} style={{ ...nextBtn, flex: 1 }}>
                  Place order · ${total.toFixed(2)} <Icon name="arrow" size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* right - summary */}
        <aside style={{
          background: "var(--bg-warm)", borderRadius: 16, padding: 28, alignSelf: "start",
          position: "sticky", top: 100
        }}>
          <div className="mono" style={{ color: "var(--ink-mute)", marginBottom: 20 }}>Your order</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 20 }}>
            {lineItems.map(it => (
              <div key={it.id} style={{ display: "grid", gridTemplateColumns: "56px 1fr auto", gap: 12, alignItems: "center" }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 8, background: "var(--bg)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", background: it.cake.bg
                  }} />
                </div>
                <div>
                  <div className="serif" style={{ fontSize: 16 }}>{it.cake.name}</div>
                  <div className="mono" style={{ color: "var(--ink-mute)", marginTop: 2 }}>
                    qty {it.qty}
                  </div>
                </div>
                <span className="serif" style={{ fontSize: 15 }}>${it.cake.price * it.qty}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
            <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            <Row label={form.fulfill === "delivery" ? "Delivery" : "Pickup"} value={delivery ? `$${delivery.toFixed(2)}` : "Free"} />
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--line)", marginTop: 6 }}>
              <span style={{ fontSize: 14 }}>Total</span>
              <span className="serif" style={{ fontSize: 28 }}>${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

const nextBtn = {
  padding: "16px 28px", background: "var(--ink)", color: "var(--bg)",
  borderRadius: 999, fontSize: 14, letterSpacing: "0.04em",
  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10
};
const backBtn = {
  padding: "16px 24px", border: "1px solid var(--line)",
  borderRadius: 999, fontSize: 14, color: "var(--ink-soft)",
  display: "inline-flex", alignItems: "center", gap: 8
};

function Field({ label, value, onChange, placeholder, textarea }) {
  const T = textarea ? "textarea" : "input";
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span className="mono" style={{ color: "var(--ink-mute)" }}>{label}</span>
      <T value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        rows={textarea ? 3 : undefined}
        style={{
          padding: "12px 16px", background: "var(--bg-card)",
          border: "1px solid var(--line)", borderRadius: 10,
          fontSize: 14, outline: "none",
          resize: textarea ? "vertical" : "none",
          fontFamily: "inherit"
        }}
      />
    </label>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--ink-soft)" }}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}

Object.assign(window, { Checkout });
