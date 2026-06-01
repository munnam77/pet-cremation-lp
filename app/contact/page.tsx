"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", pet: "", plan: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "お名前を入力してください";
    if (!form.phone.trim() && !form.email.trim()) e.contact = "電話番号またはメールアドレスを入力してください";
    if (!form.message.trim()) e.message = "お問い合わせ内容を入力してください";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%", padding: "14px 18px", borderRadius: 12,
    border: `2px solid ${errors[field] ? "#E57373" : "#DDE4E8"}`,
    fontSize: 15, color: "#1E2A35", background: "white",
    outline: "none", transition: "border-color 0.2s",
    fontFamily: "inherit",
  });

  if (submitted) {
    return (
      <div style={{ paddingTop: 72 }}>
        <div style={{ minHeight: "calc(100vh - 72px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px", background: "linear-gradient(160deg,#dceef5,#e8f4f0,#fafaf7)" }}>
          <div style={{ background: "white", borderRadius: 28, padding: "60px 48px", maxWidth: 520, width: "100%", textAlign: "center", boxShadow: "0 24px 64px rgba(107,159,168,0.15)" }}>
            <div style={{ fontSize: 64, marginBottom: 24 }}>🌸</div>
            <h2 style={{ fontSize: 24, color: "#1E2A35", marginBottom: 16 }}>お問い合わせありがとうございます</h2>
            <p style={{ fontSize: 15, color: "#6B7C8A", lineHeight: 1.9, marginBottom: 32 }}>
              内容を確認し、24時間以内にご連絡いたします。<br />
              お急ぎの場合はお電話をご利用ください。
            </p>
            <a href="tel:0120-000-000" className="btn-primary" style={{ display: "inline-flex", fontSize: 18, padding: "1rem 2.5rem" }}>
              📞 0120-000-000
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 72 }}>
      <section style={{ background: "linear-gradient(160deg,#dceef5,#e8f4f0,#fafaf7)", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 13, color: "#6B9FA8", letterSpacing: "0.2em", marginBottom: 12, fontWeight: 500 }}>CONTACT</div>
        <h1 style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#1E2A35", marginBottom: 16 }}>お問い合わせ</h1>
        <p style={{ color: "#6B7C8A", fontSize: 16 }}>24時間受付。お急ぎの方はお電話が確実です。</p>
        <a href="tel:0120-000-000" style={{ display: "inline-block", marginTop: 20, fontSize: 28, fontWeight: 700, color: "#4A7A84", textDecoration: "none" }}>📞 0120-000-000</a>
        <div style={{ fontSize: 12, color: "#9BAAB4", marginTop: 4 }}>通話無料・深夜早朝対応</div>
      </section>

      <section style={{ padding: "80px 24px", background: "#FAFAF7" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ background: "white", borderRadius: 28, padding: "48px", boxShadow: "0 4px 30px rgba(107,159,168,0.1)", border: "1px solid #DDE4E8" }}>
            <h2 style={{ fontSize: 20, color: "#1E2A35", marginBottom: 32, textAlign: "center" }}>メールでのお問い合わせ</h2>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <label style={{ fontSize: 14, fontWeight: 600, color: "#1E2A35", display: "block", marginBottom: 8 }}>
                  お名前 <span style={{ color: "#E57373", fontSize: 11 }}>必須</span>
                </label>
                <input type="text" placeholder="山田 太郎" value={form.name}
                  onChange={e => setForm(f => ({...f, name: e.target.value}))}
                  onFocus={e => (e.target.style.borderColor = "#6B9FA8")}
                  onBlur={e => (e.target.style.borderColor = errors.name ? "#E57373" : "#DDE4E8")}
                  style={inputStyle("name")} />
                {errors.name && <p style={{ fontSize: 12, color: "#E57373", marginTop: 4 }}>{errors.name}</p>}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-row">
                <div>
                  <label style={{ fontSize: 14, fontWeight: 600, color: "#1E2A35", display: "block", marginBottom: 8 }}>電話番号</label>
                  <input type="tel" placeholder="090-0000-0000" value={form.phone}
                    onChange={e => setForm(f => ({...f, phone: e.target.value}))}
                    onFocus={e => (e.target.style.borderColor = "#6B9FA8")}
                    onBlur={e => (e.target.style.borderColor = "#DDE4E8")}
                    style={inputStyle("phone")} />
                </div>
                <div>
                  <label style={{ fontSize: 14, fontWeight: 600, color: "#1E2A35", display: "block", marginBottom: 8 }}>メールアドレス</label>
                  <input type="email" placeholder="example@email.com" value={form.email}
                    onChange={e => setForm(f => ({...f, email: e.target.value}))}
                    onFocus={e => (e.target.style.borderColor = "#6B9FA8")}
                    onBlur={e => (e.target.style.borderColor = "#DDE4E8")}
                    style={inputStyle("email")} />
                </div>
              </div>
              {errors.contact && <p style={{ fontSize: 12, color: "#E57373", marginTop: -16 }}>{errors.contact}</p>}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-row">
                <div>
                  <label style={{ fontSize: 14, fontWeight: 600, color: "#1E2A35", display: "block", marginBottom: 8 }}>ペットの種類・名前</label>
                  <input type="text" placeholder="例：犬・ポメラニアン「コロ」" value={form.pet}
                    onChange={e => setForm(f => ({...f, pet: e.target.value}))}
                    onFocus={e => (e.target.style.borderColor = "#6B9FA8")}
                    onBlur={e => (e.target.style.borderColor = "#DDE4E8")}
                    style={inputStyle("pet")} />
                </div>
                <div>
                  <label style={{ fontSize: 14, fontWeight: 600, color: "#1E2A35", display: "block", marginBottom: 8 }}>ご希望のプラン</label>
                  <select value={form.plan} onChange={e => setForm(f => ({...f, plan: e.target.value}))}
                    onFocus={e => (e.target.style.borderColor = "#6B9FA8")}
                    onBlur={e => (e.target.style.borderColor = "#DDE4E8")}
                    style={{...inputStyle("plan"), appearance: "none", cursor: "pointer"}}>
                    <option value="">選択してください</option>
                    <option>個別立会火葬</option>
                    <option>個別一任火葬</option>
                    <option>合同火葬</option>
                    <option>訪問出張火葬</option>
                    <option>まだ決めていない</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: 14, fontWeight: 600, color: "#1E2A35", display: "block", marginBottom: 8 }}>
                  お問い合わせ内容 <span style={{ color: "#E57373", fontSize: 11 }}>必須</span>
                </label>
                <textarea rows={5} placeholder="ご状況・ご要望をお聞かせください。急いでいる場合はその旨もお書きください。" value={form.message}
                  onChange={e => setForm(f => ({...f, message: e.target.value}))}
                  onFocus={e => (e.target.style.borderColor = "#6B9FA8")}
                  onBlur={e => (e.target.style.borderColor = errors.message ? "#E57373" : "#DDE4E8")}
                  style={{...inputStyle("message"), resize: "vertical", minHeight: 140}} />
                {errors.message && <p style={{ fontSize: 12, color: "#E57373", marginTop: 4 }}>{errors.message}</p>}
              </div>

              <div style={{ background: "#EDF7F9", borderRadius: 12, padding: "16px 20px", fontSize: 13, color: "#4A7A84" }}>
                💡 お急ぎの場合は、お電話（0120-000-000）の方が確実です。24時間対応しています。
              </div>

              <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "1.1rem" }}>
                送信する →
              </button>
            </form>
          </div>
        </div>
      </section>
      <style>{`@media(max-width:600px){.form-row{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
