const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
  try {
    const indexPath = path.join(process.cwd(), 'index.html');
    let html = fs.readFileSync(indexPath, 'utf8');

    html = html
      .replace('CLIENT SYSTEMS / PLATFORMS', 'CLIENT SYSTEMS / AUTOMATION / PLATFORMS')
      .replace('Client systems &amp; platforms', 'Client systems &amp; automation');

    const extraCases = `
  <article class="caseStudy" id="public-procurement">
    <div class="caseIntro">
      <p class="category">AI / Public Procurement / Sales DX</p>
      <h3>AI-Powered Public Procurement Intelligence System</h3>
      <p class="desc">官公需営業・入札情報分析AIシステム</p>
      <p class="desc" style="margin-top:12px">全国の調達情報の収集から案件審査、資格管理、応募準備、経営判断までを統合する自社開発のAI営業支援システム。</p>
      <p class="category" style="margin-top:22px">IN-HOUSE / IN PRODUCTION</p>
    </div>
    <div class="caseBody">
      <p>全国の行政機関、大学・研究機関、独立行政法人、公共インフラ事業者などの公開調達情報をAPI・HTML・RSS・PDFから収集。PythonとGitHub Actions、Makeによる定期実行、3日間の輪番巡回、優先処理、チェックポイント、障害検知と手動確認への切り替えを実装しています。</p>
      <p>公告を共通形式に正規化し、案件IDやハッシュ値で重複排除・変更検知を行います。参加申込、質問、提案、入札、履行などの期限を分離し、画像PDFや矛盾する日付は原文確認へ振り分けます。Google Sheetsを正本として案件、資格、応募、競合、落札結果、変更履歴、実行ログ、営業工数、KPI、証明書などを一元管理しています。</p>
      <p class="caseWide">自社の事業領域、法人・担当者の実績、必要資格、再委託条件、履行能力をルールと生成AIで照合。資格取得後は等級・品目・地域・有効期間・提出期限などを基に再審査候補を抽出します。過去の落札額や競合情報も参照し、企画提案書、工程表、制作体制、原価積算、適正見積、粗利益率、資金繰りの検討を支援します。</p>
      <p class="caseWide">収集・正規化などの自動処理と、ChatGPT・Codexによる半自動の分析・応募準備を分離。AIは分析・提案、Makeは承認範囲内のデータ連携・実行、代表者は正式応募・契約・対外連絡・本番変更の最終承認を担います。非公開の資料管理、変更履歴、更新結果の読み戻し検証を含め、既存のクラウドサービスとPythonを統合した本番運用基盤です。</p>
      <div class="caseMeta"><div><strong>275</strong><span>Monitoring inventory entries</span></div><div><strong>148</strong><span>Configured collection routes</span></div><div><strong>8,288</strong><span>Education / research directory rows</span></div><div><strong>82</strong><span>Regression tests passed</span></div><div><strong>97.5%</strong><span>78 / 80 routes · Dec 11 AM</span></div><div><strong>43</strong><span>Qualification schemes managed</span></div></div>
      <p class="caseWide" style="font-size:12px;color:var(--muted)">2026年12月11日時点の自社運用実績。自動収集設定148経路の内訳はHTML 113・官公需情報API 29・RSS 6で、同一機関の複数窓口や部分収集を含みます。148の独立機関での正常稼働を意味するものではありません。回帰テスト82件合格は本番反映前の追加3機関を含みます。行政機関からの受託開発ではなく自社開発・自社運用の実績であり、営業工数削減率や受注への貢献額は未測定です。</p>
      <div class="caseStack"><span>Python</span><span>GitHub</span><span>GitHub Actions</span><span>Make</span><span>Google Sheets</span><span>Google Drive</span><span>ChatGPT</span><span>Codex</span><span>Gmail</span><span>Google Calendar</span><span>REST API</span><span>HTML / RSS / PDF</span><span>JSON / CSV</span></div>
    </div>
  </article>
<article class="caseStudy">
    <div class="caseIntro"><p class="category">Accounting Automation / AI + API Integration</p><h3>Accounting Automation Platform</h3><p class="desc">AI・会計API・業務ツールを統合した経理オペレーション基盤</p></div>
    <div class="caseBody">
      <p>Claude Codeと会計APIを中核に、Gmail、Google Drive、Google Sheets、Slack、Make、macOSの定期実行を組み合わせ、領収書集約、月次管理、請求業務、経理通知、会計処理の下準備までを一つの運用フローとして構築しています。</p>
      <p>日次・月次処理はスケジュール実行し、結果をSlackへ自動通知。複数のメールアドレスに届く領収書・請求書を集約し、検索条件による抽出、ファイル名の標準化、共有ドライブへの保存、会計システムへの受け渡しまでを自動化しています。</p>
      <p class="caseWide">資金繰り管理ではGoogle Sheets APIとPythonを利用し、独自の月次フォーマットを自動生成。請求業務も旧サービスから会計基盤へ移行し、過去の請求書・見積書あわせて1,012件をアーカイブしたうえで、定期請求・提出リマインド・アップロード通知を統合しています。</p>
      <p class="caseWide">自動化できる範囲と人が判断すべき範囲を明確に分離し、API連携時の二重計上リスクや、UIでのみ扱うべき処理なども実運用の中で検証。判断に迷う処理は保留し、AI、担当者、会計システム、税務判断の責任境界を崩さない設計にしています。</p>
      <div class="caseMeta"><div><strong>Scheduled</strong><span>Daily / Monthly operations</span></div><div><strong>Integrated</strong><span>Accounting / Mail / Drive / Slack</span></div><div><strong>Guardrailed</strong><span>Human review / Exception handling</span></div></div>
      <div class="caseStack"><span>Claude Code</span><span>freee API / MCP</span><span>Python</span><span>Gmail</span><span>Google Drive</span><span>Google Sheets API</span><span>Slack</span><span>Google Apps Script</span><span>Make</span><span>launchd</span></div>
    </div>
  </article>
<article class="caseStudy">
    <div class="caseIntro">
      <p class="category">Business Automation / Sales Operations</p>
      <h3>Sales Automation Platform</h3>
      <p class="desc">アウトバウンド営業の候補抽出から送信管理までを自動化</p>
    </div>
    <div class="caseBody">
      <p>自社の新規営業で実際に運用するため、営業対象企業の候補抽出、重複排除、除外管理、問い合わせフォーム処理、メール送信、実行ログ、ステータス管理までを一つのワークフローとして設計・開発しています。</p>
      <p>キャンペーンや対象業界ごとに処理を分離し、二重送信や誤送信を防ぎながら継続運用できる構成を採用。CAPTCHAや送信失敗、手動対応が必要なケースも状態として分類し、自動処理と人による確認を切り分けています。</p>
      <p class="caseWide">単純な一斉送信ツールではなく、候補選定、送信可否判定、履歴、除外、再送防止、エラー処理までを含む営業オペレーション全体をシステム化。実際の営業活動で運用しながら改善を続けています。</p>
      <div class="caseMeta"><div><strong>Automation</strong><span>Lead / Outreach workflow</span></div><div><strong>Stateful</strong><span>History / Suppression / Retry</span></div><div><strong>In production</strong><span>Internal sales operations</span></div></div>
      <div class="caseStack"><span>Python</span><span>Git / GitHub</span><span>Gmail</span><span>Web Forms</span><span>API Integration</span><span>Logging</span><span>State Management</span></div>
    </div>
  </article>
<article class="caseStudy">
    <div class="caseIntro"><p class="category">Slack / Operations Automation</p><h3>Slack Operations Automation</h3><p class="desc">Slackを業務システムの通知・運用インターフェースとして活用</p></div>
    <div class="caseBody">
      <p>Slackを単なるチャットツールではなく、営業や社内業務の実行結果、進捗、エラー、定期情報を集約する運用基盤として利用。外部システムやAPIから必要な情報を自動通知できる構成を開発しています。</p>
      <p>Google Apps Scriptや外部API等と連携し、担当者が個別の管理画面を巡回しなくても、Slack上で状況を把握できるように設計。複数ワークスペースを含む実運用に合わせて通知先と用途を整理しています。</p>
      <p class="caseWide">営業自動化や各種業務ツールと組み合わせ、異常時の通知、処理結果の共有、定期レポートなど、人が確認すべきポイントをSlackへ集約することで、日常業務の確認コストを減らす運用を構築しています。</p>
      <div class="caseMeta"><div><strong>Slack</strong><span>Operations interface</span></div><div><strong>Integrated</strong><span>GAS / APIs / Business tools</span></div><div><strong>Automated</strong><span>Alerts / Reports / Status</span></div></div>
      <div class="caseStack"><span>Slack</span><span>Google Apps Script</span><span>API Integration</span><span>Automation</span><span>Notifications</span><span>Operations</span></div>
    </div>
  </article>`;


    const lpSection = `
<section class="landingPages" id="landing-pages">
  <div class="landingHead">
    <div><div class="kicker">LANDING PAGE / PRODUCT SITE</div><h2>Landing pages</h2></div>
  </div>
  <div class="landingGrid">
    <a class="landingCard" href="https://kokone.hapiveri.com/" target="_blank" rel="noreferrer">
      <div class="landingShot"><img src="/assets/lp-kokone.jpg?v=20261015" alt="ここね / Kokone ランディングページ" loading="lazy" decoding="async"></div>
      <div class="landingInfo">
        <p class="category">Landing Page / iOS + AI</p>
        <h3>ここね / Kokone</h3>
        <p class="desc">声の日記アプリ「ここね / Kokone」の製品LP。サービスのコンセプト、機能、利用イメージ、アプリへの導線を1ページで設計・実装。</p>
        <span class="landingLink">View live site ↗</span>
      </div>
    </a>
<a class="landingCard" href="https://yamago.hapiveri.com/" target="_blank" rel="noreferrer">
      <div class="landingShot"><img src="/assets/lp-yamago.jpg?v=20261029" alt="yamago ランディングページ" loading="lazy" decoding="async"></div>
      <div class="landingInfo">
        <p class="category">Landing Page / iOS + Apple Watch</p>
        <h3>yamago</h3>
        <p class="desc">登山GPS・オフライン地図アプリ「yamago」の製品LP。Apple Watch連携、登山記録、地図機能、アプリへの導線を1ページで設計・実装。</p>
        <span class="landingLink">View live site ↗</span>
      </div>
    </a>
<a class="landingCard" href="https://sweepline.strobofactory.net/" target="_blank" rel="noreferrer">
      <div class="landingShot"><img src="/assets/lp-sweepline.jpg?v=20261008" alt="Sweepline for Mac ランディングページ" loading="lazy" decoding="async"></div>
      <div class="landingInfo">
        <p class="category">Landing Page / macOS Utility</p>
        <h3>Sweepline for Mac</h3>
        <p class="desc">Macの空き容量を増やすSweepline for Macの製品LP。機能、安心設計、FAQ、購入導線までを1ページで設計・実装。</p>
        <span class="landingLink">View live site ↗</span>
      </div>
    </a>
<a class="landingCard" href="https://pkpassport.strobofactory.net/" target="_blank" rel="noreferrer">
      <div class="landingShot"><img src="/assets/lp-pkpassport.jpg?v=20261008" alt="PKPassport for Mac ランディングページ" loading="lazy" decoding="async"></div>
      <div class="landingInfo">
        <p class="category">Landing Page / macOS Utility</p>
        <h3>PKPassport for Mac</h3>
        <p class="desc">MacからWindowsへ送るZIPの互換性課題を解決するPKPassport for Macの製品LP。課題提示、機能、価格、購入導線までを設計・実装。</p>
        <span class="landingLink">View live site ↗</span>
      </div>
    </a>
  </div>
</section>`;

    const systemsSection = /<section class="systems" id="systems">[\s\S]*?<\/section>/;
    if (!systemsSection.test(html)) throw new Error('systems section not found');
    html = html.replace(systemsSection, section => section.replace('</section>', extraCases + '\n</section>'));

    if (!html.includes('</main>')) throw new Error('main marker not found');
    html = html.replace('</main>', lpSection + '\n</main>');

    const responsiveCss = `
<style id="products-responsive-v2">
html,body{max-width:100%;overflow-x:hidden}
img{max-width:100%}
.landingPages{max-width:1440px;margin:0 auto;padding:0 42px 110px}
.landingHead{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;margin-bottom:36px}
.landingGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}
.landingCard{display:block;border-top:1px solid var(--ink);border-bottom:1px solid var(--line);padding:22px 0 28px;transition:background .2s ease}
.landingCard:hover{background:var(--soft)}
.landingShot{aspect-ratio:16/10;overflow:hidden;border:1px solid var(--line);background:#f5f7f8}
.landingShot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center}
.landingInfo{padding:22px 2px 0}
.landingInfo h3{font-size:30px;line-height:1.08;letter-spacing:-.04em;margin:0 0 12px}
.landingInfo .desc{max-width:none}
.landingLink{display:inline-block;margin-top:18px;font-size:10px;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid var(--accent);padding-bottom:4px}
.websitePages .landingGrid{align-items:start}
.websiteCard{cursor:default}
.websiteCardLink{display:block}
.websiteDetails{margin-top:28px;padding-top:24px;border-top:1px solid var(--line)}
.websiteDetails p{font-size:13px;line-height:1.85;color:#475158;margin:0 0 16px}
.websiteDetails p:last-child{margin-bottom:0}
.websiteMeta{margin-top:24px}
.websiteMeta strong{font-size:13px}
.websiteMeta span{font-size:8px;line-height:1.45}
.websiteStack{margin-top:0;padding-top:18px}
.learningThumb{background:#f5f7f8}
.learningThumb img{object-fit:contain!important;background:#f5f7f8}
@media(max-width:900px){
  .topbar{height:auto;min-height:72px;padding:16px 24px;gap:18px;align-items:flex-start;flex-wrap:wrap}
  .topbar nav{width:100%;gap:20px;overflow-x:auto;white-space:nowrap;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .topbar nav::-webkit-scrollbar{display:none}
  .topbar nav a{padding:8px 0 7px;flex:0 0 auto}
  .langSwitch{flex:0 0 auto}
  .hero{min-height:auto;padding:68px 24px 0}
  .heroCopy{width:100%;max-width:none}
  .hero h1{font-size:clamp(72px,14vw,118px);line-height:.82}
  .heroVisual{position:relative;right:auto;bottom:auto;width:112%;height:auto;margin:22px -6% 0;justify-content:center}
  .heroVisual img{width:100%;transform:none}
  .products,.systems,.landingPages{padding-left:24px;padding-right:24px}
  .landingGrid{gap:20px}
  .grid{grid-template-columns:1fr}
  .card,.card:nth-child(odd),.card:nth-child(even){padding:32px 0;border-right:0}
  .caseStudy{grid-template-columns:1fr;gap:30px}
  .caseBody{grid-template-columns:1fr}
  .caseBody .caseWide,.caseMeta,.caseStack{grid-column:auto}
}
@media(max-width:640px){
  .topbar{padding:14px 18px;gap:12px}
  .brand{font-size:12px;letter-spacing:.11em;max-width:100%}
  .topbar nav{gap:15px;font-size:10px}
  .langSwitch button{font-size:10px;padding:5px 2px}
  .hero{padding:46px 18px 0}
  .eyebrow,.kicker{font-size:9px;letter-spacing:.16em}
  .hero h1{font-size:clamp(54px,18vw,76px);margin:21px 0 25px;letter-spacing:-.065em}
  .lead{font-size:14px;line-height:1.72}
  .heroMeta{display:grid;grid-template-columns:1fr 1fr;gap:16px 20px;margin-top:28px;padding-top:18px}
  .heroStat:last-child{grid-column:1/-1}
  .heroVisual{width:124%;margin:12px -12% 0}
  .products{padding:0 18px 70px}
  .landingPages{padding:0 18px 70px}
  .landingGrid{grid-template-columns:1fr;gap:24px}
  .landingHead{margin-bottom:24px}
  .landingInfo h3{font-size:26px}
  .websiteDetails{margin-top:22px;padding-top:20px}
  .websiteDetails p{font-size:12.5px;line-height:1.75}
  .websiteMeta{grid-template-columns:1fr;gap:12px}
  .websiteMeta>div:last-child{grid-column:auto}
  .systems{padding:54px 18px 70px}
  .sectionHead,.systemsHead{margin-bottom:28px}
  h2{font-size:clamp(38px,13vw,58px);overflow-wrap:anywhere}
  .filters{width:100%;gap:12px 16px;justify-content:flex-start}
  .filters button{font-size:10px}
  .card{grid-template-columns:96px minmax(0,1fr);gap:18px;min-height:0}
  .appIcon{width:88px;height:88px;flex-basis:88px;border-radius:21px}
  .cardTop{gap:12px}
  .card h3{font-size:21px;padding-right:18px;overflow-wrap:anywhere}
  .desc{font-size:12px;line-height:1.65}
  .status{font-size:8px}
  .stack{display:none}
  .cardFoot{right:0;top:22px}
  .caseStudy{padding:32px 0 38px;gap:22px}
  .caseVisual{margin:0;border-left:0;border-right:0}
  .caseVisual img{width:100%;height:auto;aspect-ratio:auto!important;object-fit:contain!important}
  .caseIntro h3{font-size:30px;overflow-wrap:anywhere}
  .caseBody{gap:18px}
  .caseBody p{font-size:13px;line-height:1.75}
  .caseMeta{grid-template-columns:1fr;gap:14px}
  .caseMeta>div:last-child{grid-column:auto}
  .caseStack{gap:7px 12px}
  footer{padding:30px 18px 40px;grid-template-columns:1fr;gap:16px}
}
@media(max-width:420px){
  .topbar nav a[href*="strobofactory.net"]{display:none}
  .hero h1{font-size:52px}
  .heroMeta{grid-template-columns:1fr 1fr}
  .card{grid-template-columns:78px minmax(0,1fr);gap:14px}
  .appIcon{width:72px;height:72px;flex-basis:72px;border-radius:18px}
  .card h3{font-size:19px}
  .desc{font-size:11.5px}
  .caseIntro h3{font-size:27px}
}
</style>`;
    html = html.replace('</head>', responsiveCss + '</head>');
    html = html.replace('</body>', '<script src="/products-i18n.js"></script><script src="/products-i18n-long.js"></script><script src="/products-lang-ui.js"></script></body>');

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
    res.status(200).send(html);
  } catch (error) {
    res.status(500).send('site unavailable');
  }
};
