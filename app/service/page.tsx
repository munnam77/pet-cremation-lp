import Link from "next/link";

const PLANS = [
  {
    icon: "🕯️",
    title: "個別立会火葬",
    subtitle: "ご家族だけの、特別な時間",
    price: "¥22,000〜",
    badge: null,
    includes: ["専用火葬炉での個別火葬", "ご家族の立会い（全員OK）", "お別れのお時間（30分）", "ご収骨のご案内", "お骨壺・風呂敷込み", "ご自宅へのご返骨（応相談）"],
    desc: "大切な家族と、最後の時間をゆっくりと過ごしていただけるプランです。火葬炉の前でお花を添え、最後のお別れをしていただけます。ご収骨も立ち会っていただけますので、後悔のないお見送りができます。",
  },
  {
    icon: "🌸",
    title: "個別一任火葬",
    subtitle: "心を込めて、お任せください",
    price: "¥16,500〜",
    badge: "最も人気のプラン",
    includes: ["専用火葬炉での個別火葬", "スタッフによる丁寧な対応", "ご収骨・お骨壺へのご収納", "お骨壺・風呂敷込み", "ご自宅へのご返骨", "返骨証明書発行"],
    desc: "ご家族の立会いが難しい方や、遠方の方に最適なプランです。スタッフが心を込めてお見送りし、お骨壺に収骨後、ご自宅へお届けします。プロの手による丁寧な対応で、安心してお任せいただけます。",
  },
  {
    icon: "🌿",
    title: "合同火葬",
    subtitle: "お花に囲まれたご葬儀",
    price: "¥8,800〜",
    badge: null,
    includes: ["他のペットとの合同火葬", "お花のご用意（スタッフ）", "丁寧な儀式でのお見送り", "合同墓地へのご納骨", "合同埋葬証明書発行"],
    desc: "費用を抑えながらも、丁寧な葬儀をご希望の方向けプランです。他のペットと一緒に、お花に囲まれて穏やかにお見送りします。お骨のご返骨はありませんが、合同墓地で永代にわたって供養します。",
  },
  {
    icon: "🚗",
    title: "訪問出張火葬",
    subtitle: "ご自宅の前で、お見送り",
    price: "¥27,500〜",
    badge: "出張対応",
    includes: ["専用移動火葬車でのお見送り", "ご自宅前での火葬", "ご家族の立会いOK", "ご収骨・お骨壺へのご収納", "お骨壺・風呂敷込み", "訪問エリア要確認"],
    desc: "専用の移動火葬車でご自宅まで参ります。外に出ることなく、慣れ親しんだ場所でお別れができます。ご自宅の前で火葬いたしますので、ご近所へのご配慮もスタッフが行います。",
  },
];

export default function ServicePage() {
  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{ background: "linear-gradient(160deg,#dceef5,#e8f4f0,#fafaf7)", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 13, color: "#6B9FA8", letterSpacing: "0.2em", marginBottom: 12, fontWeight: 500 }}>SERVICE</div>
        <h1 style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#1E2A35", marginBottom: 16 }}>ご葬儀プランのご案内</h1>
        <p style={{ color: "#6B7C8A", fontSize: 16, maxWidth: 560, margin: "0 auto" }}>
          大切なご家族のために、状況に合わせた4つのプランをご用意しています。<br />わからないことはお気軽にご相談ください。
        </p>
      </section>

      {/* Plans */}
      <section style={{ padding: "80px 24px", background: "#FAFAF7" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
          {PLANS.map((plan, idx) => (
            <div key={plan.title} style={{ background: "white", borderRadius: 24, overflow: "hidden", border: "1px solid #DDE4E8", boxShadow: "0 4px 20px rgba(107,159,168,0.08)", display: "grid", gridTemplateColumns: "1fr 1fr" }} className="plan-card">
              <div style={{ padding: "48px 40px", background: idx % 2 === 0 ? "#EDF7F9" : "#FDF5E4", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
                {plan.badge && <div style={{ background: "#C8A46A", color: "white", fontSize: 11, fontWeight: 700, padding: "4px 16px", borderRadius: 999, marginBottom: 20, letterSpacing: "0.08em" }}>{plan.badge}</div>}
                <div style={{ fontSize: 64, marginBottom: 20 }}>{plan.icon}</div>
                <h2 style={{ fontSize: 24, color: "#1E2A35", marginBottom: 8 }}>{plan.title}</h2>
                <p style={{ fontSize: 13, color: "#6B9FA8", marginBottom: 20, fontWeight: 500 }}>{plan.subtitle}</p>
                <div style={{ fontFamily: "Noto Serif JP,serif", fontSize: 28, fontWeight: 700, color: "#4A7A84", marginBottom: 4 }}>{plan.price}</div>
                <div style={{ fontSize: 11, color: "#9BAAB4" }}>（税込・体重により変動）</div>
              </div>
              <div style={{ padding: "48px 40px" }}>
                <h3 style={{ fontSize: 16, color: "#1E2A35", marginBottom: 20, fontWeight: 600 }}>含まれるもの</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: 10 }}>
                  {plan.includes.map((item) => (
                    <li key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#4A5568" }}>
                      <span style={{ color: "#6B9FA8", fontWeight: 700, fontSize: 16 }}>✓</span> {item}
                    </li>
                  ))}
                </ul>
                <p style={{ fontSize: 13, color: "#6B7C8A", lineHeight: 1.9, marginBottom: 24 }}>{plan.desc}</p>
                <Link href="/contact" className="btn-primary" style={{ fontSize: 14, display: "inline-flex" }}>このプランで相談する →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#1E2A35", padding: "72px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "white", marginBottom: 16 }}>どのプランか迷ったら、まずご相談ください</h2>
        <p style={{ color: "#8AAABB", fontSize: 15, marginBottom: 36 }}>スタッフが状況をお聞きし、最適なプランをご提案します。</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="tel:0120-000-000" className="btn-primary">📞 0120-000-000</a>
          <Link href="/contact" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}>メールで相談する</Link>
        </div>
      </section>
      <style>{`@media(max-width:768px){.plan-card{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
