"use client";
import { useState } from "react";
import Link from "next/link";

const TESTIMONIALS = [
  {
    name: "田中 恵子さん（50代）",
    pet: "愛犬・ポメラニアン「コロ」16歳",
    text: "突然のことで頭が真っ白になりましたが、深夜でも丁寧に対応していただき、本当に救われました。コロのために温かい空間を整えてくださって、家族みんなで穏やかにお別れできました。",
  },
  {
    name: "鈴木 健太さん（40代）",
    pet: "愛猫・スコティッシュフォールド「シロ」12歳",
    text: "料金が明確でわかりやすく、追加費用の心配なくお任せできました。スタッフの方がとても優しく、シロを本当に大切に扱ってくださったのが伝わって、安心してお別れできました。",
  },
  {
    name: "山本 直美さん（60代）",
    pet: "愛犬・トイプードル「ミルク」14歳",
    text: "他社と比べてみましたが、こちらのスタッフさんの温かさが決め手でした。ミルクのことを我が子のように扱ってくださり、悲しいながらも感謝の気持ちでいっぱいです。",
  },
];

const FAQ_ITEMS = [
  { q: "深夜や早朝でも対応してもらえますか？", a: "はい、24時間365日対応しております。深夜・早朝・休日を問わず、ご連絡いただければ速やかに対応いたします。まずはお電話ください。" },
  { q: "火葬後にお骨を返してもらえますか？", a: "個別一任火葬・立会火葬プランでは、ご収骨後にお骨壺に納めてご返骨いたします。合同火葬プランでは合同墓地へのご納骨となります。" },
  { q: "訪問エリアはどこですか？", a: "東京都・神奈川県・埼玉県・千葉県を中心に対応しております。詳しくはお電話またはお問い合わせフォームにてご確認ください。" },
  { q: "料金に追加費用はありますか？", a: "基本的にご案内した料金に追加費用は発生しません。移動距離や深夜割増が必要な場合は事前にご説明してからご対応いたします。" },
];

const SERVICES = [
  { icon: "🕯️", title: "個別立会火葬", sub: "ご家族だけの特別な時間", desc: "専用の火葬炉でご家族だけの時間をご用意します。お見送りからご収骨まで立ち会っていただけます。", price: "¥22,000〜", badge: null },
  { icon: "🌸", title: "個別一任火葬", sub: "丁寧に、お任せください", desc: "スタッフが心を込めてお見送りし、ご収骨後にお骨壺でご返骨いたします。ご自宅での受取も可能です。", price: "¥16,500〜", badge: "人気No.1" },
  { icon: "🌿", title: "合同火葬", sub: "お花に囲まれたお別れ", desc: "他のペットと一緒に火葬するプランです。費用を抑えながらも、丁寧な儀式でお見送りします。", price: "¥8,800〜", badge: null },
];

const FLOW_STEPS = [
  { num: "01", icon: "📞", title: "お電話・ご相談", desc: "24時間いつでもご連絡ください。状況をお聞きし、最適なプランをご提案します。" },
  { num: "02", icon: "🚗", title: "ご自宅へお迎え", desc: "スタッフがご自宅へお迎えに参ります。ご安置場所の準備なども丁寧にご説明します。" },
  { num: "03", icon: "🕯️", title: "お別れのお時間", desc: "火葬前に最後のお別れの時間をご用意します。お花やメッセージもお添えいただけます。" },
  { num: "04", icon: "✨", title: "丁寧な火葬", desc: "専用炉にて、心を込めてお見送りします。立会いも可能です（プランによります）。" },
  { num: "05", icon: "🏡", title: "ご返骨・ご納骨", desc: "お骨壺に納めてご自宅へお届け、または合同墓地へのご納骨をご案内します。" },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div style={{ paddingTop: 72 }}>
      {/* HERO */}
      <section className="hero-gradient" style={{ minHeight: "calc(100vh - 72px)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "80px 24px" }}>
        <div className="float-paw" style={{ position: "absolute", top: "15%", right: "8%", fontSize: 60, opacity: 0.12 }}>🐾</div>
        <div className="float-paw delay-200" style={{ position: "absolute", bottom: "20%", right: "18%", fontSize: 40, opacity: 0.1, animationDelay: "1.5s" }}>🐾</div>
        <div className="float-paw delay-400" style={{ position: "absolute", top: "40%", left: "5%", fontSize: 30, opacity: 0.08, animationDelay: "3s" }}>🐾</div>

        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="hero-grid">
          <div className="fade-in-up">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(107,159,168,0.12)", border: "1px solid rgba(107,159,168,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28, fontSize: 13, color: "#4A7A84", fontWeight: 500, letterSpacing: "0.08em" }}>
              <span>🌸</span> 24時間365日 · 当日対応可能
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1E2A35", marginBottom: 20, fontWeight: 600 }}>
              大切な家族の、<br /><span style={{ color: "#6B9FA8" }}>最後の時間</span>を。
            </h1>
            <p style={{ fontSize: 17, color: "#4A5568", lineHeight: 1.9, marginBottom: 36, maxWidth: 460 }}>
              ペットとのお別れは、突然やってきます。<br />
              そんなとき、そらへ。はいつでもそっと寄り添います。<br />
              心を込めた葬儀で、安心してお見送りください。
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="tel:0120-000-000" className="btn-primary" style={{ fontSize: 16, padding: "1rem 2.5rem" }}>📞 今すぐ電話する</a>
              <Link href="/contact" className="btn-outline" style={{ fontSize: 15 }}>メールで相談する →</Link>
            </div>
            <div style={{ marginTop: 24, display: "flex", gap: 24, flexWrap: "wrap" }}>
              {["追加費用なし", "深夜早朝OK", "当日対応可"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#6B7C8A" }}>
                  <span style={{ color: "#6B9FA8", fontWeight: 700 }}>✓</span> {t}
                </div>
              ))}
            </div>
          </div>

          <div className="fade-in-up delay-200" style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: 440, background: "rgba(255,255,255,0.8)", backdropFilter: "blur(20px)", borderRadius: 32, padding: 40, border: "1px solid rgba(107,159,168,0.15)", boxShadow: "0 24px 64px rgba(107,159,168,0.15)", textAlign: "center" }}>
              <div style={{ fontSize: 72, marginBottom: 20 }}>🌿</div>
              <div style={{ fontFamily: "Noto Serif JP, serif", fontSize: 26, color: "#1E2A35", marginBottom: 6, fontWeight: 500 }}>そらへ。</div>
              <div style={{ fontSize: 11, color: "#6B9FA8", letterSpacing: "0.2em", marginBottom: 24 }}>PET FUNERAL SERVICE</div>
              <div style={{ borderTop: "1px solid #DDE4E8", paddingTop: 20 }}>
                <div style={{ fontSize: 12, color: "#6B7C8A", marginBottom: 8 }}>お電話でのご相談</div>
                <a href="tel:0120-000-000" style={{ fontSize: 24, fontWeight: 700, color: "#4A7A84", textDecoration: "none", display: "block" }}>0120-000-000</a>
                <div style={{ fontSize: 11, color: "#9BAAB4", marginTop: 4 }}>24時間受付・通話無料</div>
              </div>
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ fontSize: 18, color: "#C8A46A", letterSpacing: 4 }}>★★★★★</div>
                <div style={{ fontSize: 12, color: "#6B7C8A" }}>12,000件以上のお見送り実績</div>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.hero-grid{grid-template-columns:1fr!important;gap:32px!important;}}`}</style>
      </section>

      {/* TRUST BAR */}
      <section style={{ background: "#1E2A35", padding: "28px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }} className="stats-grid">
          {[["12,000+","累計お見送り実績"],["4.9","顧客満足度（5点満点）"],["24h","365日対応"],["0円","追加・隠れた費用"]].map(([n,l],i)=>(
            <div key={l} style={{ textAlign:"center", padding:"16px 24px", borderRight: i<3?"1px solid rgba(255,255,255,0.1)":"none" }}>
              <div style={{ fontFamily:"Noto Serif JP,serif", fontSize:26, fontWeight:700, color:"#6B9FA8", marginBottom:4 }}>{n}</div>
              <div style={{ fontSize:12, color:"#8AAABB", letterSpacing:"0.08em" }}>{l}</div>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:640px){.stats-grid{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
      </section>

      {/* SERVICES */}
      <section style={{ padding:"96px 24px", background:"#FAFAF7" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ fontSize:13, color:"#6B9FA8", letterSpacing:"0.2em", marginBottom:12, fontWeight:500 }}>SERVICE</div>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.2rem)", color:"#1E2A35", marginBottom:16 }}>ご葬儀プランのご案内</h2>
            <p style={{ color:"#6B7C8A", fontSize:15 }}>大切な家族のために、3つのプランをご用意しています。</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }} className="services-grid">
            {SERVICES.map((s)=>(
              <div key={s.title} style={{ background:"white", borderRadius:20, padding:36, border:"1px solid #DDE4E8", transition:"all 0.3s ease", position:"relative", cursor:"pointer" }}
                onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.transform="translateY(-8px)";el.style.boxShadow="0 20px 40px rgba(107,159,168,0.2)";el.style.borderColor="#6B9FA8";}}
                onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.transform="none";el.style.boxShadow="none";el.style.borderColor="#DDE4E8";}}>
                {s.badge&&<div style={{ position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)", background:"#C8A46A", color:"white", fontSize:11, fontWeight:700, padding:"4px 16px", borderRadius:999, letterSpacing:"0.08em", whiteSpace:"nowrap" }}>{s.badge}</div>}
                <div style={{ fontSize:44, marginBottom:18, textAlign:"center" }}>{s.icon}</div>
                <h3 style={{ fontSize:19, color:"#1E2A35", marginBottom:4, textAlign:"center" }}>{s.title}</h3>
                <p style={{ fontSize:13, color:"#6B9FA8", textAlign:"center", marginBottom:14, fontWeight:500 }}>{s.sub}</p>
                <p style={{ fontSize:13, color:"#6B7C8A", lineHeight:1.8, marginBottom:18 }}>{s.desc}</p>
                <div style={{ textAlign:"center" }}>
                  <span style={{ fontFamily:"Noto Serif JP,serif", fontSize:20, fontWeight:600, color:"#4A7A84" }}>{s.price}</span>
                  <span style={{ fontSize:11, color:"#9BAAB4", marginLeft:4 }}>（税込）</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:40 }}>
            <Link href="/service" className="btn-outline" style={{ fontSize:15 }}>すべてのプランを見る →</Link>
          </div>
        </div>
        <style>{`@media(max-width:900px){.services-grid{grid-template-columns:1fr!important;}}@media(min-width:640px) and (max-width:900px){.services-grid{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
      </section>

      {/* FLOW */}
      <section style={{ background:"#EDF7F9", padding:"96px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ fontSize:13, color:"#6B9FA8", letterSpacing:"0.2em", marginBottom:12, fontWeight:500 }}>FLOW</div>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.2rem)", color:"#1E2A35", marginBottom:16 }}>ご利用の流れ</h2>
            <p style={{ color:"#6B7C8A", fontSize:15 }}>ご連絡からご返骨まで、スタッフが丁寧にご案内します。</p>
          </div>
          <div style={{ display:"flex", gap:0, alignItems:"flex-start" }} className="flow-container">
            {FLOW_STEPS.map((step,i)=>(
              <div key={step.num} style={{ flex:1, position:"relative" }}>
                {i<FLOW_STEPS.length-1&&<div style={{ position:"absolute", top:36, left:"calc(50% + 36px)", width:"calc(100% - 36px)", height:2, background:"linear-gradient(90deg,#6B9FA8,#C8A46A)", opacity:0.4 }} className="flow-line"/>}
                <div style={{ textAlign:"center", padding:"0 12px" }}>
                  <div style={{ width:72, height:72, borderRadius:"50%", background:"white", border:"3px solid #6B9FA8", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", fontSize:26, boxShadow:"0 4px 16px rgba(107,159,168,0.2)" }}>{step.icon}</div>
                  <div style={{ fontSize:11, color:"#6B9FA8", fontWeight:700, letterSpacing:"0.1em", marginBottom:6 }}>STEP {step.num}</div>
                  <h4 style={{ fontSize:14, color:"#1E2A35", marginBottom:8, fontWeight:600 }}>{step.title}</h4>
                  <p style={{ fontSize:12, color:"#6B7C8A", lineHeight:1.8 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){.flow-container{flex-direction:column!important;gap:32px!important;}.flow-line{display:none!important;}}`}</style>
      </section>

      {/* PRICING */}
      <section style={{ background:"#FAFAF7", padding:"96px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ fontSize:13, color:"#6B9FA8", letterSpacing:"0.2em", marginBottom:12, fontWeight:500 }}>PRICE</div>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.2rem)", color:"#1E2A35", marginBottom:16 }}>明朗会計・安心価格</h2>
            <p style={{ color:"#6B7C8A", fontSize:15 }}>料金は体重によって異なります。追加費用は一切ありません。</p>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"separate", borderSpacing:0, background:"white", borderRadius:16, overflow:"hidden", border:"1px solid #DDE4E8" }}>
              <thead>
                <tr style={{ background:"#1E2A35" }}>
                  <th style={{ padding:"18px 24px", textAlign:"left", color:"white", fontSize:13, fontWeight:600 }}>体重目安</th>
                  <th style={{ padding:"18px 24px", textAlign:"center", color:"#8AAABB", fontSize:13 }}>合同火葬</th>
                  <th style={{ padding:"18px 24px", textAlign:"center", color:"#6B9FA8", fontSize:13, background:"rgba(107,159,168,0.15)" }}>個別一任火葬 ★人気</th>
                  <th style={{ padding:"18px 24px", textAlign:"center", color:"#8AAABB", fontSize:13 }}>立会火葬</th>
                </tr>
              </thead>
              <tbody>
                {[["〜1kg（小動物・猫等）","¥8,800","¥16,500","¥22,000"],["1〜5kg（小型犬等）","¥11,000","¥19,800","¥27,500"],["5〜10kg（中型犬等）","¥13,200","¥22,000","¥33,000"],["10〜20kg（大型犬等）","¥16,500","¥27,500","¥38,500"],["20kg以上","応相談","応相談","応相談"]].map(([w,g,i,r],idx)=>(
                  <tr key={w} style={{ background: idx%2===0?"white":"#F8FCFD" }}>
                    <td style={{ padding:"16px 24px", fontSize:14, color:"#1E2A35", borderBottom:"1px solid #EEF2F5", fontWeight:500 }}>{w}</td>
                    <td style={{ padding:"16px 24px", fontSize:14, color:"#4A5568", textAlign:"center", borderBottom:"1px solid #EEF2F5" }}>{g}</td>
                    <td style={{ padding:"16px 24px", fontSize:15, fontWeight:700, color:"#4A7A84", textAlign:"center", background:"rgba(107,159,168,0.06)", borderBottom:"1px solid #DDE4E8" }}>{i}</td>
                    <td style={{ padding:"16px 24px", fontSize:14, color:"#4A5568", textAlign:"center", borderBottom:"1px solid #EEF2F5" }}>{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize:12, color:"#9BAAB4", marginTop:12, textAlign:"center" }}>※ 料金は税込表示です。</p>
          <div style={{ textAlign:"center", marginTop:36 }}>
            <Link href="/price" className="btn-outline" style={{ fontSize:15 }}>詳細な料金を確認する →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background:"#EDF7F9", padding:"96px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ fontSize:13, color:"#6B9FA8", letterSpacing:"0.2em", marginBottom:12, fontWeight:500 }}>VOICE</div>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.2rem)", color:"#1E2A35", marginBottom:16 }}>お客様の声</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }} className="voice-grid">
            {TESTIMONIALS.map((t)=>(
              <div key={t.name} style={{ background:"white", borderRadius:20, padding:36, border:"1px solid rgba(107,159,168,0.15)", boxShadow:"0 4px 20px rgba(107,159,168,0.1)", position:"relative" }}>
                <div style={{ fontSize:56, color:"#EDF7F9", lineHeight:1, position:"absolute", top:16, left:20, fontFamily:"serif", fontWeight:900 }}>"</div>
                <div style={{ fontSize:18, color:"#C8A46A", letterSpacing:4, marginBottom:14, position:"relative", zIndex:1 }}>★★★★★</div>
                <p style={{ fontSize:14, color:"#4A5568", lineHeight:2, marginBottom:20, position:"relative", zIndex:1 }}>{t.text}</p>
                <div style={{ borderTop:"1px solid #EEF2F5", paddingTop:14 }}>
                  <div style={{ fontSize:14, fontWeight:600, color:"#1E2A35", marginBottom:4 }}>{t.name}</div>
                  <div style={{ fontSize:12, color:"#6B9FA8" }}>{t.pet}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:40 }}>
            <Link href="/voice" className="btn-outline" style={{ fontSize:15 }}>すべての声を見る →</Link>
          </div>
        </div>
        <style>{`@media(max-width:900px){.voice-grid{grid-template-columns:1fr!important;}}@media(min-width:640px) and (max-width:900px){.voice-grid{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
      </section>

      {/* WHY US */}
      <section style={{ background:"#FAFAF7", padding:"96px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ fontSize:13, color:"#6B9FA8", letterSpacing:"0.2em", marginBottom:12, fontWeight:500 }}>WHY US</div>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.2rem)", color:"#1E2A35", marginBottom:16 }}>そらへ。が選ばれる理由</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:32 }} className="why-grid">
            {[
              { icon:"🌙", title:"24時間365日対応", desc:"深夜や早朝でも、すぐにお電話ください。ご連絡から最短1時間以内にご対応できます。" },
              { icon:"💰", title:"追加費用ゼロ", desc:"ご案内した料金以外の費用は一切発生しません。明朗会計で、金銭的な不安をなくすことを最優先にしています。" },
              { icon:"❤️", title:"心に寄り添うケア", desc:"ペットを愛する気持ちを深く理解したスタッフが、大切な時間を心を込めてサポートします。" },
            ].map((w)=>(
              <div key={w.title} style={{ background:"white", borderRadius:20, padding:40, textAlign:"center", border:"1px solid #DDE4E8", transition:"all 0.3s ease" }}
                onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.borderColor="#6B9FA8";el.style.boxShadow="0 16px 40px rgba(107,159,168,0.15)";}}
                onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.borderColor="#DDE4E8";el.style.boxShadow="none";}}>
                <div style={{ fontSize:48, marginBottom:18 }}>{w.icon}</div>
                <h3 style={{ fontSize:17, color:"#1E2A35", marginBottom:12 }}>{w.title}</h3>
                <p style={{ fontSize:13, color:"#6B7C8A", lineHeight:1.9 }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:900px){.why-grid{grid-template-columns:1fr!important;}}@media(min-width:640px) and (max-width:900px){.why-grid{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
      </section>

      {/* FAQ */}
      <section style={{ background:"#EDF7F9", padding:"96px 24px" }}>
        <div style={{ maxWidth:800, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ fontSize:13, color:"#6B9FA8", letterSpacing:"0.2em", marginBottom:12, fontWeight:500 }}>FAQ</div>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.2rem)", color:"#1E2A35", marginBottom:16 }}>よくあるご質問</h2>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {FAQ_ITEMS.map((item,idx)=>(
              <div key={idx} style={{ background:"white", borderRadius:16, border:`1px solid ${openFaq===idx?"#6B9FA8":"#DDE4E8"}`, overflow:"hidden", transition:"border-color 0.2s" }}>
                <button onClick={()=>setOpenFaq(openFaq===idx?null:idx)} style={{ width:"100%", textAlign:"left", padding:"20px 24px", background:"none", border:"none", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", gap:16 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <span style={{ width:28, height:28, borderRadius:"50%", background:"#EDF7F9", color:"#6B9FA8", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, flexShrink:0 }}>Q</span>
                    <span style={{ fontSize:15, fontWeight:600, color:"#1E2A35" }}>{item.q}</span>
                  </div>
                  <span style={{ width:28, height:28, borderRadius:"50%", background:openFaq===idx?"#6B9FA8":"#EDF7F9", color:openFaq===idx?"white":"#6B9FA8", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, transition:"all 0.3s", flexShrink:0, transform:openFaq===idx?"rotate(45deg)":"none" }}>+</span>
                </button>
                {openFaq===idx&&(
                  <div style={{ padding:"0 24px 20px", borderTop:"1px solid #EEF2F5" }}>
                    <div style={{ display:"flex", gap:14, paddingTop:16 }}>
                      <span style={{ width:28, height:28, borderRadius:"50%", background:"#C8A46A", color:"white", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, flexShrink:0 }}>A</span>
                      <p style={{ fontSize:14, color:"#4A5568", lineHeight:1.9 }}>{item.a}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:40 }}>
            <Link href="/faq" className="btn-outline" style={{ fontSize:15 }}>すべての質問を見る →</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background:"linear-gradient(135deg,#1E2A35 0%,#2D4A5A 100%)", padding:"96px 24px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"10%", left:"5%", fontSize:80, opacity:0.04 }}>🐾</div>
        <div style={{ position:"absolute", bottom:"10%", right:"8%", fontSize:60, opacity:0.04 }}>🌿</div>
        <div style={{ maxWidth:640, margin:"0 auto", position:"relative", zIndex:1 }}>
          <div style={{ fontSize:44, marginBottom:20 }}>🌸</div>
          <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.4rem)", color:"white", marginBottom:16, fontWeight:500 }}>今、そばにいてあげてください。</h2>
          <p style={{ fontSize:15, color:"#AABCC8", lineHeight:1.9, marginBottom:40 }}>
            どんな時間でも、そらへ。はいつでも対応しています。<br />まずはお電話一本から。丁寧にご案内します。
          </p>
          <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            <a href="tel:0120-000-000" className="btn-primary" style={{ fontSize:17, padding:"1rem 2.8rem" }}>📞 0120-000-000</a>
            <Link href="/contact" className="btn-outline" style={{ fontSize:15, borderColor:"rgba(255,255,255,0.3)", color:"white" }}>メールで相談する →</Link>
          </div>
          <p style={{ fontSize:12, color:"#5A7080", marginTop:16 }}>24時間受付・通話無料・当日対応可能</p>
        </div>
      </section>
    </div>
  );
}
