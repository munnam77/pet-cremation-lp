"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#1E2A35", color: "#AABCC8", marginTop: 0 }}>
      {/* Top CTA strip */}
      <div style={{ background: "#6B9FA8", padding: "40px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", marginBottom: 8, letterSpacing: "0.1em" }}>
          24時間365日、いつでもご相談ください
        </p>
        <a
          href="tel:0120-000-000"
          style={{
            display: "inline-block",
            fontSize: 32,
            fontWeight: 700,
            color: "white",
            textDecoration: "none",
            letterSpacing: "0.05em",
          }}
        >
          📞 0120-000-000
        </a>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 6 }}>（通話無料）深夜・早朝・休日もつながります</p>
      </div>

      {/* Main footer */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 24px 40px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40 }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: "Noto Serif JP, serif", fontSize: 24, fontWeight: 600, color: "white", marginBottom: 8 }}>
            そらへ。
          </div>
          <div style={{ fontSize: 11, color: "#6B9FA8", letterSpacing: "0.15em", marginBottom: 16 }}>PET FUNERAL SERVICE</div>
          <p style={{ fontSize: 13, lineHeight: 1.8, color: "#8AAABB" }}>
            大切なご家族との<br />最後の時間を、<br />心を込めてお見送りします。
          </p>
        </div>

        {/* Nav links */}
        <div>
          <h4 style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 16, letterSpacing: "0.1em" }}>サービス</h4>
          {["サービス案内", "料金案内", "お客様の声", "よくある質問"].map((label, i) => {
            const hrefs = ["/service", "/price", "/voice", "/faq"];
            return (
              <Link
                key={label}
                href={hrefs[i]}
                style={{ display: "block", color: "#8AAABB", textDecoration: "none", fontSize: 13, marginBottom: 10, transition: "color 0.2s" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#6B9FA8")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#8AAABB")}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Info */}
        <div>
          <h4 style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 16, letterSpacing: "0.1em" }}>会社情報</h4>
          {["会社概要", "スタッフ紹介", "アクセス", "お問い合わせ"].map((label, i) => {
            const hrefs = ["#about", "#staff", "#access", "/contact"];
            return (
              <Link
                key={label}
                href={hrefs[i]}
                style={{ display: "block", color: "#8AAABB", textDecoration: "none", fontSize: 13, marginBottom: 10 }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Address */}
        <div>
          <h4 style={{ color: "white", fontSize: 14, fontWeight: 600, marginBottom: 16, letterSpacing: "0.1em" }}>お問い合わせ</h4>
          <div style={{ fontSize: 13, lineHeight: 2, color: "#8AAABB" }}>
            <div>📍 〒000-0000</div>
            <div style={{ marginBottom: 8 }}>東京都〇〇区〇〇 0-0-0</div>
            <div>📞 0120-000-000</div>
            <div style={{ marginBottom: 8 }}>受付：24時間365日</div>
            <div>✉️ info@sorahe.jp</div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "20px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 12, color: "#5A7080" }}>
          © 2026 そらへ。ペット葬儀 All Rights Reserved. |{" "}
          <Link href="/privacy" style={{ color: "#5A7080", textDecoration: "none" }}>プライバシーポリシー</Link>
          {" "}|{" "}
          <Link href="/terms" style={{ color: "#5A7080", textDecoration: "none" }}>利用規約</Link>
        </p>
      </div>
    </footer>
  );
}
