import Link from "next/link";

const VOICES = [
  { name: "田中 恵子さん（50代）", pet: "愛犬・ポメラニアン「コロ」16歳", plan: "個別立会火葬", text: "突然のことで頭が真っ白になりましたが、深夜でも丁寧に対応していただき、本当に救われました。コロのために温かい空間を整えてくださって、家族みんなで穏やかにお別れできました。スタッフの方が優しく声をかけてくださって、悲しみの中でも温かい気持ちになれました。ありがとうございました。" },
  { name: "鈴木 健太さん（40代）", pet: "愛猫・スコティッシュフォールド「シロ」12歳", plan: "個別一任火葬", text: "料金が明確でわかりやすく、追加費用の心配なくお任せできました。スタッフの方がとても優しく、シロを本当に大切に扱ってくださったのが伝わって、安心してお別れできました。返骨の際のお骨壺もとても丁寧に包んでいただき、感謝しています。" },
  { name: "山本 直美さん（60代）", pet: "愛犬・トイプードル「ミルク」14歳", plan: "個別立会火葬", text: "他社と比べてみましたが、こちらのスタッフさんの温かさが決め手でした。ミルクのことを我が子のように扱ってくださり、悲しいながらも感謝の気持ちでいっぱいです。最後のお別れの時間をしっかり取っていただけたことが、今でも心の支えになっています。" },
  { name: "佐藤 一郎さん（30代）", pet: "愛猫・アメリカンショートヘア「チャチャ」8歳", plan: "個別一任火葬", text: "病気で急に逝ってしまったチャチャのために、深夜に電話したのですが、すぐに対応してくださいました。料金も事前にしっかり説明していただき、安心してお任せできました。お骨を受け取った時、本当に丁寧に包まれていて、スタッフの方の想いが伝わりました。" },
  { name: "中村 みさとさん（40代）", pet: "愛犬・柴犬「くろ」15歳", plan: "合同火葬", text: "予算の都合で合同火葬をお願いしましたが、それでもとても丁寧に対応してくださいました。お花を用意してくださっていて、合同でも大切に扱っていただけたと感じました。費用を抑えながらもしっかりとしたお別れができて良かったです。" },
  { name: "伊藤 恵さん（50代）", pet: "愛犬・ゴールデンレトリバー「ハナ」13歳", plan: "訪問出張火葬", text: "大型犬でしたので、自宅でのお別れを選びました。専用車が来てくださって、慣れ親しんだ自宅の前でハナを送り出すことができました。最後まで自分の家にいられて、ハナも幸せだったと思います。本当にありがとうございました。" },
];

export default function VoicePage() {
  return (
    <div style={{ paddingTop: 72 }}>
      <section style={{ background: "linear-gradient(160deg,#dceef5,#e8f4f0,#fafaf7)", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 13, color: "#6B9FA8", letterSpacing: "0.2em", marginBottom: 12, fontWeight: 500 }}>VOICE</div>
        <h1 style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "#1E2A35", marginBottom: 16 }}>お客様の声</h1>
        <p style={{ color: "#6B7C8A", fontSize: 16, maxWidth: 520, margin: "0 auto" }}>
          大切なご家族をお見送りいただいたお客様からの声をご紹介します。
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 40, flexWrap: "wrap" }}>
          {[["4.9 / 5.0", "総合評価"], ["98%", "リピート率・紹介率"], ["12,000+", "累計対応件数"]].map(([n,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Noto Serif JP,serif", fontSize: 28, fontWeight: 700, color: "#6B9FA8" }}>{n}</div>
              <div style={{ fontSize: 12, color: "#6B7C8A", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "80px 24px", background: "#FAFAF7" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 28 }} className="voice-grid">
          {VOICES.map((v) => (
            <div key={v.name} style={{ background: "white", borderRadius: 20, padding: 36, border: "1px solid rgba(107,159,168,0.15)", boxShadow: "0 4px 20px rgba(107,159,168,0.08)", position: "relative" }}>
              <div style={{ fontSize: 52, color: "#EDF7F9", lineHeight: 1, position: "absolute", top: 16, left: 20, fontFamily: "serif", fontWeight: 900 }}>"</div>
              <div style={{ fontSize: 16, color: "#C8A46A", letterSpacing: 4, marginBottom: 12, position: "relative", zIndex: 1 }}>★★★★★</div>
              <div style={{ display: "inline-block", background: "#EDF7F9", color: "#4A7A84", fontSize: 11, fontWeight: 600, padding: "3px 12px", borderRadius: 999, marginBottom: 16 }}>{v.plan}</div>
              <p style={{ fontSize: 14, color: "#4A5568", lineHeight: 2, marginBottom: 20 }}>{v.text}</p>
              <div style={{ borderTop: "1px solid #EEF2F5", paddingTop: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1E2A35", marginBottom: 4 }}>{v.name}</div>
                <div style={{ fontSize: 12, color: "#6B9FA8" }}>{v.pet}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#1E2A35", padding: "72px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "white", marginBottom: 16 }}>大切なご家族のために</h2>
        <p style={{ color: "#8AAABB", fontSize: 15, marginBottom: 36 }}>いつでもご相談ください。24時間対応しています。</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="tel:0120-000-000" className="btn-primary">📞 0120-000-000</a>
          <Link href="/contact" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}>メールで相談する</Link>
        </div>
      </section>
      <style>{`@media(max-width:768px){.voice-grid{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
