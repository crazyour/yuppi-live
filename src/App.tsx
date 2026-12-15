import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUp, BadgeCheck, Check, Coins, Heart, Menu, MessageCircle, Plus, ShieldCheck, Sparkles, X } from 'lucide-react'

const character = '/assets/yuppi-characters.png'
const nav = [['選ばれる理由', '#reasons'], ['報酬について', '#rewards'], ['サポート', '#support'], ['活動スタイル', '#styles'], ['はじめるまで', '#flow'], ['よくある質問', '#faq']] as const
const supportItems = [
  { title: '配信を始めるための準備', body: 'アカウントの準備や機材のことなど、はじめる前に気になることを一緒に整理します。' },
  { title: '配信スタイルの相談', body: '得意なことや生活リズムに合わせて、自分らしい配信のスタイルを考えます。' },
  { title: '活動ペースの相談', body: '無理なく続けられる時間帯や頻度について相談できます。' },
  { title: 'SNS・発信の相談', body: 'プロフィールづくりやSNSでの発信について、基本から一緒に考えます。' },
  { title: '困ったときの相談', body: '配信中に不安なことがあれば、まずは相談してください。状況に合う対応を考えます。' },
]
const faqs = [
  { q: '未経験でも相談できますか？', a: 'はい。配信の経験がなくても、準備や活動の進め方から相談できます。' },
  { q: '報酬率はどのくらいですか？', a: '報酬率は60%からを想定しています。実際の適用条件や計算方法は、活動を始める前に個別にご案内します。' },
  { q: '顔出しが不安です。', a: '配信の見せ方やプライバシーの守り方について、始める前に相談できます。' },
  { q: '自分のペースで活動できますか？', a: '希望する活動時間やペースを伺いながら、無理のない始め方を一緒に考えます。' },
  { q: '問い合わせはどこからできますか？', a: '現在、公式の連絡先を準備しています。公開までしばらくお待ちください。' },
]

function SectionHeading({ kicker, children, align = 'center' }: { kicker: string; children: ReactNode; align?: 'center' | 'left' }) {
  return <div className={`section-heading ${align}`}><p className="kicker">{kicker}</p><h2>{children}</h2></div>
}
function Cta({ onClick, className = '' }: { onClick: () => void; className?: string }) {
  return <button className={`cta ${className}`} onClick={onClick} type="button"><MessageCircle size={19} /><span>お問い合わせ</span><span className="cta-arrow"><ArrowRight size={18} /></span></button>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [supportOpen, setSupportOpen] = useState<number | null>(null)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = () => { setMenuOpen(false); setContactOpen(true) }

  useEffect(() => {
    if (!contactOpen) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setContactOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [contactOpen])

  return <>
    <a href="#main" className="skip-link">本文へスキップ</a>
    <header className="site-header" id="top">
      <a className="logo" href="#top" aria-label="Yuppi Live ホーム"><span className="logo-mark">y</span><span className="logo-text">Yuppi Live<small>CREATOR SUPPORT</small></span></a>
      <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="メインメニュー">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<Cta onClick={openContact} className="nav-mobile-cta" /></nav>
      <Cta onClick={openContact} className="header-cta" />
      <button className="menu-button" aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title"><div className="hero-pink" /><div className="hero-blue" /><span className="spark spark-one">✦</span><span className="spark spark-two">✦</span><div className="hero-inner"><div className="hero-copy">
        <span className="hero-sticker">✦&nbsp; ライブ配信者 募集中</span>
        <h1 id="hero-title">好きな時間に、<br /><span><em>自分らしく</em>配信しよう。</span></h1>
        <p className="hero-lead">はじめてでも、もう一度でも。<br />Yuppi Liveが、あなたの「やってみたい」を応援します。</p>
        <div className="hero-plans" aria-label="報酬とサポート"><div className="hero-plan pink"><span>報酬率</span><p><strong>60</strong><b>%〜</b></p></div><div className="hero-plan blue"><span>はじめてでも安心</span><p className="plan-word">フル<br />サポート</p></div></div>
        <Cta onClick={openContact} className="hero-cta" /><p className="hero-note">まずは気になることから、気軽に。</p>
      </div><div className="hero-art"><span className="speech-note">自分のペースで<br />はじめよう ✦</span><img src={character} alt="スマートフォンを持ったYuppi Liveの配信者と、鳥と星のマスコット" /><span className="dots" /></div></div></section>
      <div className="benefit-strip"><div><Heart size={19} />未経験から相談OK</div><div><Coins size={19} />報酬率60%〜</div><div><ShieldCheck size={19} />フルサポート</div></div>

      <section className="section reasons" id="reasons"><div className="container"><SectionHeading kicker="WHY YUPPI LIVE?">Yuppi Liveが大切にすること。</SectionHeading><div className="reason-grid">
        <article className="reason-card pink"><div className="reason-top"><span>POINT <b>01</b></span><Heart /></div><h3>あなたらしく<br />続けられること</h3><p className="reason-tag">決まった形に、<br />合わせなくても大丈夫。</p><p>得意なことや生活リズムを聞きながら、無理のない活動スタイルを一緒に考えます。</p></article>
        <article className="reason-card blue"><div className="reason-top"><span>POINT <b>02</b></span><ShieldCheck /></div><h3>準備から続けるまで<br />フルサポート</h3><p className="reason-tag">「どうしたらいい？」を、<br />一人で抱えない。</p><p>配信前の準備から、活動中に気になることまで。相談しながら進められます。</p><span className="tiny-badge"><Check size={14} />はじめての方も歓迎</span></article>
        <article className="reason-card yellow"><div className="reason-top"><span>POINT <b>03</b></span><Coins /></div><h3>わかりやすい<br />報酬のご案内</h3><p className="reason-tag">条件を確認してから、<br />安心してスタート。</p><p>報酬率は<strong>60%〜</strong>。適用条件や計算方法は、活動を始める前にご案内します。</p></article>
      </div></div></section>

      <section className="section rewards" id="rewards"><div className="container"><SectionHeading kicker="REWARDS & SUPPORT">報酬も、サポートも。<br />どちらも大切に。</SectionHeading><div className="plan-grid"><article className="plan-card plan-a"><span className="plan-label">REWARD</span><div>報酬率 <strong>60<small>%〜</small></strong></div><p>活動を始める前に、報酬の条件や計算方法をわかりやすくご案内します。</p></article><article className="plan-card plan-b"><span className="plan-label">SUPPORT</span><div><strong className="support-word">フルサポート</strong></div><p>準備、配信スタイル、活動ペース。あなたに合う進め方を一緒に考えます。</p></article></div><p className="reward-note">※ 報酬率やサポート内容の詳細は、正式な募集開始時にご案内します。</p></div></section>

      <section className="section support" id="support"><div className="container support-grid"><div className="support-copy"><SectionHeading kicker="ABOUT & SUPPORT" align="left">はじめる準備も。<br />続けるための相談も。</SectionHeading><p>Yuppi Liveは、ライブ配信を始めたい方の<br />一歩をサポートするプロジェクトです。</p><p>今の状況に合う方法を、一緒に考えます。</p><div className="support-callout"><ShieldCheck /><div><b>フルサポートで、あなたらしく。</b><small>気になることから、気軽に相談してください。</small></div></div></div><div className="accordion-list">{supportItems.map((item, i) => <div className="accordion-item" key={item.title}><button aria-expanded={supportOpen === i} onClick={() => setSupportOpen(supportOpen === i ? null : i)}><span className="accordion-num">0{i + 1}</span><b>{item.title}</b><Plus className={supportOpen === i ? 'rotated' : ''} size={20} /></button>{supportOpen === i && <p>{item.body}</p>}</div>)}</div></div></section>

      <section className="section confidence"><div className="container"><SectionHeading kicker="START WITH CONFIDENCE">気になることは、<br />はじめる前に相談しよう。</SectionHeading><div className="confidence-grid"><article className="confidence-card"><div className="confidence-card-head pink"><span>◉</span><b>配信の見せ方が不安</b></div><div className="confidence-card-body"><h3>自分に合うスタイルを相談</h3><p>顔出しや配信内容など、不安なことを聞かせてください。できることを一緒に考えます。</p><span className="pill">配信スタイル</span><span className="pill">プライバシー</span></div></article><article className="confidence-card"><div className="confidence-card-head blue"><span>✦</span><b>何から始めればいい？</b></div><div className="confidence-card-body"><h3>準備から一緒に考えよう</h3><p>アカウントや機材、活動ペースなど。あなたの状況に合わせて、最初の一歩を整理します。</p></div></article></div></div></section>

      <section className="section voices" id="styles"><div className="container"><SectionHeading kicker="YOUR STYLE" align="left">あなたは、どんな配信がしたい？</SectionHeading><p className="subline">好きなことや得意なことから、活動スタイルを考えてみましょう。</p><div className="quote-grid"><article className="quote-card"><span className="quote-mark">✦</span><blockquote>おしゃべりが好き。いつもの自分で、誰かと楽しい時間を過ごしたい。</blockquote><p>トーク配信</p></article><article className="quote-card"><span className="quote-mark">✦</span><blockquote>歌や趣味を通して、自分の「好き」を届けたい。</blockquote><p>趣味・特技の配信</p></article><article className="quote-card"><span className="quote-mark">✦</span><blockquote>まずは短い時間から。自分のペースで試してみたい。</blockquote><p>マイペース配信</p></article></div></div></section>

      <section className="section flow" id="flow"><div className="container"><SectionHeading kicker="HOW TO START">あなたのペースで、<span className="yellow-underline">スタート</span></SectionHeading><p className="center-sub">最初の一歩は、気になることを聞くことから。</p><div className="flow-grid"><div><span className="flow-icon pink"><MessageCircle /></span><small>STEP 01</small><h3>お問い合わせ</h3><p>気になることや<br />希望を教えてください。</p></div><div><span className="flow-icon blue"><BadgeCheck /></span><small>STEP 02</small><h3>内容を確認</h3><p>報酬やサポートの<br />条件を確認します。</p></div><div><span className="flow-icon yellow"><Sparkles /></span><small>STEP 03</small><h3>準備して、配信へ</h3><p>納得できたら、<br />一緒に準備を始めましょう。</p></div></div></div></section>

      <section className="section faq" id="faq"><div className="container faq-grid"><div><SectionHeading kicker="QUESTIONS & ANSWERS" align="left">気になること、<br /><span className="blue-underline">ここで解決。</span></SectionHeading><p className="subline">ほかのご質問も、気軽に聞いてください。</p></div><div><div className="accordion-list faq-list">{faqs.map((item, i) => <div className="accordion-item" key={item.q}><button aria-expanded={faqOpen === i} onClick={() => setFaqOpen(faqOpen === i ? null : i)}><span className="q-icon">Q</span><b>{item.q}</b><Plus className={faqOpen === i ? 'rotated' : ''} size={20} /></button>{faqOpen === i && <p>{item.a}</p>}</div>)}</div><button className="text-action" onClick={openContact}>お問い合わせ <ArrowRight size={18} /></button></div></div></section>

      <section className="final-cta"><div className="container final-grid"><div className="final-art"><img src={character} alt="Yuppi Liveのキャラクターたち" /></div><div><p className="kicker">LET'S TALK</p><h2>自分らしい配信を<br /><strong>一緒に始めよう</strong></h2><p>まだ決めていなくても大丈夫。<br />あなたの「やってみたい」を聞かせてください。</p><Cta onClick={openContact} className="yellow-cta" /></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><a href="#top" className="footer-logo">Yuppi Live</a><p>報酬率60%〜・フルサポート</p><small>© 2026 Yuppi Live</small><a href="#top" aria-label="ページの先頭へ" className="back-top"><ArrowUp size={18} /></a></div></footer>
    {contactOpen && <div className="modal-backdrop" onMouseDown={() => setContactOpen(false)}><div className="voice-modal" role="dialog" aria-modal="true" aria-label="お問い合わせ" onMouseDown={(event) => event.stopPropagation()}><button className="modal-close" aria-label="閉じる" onClick={() => setContactOpen(false)}><X /></button><p className="kicker">CONTACT</p><h2>お問い合わせ</h2><div className="modal-quote"><span>✦</span><blockquote>公式の連絡先を準備中です。<br />公開までしばらくお待ちください。</blockquote><p>Yuppi Live</p></div><button className="modal-done" onClick={() => setContactOpen(false)}>閉じる</button></div></div>}
    <button onClick={openContact} className="mobile-fixed-cta"><MessageCircle size={19} /> お問い合わせ <ArrowRight size={20} /></button>
  </>
}
