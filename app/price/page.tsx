import Link from "next/link";

const PRICE_ROWS = [
  { weight: "〜500g（ハムスター・うさぎ等）", g: "¥5,500", i: "¥11,000", r: "¥16,500" },
  { weight: "〜1kg（小動物・猫の子猫等）", g: "¥8,800", i: "¥16,500", r: "¥22,000" },
  { weight: "1〜5kg（成猫・小型犬等）", g: "¥11,000", i: "¥19,800", r: "¥27,500" },
  { weight: "5〜10kg（中型犬等）", g: "¥13,200", i: "¥22,000", r: "¥33,000" },
  { weight: "10〜20kg（大型犬等）", g: "¥16,500", i: "¥27,500", r: "¥38,500" },
  { weight: "20〜30kg（超大型犬等）", g: "¥22,000", i: "¥33,000", r: "¥44,000" },
  { weight: "30kg以上", g: "応相談", i: "応相談", r: "応相談" },
];

const OPTIONS = [
  { name: "お花のご用意（基本）", price: "¥3,300〜", note: "白菊を中心とした基本アレンジ" },
  { name: "お花のご用意（プレミアム）", price: "¥8,800〜", note: "お好みのお花・カラーで制作" },
  { name: "メモリアルフォト撮影", price: "¥5,500", note: "プロカメラマンによる記念撮影" },
  { name: "お骨壺（プレミアム）", price: "¥11,000〜", note: "職人手作りの特別なお骨壺" },
  { name: "遠距離出張（片道50km超）", price: "¥3,300〜", note: "距離により変動" },
  { name: "深夜早朝割増（22時〜6時）", price: "¥5,500", note: "※深夜でも必ず対応します" },
];

export default function PricePage() {
  return (
    <div style={{ paddingTop: 72 }}>
      <section style={{ background: "linear-gradient(160deg,#dceef5,#e8f4f0,#fafaf7)", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 13, color: "#6B9FA8", letterSpacing: "0.2em", marginBottom: 12, fontWeight: 500 }}>PRICE</div>
        <h1 style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#1E2A35", marginBottom: 16 }}>料金案内</h1>
        <p style={{ color: "#6B7C8A", fontSize: 16, maxWidth: 520, margin: "0 auto" }}>
          すべての料金を明確にお示しします。追加費用は発生しません。<br />
          安心してご依頼ください。
        </p>
      </section>

      {/* Main pricing */}
      <section style={{ padding: "80px 24px", background: "#FAFAF7" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,1.8rem)", color: "#1E2A35", marginBottom: 8, textAlign: "center" }}>基本プラン料金表</h2>
          <p style={{ textAlign: "center", color: "#6B7C8A", fontSize: 14, marginBottom: 48 }}>料金はすべて税込です</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, background: "white", borderRadius: 20, overflow: "hidden", border: "1px solid #DDE4E8", boxShadow: "0 4px 20px rgba(107,159,168,0.08)" }}>
              <thead>
                <tr style={{ background: "#1E2A35" }}>
                  <th style={{ padding: "20px 24px", textAlign: "left", color: "white", fontSize: 13, fontWeight: 600, minWidth: 200 }}>体重目安</th>
                  <th style={{ padding: "20px 24px", textAlign: "center", color: "#8AAABB", fontSize: 13 }}>合同火葬</th>
                  <th style={{ padding: "20px 24px", textAlign: "center", color: "#7DCFC8", fontSize: 13, background: "rgba(107,159,168,0.2)" }}>
                    個別一任火葬<br /><span style={{ fontSize: 10, color: "#C8A46A", fontWeight: 700 }}>★ 人気No.1</span>
                  </th>
                  <th style={{ padding: "20px 24px", textAlign: "center", color: "#8AAABB", fontSize: 13 }}>個別立会火葬</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map((row, idx) => (
                  <tr key={row.weight} style={{ background: idx % 2 === 0 ? "white" : "#F8FCFD" }}>
                    <td style={{ padding: "18px 24px", fontSize: 14, color: "#1E2A35", borderBottom: "1px solid #EEF2F5", fontWeight: 500 }}>{row.weight}</td>
                    <td style={{ padding: "18px 24px", fontSize: 15, color: "#4A5568", textAlign: "center", borderBottom: "1px solid #EEF2F5" }}>{row.g}</td>
                    <td style={{ padding: "18px 24px", fontSize: 17, fontWeight: 700, color: "#4A7A84", textAlign: "center", background: "rgba(107,159,168,0.05)", borderBottom: "1px solid #DDE4E8" }}>{row.i}</td>
                    <td style={{ padding: "18px 24px", fontSize: 15, color: "#4A5568", textAlign: "center", borderBottom: "1px solid #EEF2F5" }}>{row.r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ background: "#EDF7F9", borderRadius: 12, padding: "16px 24px", marginTop: 20, fontSize: 13, color: "#4A7A84", lineHeight: 1.9 }}>
            💡 <strong>料金について：</strong>すべて税込です。出張エリア・深夜早朝を除き、追加費用は発生しません。体重の測定方法や各プランの詳細はお電話でご案内します。
          </div>
        </div>
      </section>

      {/* Options */}
      <section style={{ padding: "80px 24px", background: "#EDF7F9" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,1.8rem)", color: "#1E2A35", marginBottom: 8, textAlign: "center" }}>オプションサービス</h2>
          <p style={{ textAlign: "center", color: "#6B7C8A", fontSize: 14, marginBottom: 48 }}>より思い出深いお別れのために</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }} className="opts-grid">
            {OPTIONS.map((o) => (
              <div key={o.name} style={{ background: "white", borderRadius: 16, padding: "24px 28px", border: "1px solid #DDE4E8", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#1E2A35", marginBottom: 4 }}>{o.name}</div>
                  <div style={{ fontSize: 12, color: "#6B7C8A" }}>{o.note}</div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#4A7A84", whiteSpace: "nowrap" }}>{o.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#1E2A35", padding: "72px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "white", marginBottom: 16 }}>料金のご相談はお気軽に</h2>
        <p style={{ color: "#8AAABB", fontSize: 15, marginBottom: 36 }}>体重が不明な場合や、予算のご相談も承ります。</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="tel:0120-000-000" className="btn-primary">📞 0120-000-000</a>
          <Link href="/contact" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}>メールで問い合わせる</Link>
        </div>
      </section>
      <style>{`@media(max-width:640px){.opts-grid{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
