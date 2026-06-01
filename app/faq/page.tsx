"use client";
import { useState } from "react";
import Link from "next/link";

const FAQS = [
  { cat: "対応時間・エリア", q: "深夜や早朝でも対応してもらえますか？", a: "はい、24時間365日対応しております。深夜・早朝・休日を問わず、ご連絡いただければ速やかに対応いたします。まずはお電話ください。深夜割増（22時〜6時）は¥5,500が加算されます。" },
  { cat: "対応時間・エリア", q: "訪問エリアはどこですか？", a: "東京都・神奈川県・埼玉県・千葉県を中心に対応しております。その他のエリアについてもご相談ください。遠距離の場合は出張費が発生する場合があります。" },
  { cat: "対応時間・エリア", q: "当日対応は可能ですか？", a: "はい、可能です。ご連絡いただいた状況によっては、最短1時間以内にお迎えに伺うことができます。まずはお電話でご相談ください。" },
  { cat: "火葬・返骨について", q: "火葬後にお骨を返してもらえますか？", a: "個別一任火葬・立会火葬プランでは、ご収骨後にお骨壺に納めてご返骨いたします。ご自宅へのお届けも可能です。合同火葬プランでは合同墓地へのご納骨となり、返骨はございません。" },
  { cat: "火葬・返骨について", q: "火葬にはどのくらい時間がかかりますか？", a: "体重によって異なりますが、通常は1〜2時間程度です。立会火葬プランの場合、その間ご家族は休憩室でお待ちいただきます。終わり次第スタッフがご案内します。" },
  { cat: "火葬・返骨について", q: "お骨壺は選べますか？", a: "標準のお骨壺は料金に含まれております。より特別なお骨壺（職人手作りの陶磁器など）はオプションとしてご用意しております（¥11,000〜）。" },
  { cat: "料金・支払いについて", q: "料金に追加費用はありますか？", a: "基本的にご案内した料金に追加費用は発生しません。深夜早朝割増（¥5,500）、遠距離出張費（¥3,300〜）が発生する場合は、事前に必ずご説明してからご対応いたします。" },
  { cat: "料金・支払いについて", q: "支払い方法を教えてください。", a: "現金、クレジットカード（Visa・Mastercard・JCB・AMEX）、PayPayに対応しております。ご返骨時にお支払いいただくことも可能です。" },
  { cat: "料金・支払いについて", q: "分割払いはできますか？", a: "クレジットカードによる分割払いが可能です。ご相談いただければ、状況に応じて柔軟に対応いたします。" },
  { cat: "その他", q: "ペットの種類に制限はありますか？", a: "犬・猫はもちろん、うさぎ・ハムスター・鳥類・爬虫類・魚類など、幅広いペットに対応しております。珍しい種類でもご相談ください。" },
  { cat: "その他", q: "火葬前に一緒にいてあげる時間はありますか？", a: "はい、すべてのプランでお別れのお時間をご用意しています。お花を添えたり、お好きなものをそばに置いたりしていただけます。時間については柔軟に対応いたします。" },
  { cat: "その他", q: "ペットが亡くなった後、まず何をすればいいですか？", a: "まずはご遺体を涼しい場所にご安置ください（保冷剤などを利用）。その後、そらへ。にお電話いただければ、次のステップを丁寧にご案内いたします。焦る必要はありません。" },
];

const CATS = ["すべて", "対応時間・エリア", "火葬・返骨について", "料金・支払いについて", "その他"];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [cat, setCat] = useState("すべて");
  const filtered = cat === "すべて" ? FAQS : FAQS.filter((f) => f.cat === cat);

  return (
    <div style={{ paddingTop: 72 }}>
      <section style={{ background: "linear-gradient(160deg,#dceef5,#e8f4f0,#fafaf7)", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 13, color: "#6B9FA8", letterSpacing: "0.2em", marginBottom: 12, fontWeight: 500 }}>FAQ</div>
        <h1 style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#1E2A35", marginBottom: 16 }}>よくあるご質問</h1>
        <p style={{ color: "#6B7C8A", fontSize: 16, maxWidth: 520, margin: "0 auto" }}>
          ご不明な点がございましたらお気軽にご覧ください。
        </p>
      </section>

      <section style={{ padding: "80px 24px", background: "#FAFAF7" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {/* Category filter */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40, justifyContent: "center" }}>
            {CATS.map((c) => (
              <button key={c} onClick={() => { setCat(c); setOpenIdx(null); }}
                style={{ padding: "8px 20px", borderRadius: 999, border: `2px solid ${cat===c?"#6B9FA8":"#DDE4E8"}`, background: cat===c?"#6B9FA8":"white", color: cat===c?"white":"#4A5568", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.2s" }}>
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.map((item, idx) => {
              const realIdx = FAQS.indexOf(item);
              return (
                <div key={realIdx} style={{ background: "white", borderRadius: 16, border: `1px solid ${openIdx===realIdx?"#6B9FA8":"#DDE4E8"}`, overflow: "hidden", transition: "border-color 0.2s" }}>
                  <button onClick={() => setOpenIdx(openIdx===realIdx?null:realIdx)}
                    style={{ width: "100%", textAlign: "left", padding: "20px 24px", background: "none", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#EDF7F9", color: "#6B9FA8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>Q</span>
                      <span style={{ fontSize: 15, fontWeight: 600, color: "#1E2A35" }}>{item.q}</span>
                    </div>
                    <span style={{ width: 28, height: 28, borderRadius: "50%", background: openIdx===realIdx?"#6B9FA8":"#EDF7F9", color: openIdx===realIdx?"white":"#6B9FA8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, transition: "all 0.3s", flexShrink: 0, transform: openIdx===realIdx?"rotate(45deg)":"none" }}>+</span>
                  </button>
                  {openIdx===realIdx&&(
                    <div style={{ padding: "0 24px 20px", borderTop: "1px solid #EEF2F5" }}>
                      <div style={{ display: "flex", gap: 14, paddingTop: 16 }}>
                        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#C8A46A", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>A</span>
                        <p style={{ fontSize: 14, color: "#4A5568", lineHeight: 1.9 }}>{item.a}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 60, background: "#EDF7F9", borderRadius: 20, padding: "36px 40px", textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>💬</div>
            <h3 style={{ fontSize: 18, color: "#1E2A35", marginBottom: 8 }}>解決しない場合はお気軽にご連絡ください</h3>
            <p style={{ fontSize: 14, color: "#6B7C8A", marginBottom: 24 }}>スタッフが丁寧にお答えします。</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="tel:0120-000-000" className="btn-primary" style={{ fontSize: 14 }}>📞 電話する</a>
              <Link href="/contact" className="btn-outline" style={{ fontSize: 14 }}>メールする</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
