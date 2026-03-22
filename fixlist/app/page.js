'use client'
import { useState } from 'react'

const S = {
  // Layout
  nav: { display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 48px', height:64, borderBottom:'1px solid #f0f0f0', background:'#fff', position:'sticky', top:0, zIndex:100 },
  navMobile: { padding:'0 20px' },
  logo: { display:'flex', alignItems:'center', gap:8 },
  logoMark: { width:32, height:32, background:'#1D9E75', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:16, color:'#fff' },
  logoText: { fontSize:18, fontWeight:700, color:'#111', letterSpacing:'-.02em' },
  logoSpan: { color:'#1D9E75' },
  navLinks: { display:'flex', alignItems:'center', gap:32, fontSize:14, color:'#555' },
  navCta: { padding:'8px 18px', background:'#1D9E75', borderRadius:8, fontSize:14, fontWeight:600, color:'#fff', cursor:'pointer', border:'none', textDecoration:'none', display:'inline-block' },

  // Sections
  section: { padding:'80px 48px' },
  sectionNarrow: { maxWidth:720, margin:'0 auto' },
  sectionWide: { maxWidth:1080, margin:'0 auto' },
  sectionCenter: { textAlign:'center' },

  // Hero
  eyebrow: { display:'inline-block', background:'#E1F5EE', color:'#0F6E56', fontSize:13, fontWeight:600, padding:'5px 14px', borderRadius:20, marginBottom:24, border:'1px solid #9FE1CB' },
  h1: { fontSize:'clamp(36px, 5vw, 60px)', fontWeight:800, lineHeight:1.1, letterSpacing:'-.03em', marginBottom:20, color:'#111' },
  h1Span: { color:'#1D9E75' },
  heroSub: { fontSize:18, color:'#555', lineHeight:1.7, maxWidth:560, margin:'0 auto 36px' },
  ctaRow: { display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap', alignItems:'center' },
  ctaPrimary: { padding:'14px 28px', background:'#1D9E75', borderRadius:10, fontSize:16, fontWeight:700, color:'#fff', cursor:'pointer', border:'none', textDecoration:'none', display:'inline-block' },
  ctaSecondary: { padding:'14px 28px', background:'#fff', borderRadius:10, fontSize:16, fontWeight:600, color:'#111', cursor:'pointer', border:'1px solid #e0e0e0', textDecoration:'none', display:'inline-block' },
  heroNote: { marginTop:14, fontSize:13, color:'#999' },

  // Stats
  statsRow: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:1, background:'#f0f0f0', border:'1px solid #f0f0f0', borderRadius:12, overflow:'hidden', maxWidth:640, margin:'0 auto' },
  statCell: { background:'#fff', padding:'20px 24px', textAlign:'center' },
  statNum: { fontSize:32, fontWeight:800, color:'#1D9E75', letterSpacing:'-.02em', lineHeight:1 },
  statLabel: { fontSize:13, color:'#777', marginTop:4 },

  // Before/After
  baGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:0, border:'1px solid #e8e8e8', borderRadius:12, overflow:'hidden' },
  baCol: { padding:24 },
  baColLeft: { borderRight:'1px solid #e8e8e8' },
  baHead: { fontSize:12, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:16, display:'flex', alignItems:'center', gap:6 },
  baDot: { width:8, height:8, borderRadius:'50%' },
  baRow: { display:'flex', alignItems:'flex-start', gap:10, marginBottom:12, fontSize:14 },
  baRowDot: { width:8, height:8, borderRadius:'50%', flexShrink:0, marginTop:5 },
  baCompany: { fontWeight:600, color:'#111', fontSize:13 },
  baDetail: { fontSize:12, color:'#888', marginTop:2 },

  // How it works
  stepsGrid: { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 },
  stepCard: { padding:24, borderRadius:12, border:'1px solid #f0f0f0' },
  stepNum: { width:36, height:36, borderRadius:10, background:'#E1F5EE', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:16, color:'#1D9E75', marginBottom:16 },
  stepTitle: { fontSize:16, fontWeight:700, color:'#111', marginBottom:8 },
  stepDesc: { fontSize:14, color:'#666', lineHeight:1.6 },

  // Features
  featGrid: { display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:24 },
  featCard: { padding:24, borderRadius:12, border:'1px solid #f0f0f0', display:'flex', gap:16 },
  featIcon: { width:40, height:40, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 },
  featTitle: { fontSize:15, fontWeight:700, color:'#111', marginBottom:6 },
  featDesc: { fontSize:14, color:'#666', lineHeight:1.6 },

  // Pricing
  pricingGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, maxWidth:680, margin:'0 auto' },
  pricingCard: { padding:28, borderRadius:16, border:'1px solid #e8e8e8', display:'flex', flexDirection:'column' },
  pricingCardFeatured: { border:'2px solid #1D9E75' },
  pricingBadge: { display:'inline-block', background:'#1D9E75', color:'#fff', fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20, marginBottom:16, letterSpacing:'.04em' },
  pricingName: { fontSize:13, fontWeight:700, color:'#888', letterSpacing:'.06em', textTransform:'uppercase', marginBottom:8 },
  pricingPrice: { fontSize:48, fontWeight:800, color:'#111', lineHeight:1, letterSpacing:'-.03em', marginBottom:4 },
  pricingPer: { fontSize:16, fontWeight:400, color:'#888' },
  pricingDesc: { fontSize:14, color:'#777', marginBottom:24, lineHeight:1.5 },
  pricingFeatures: { flex:1, display:'flex', flexDirection:'column', gap:10, marginBottom:24 },
  pricingFeat: { display:'flex', alignItems:'flex-start', gap:10, fontSize:14, color:'#555' },
  pricingCheck: { color:'#1D9E75', flexShrink:0, fontWeight:700, marginTop:1 },
  pricingLock: { color:'#ccc', flexShrink:0, marginTop:1 },
  pricingBtn: { padding:'12px', borderRadius:10, fontSize:15, fontWeight:700, cursor:'pointer', border:'none', textAlign:'center', textDecoration:'none', display:'block' },
  pricingBtnPrimary: { background:'#1D9E75', color:'#fff' },
  pricingBtnSecondary: { background:'#f5f5f5', color:'#111' },

  // FAQ
  faqItem: { borderBottom:'1px solid #f0f0f0', padding:'20px 0' },
  faqQ: { fontSize:16, fontWeight:600, color:'#111', marginBottom:8, cursor:'pointer', display:'flex', justifyContent:'space-between', alignItems:'center' },
  faqA: { fontSize:14, color:'#666', lineHeight:1.7 },

  // Footer
  footer: { borderTop:'1px solid #f0f0f0', padding:'32px 48px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16 },
  footerLogo: { fontSize:16, fontWeight:700, color:'#111' },
  footerLinks: { display:'flex', gap:24, fontSize:13, color:'#888' },
  footerCopy: { fontSize:12, color:'#bbb' },

  // Shared
  sectionLabel: { fontSize:12, fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'#1D9E75', marginBottom:12 },
  h2: { fontSize:'clamp(26px, 4vw, 40px)', fontWeight:800, letterSpacing:'-.02em', color:'#111', marginBottom:16, lineHeight:1.15 },
  h2Sub: { fontSize:16, color:'#666', lineHeight:1.7, maxWidth:520, margin:'0 auto 48px' },
  divider: { height:1, background:'#f5f5f5', margin:'0 48px' },
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior:'smooth' })
}

function EmailCTA({ label = 'Get early access →', style = {} }) {
  const [sent, setSent] = useState(false)
  const [email, setEmail] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!email) return
    window.location.href = `mailto:hello@getfixlist.com?subject=Early access request&body=Hi, I'd like early access to Fixlist. My email is: ${email}`
    setSent(true)
  }

  if (sent) return <div style={{ fontSize:14, color:'#1D9E75', fontWeight:600, padding:'12px 0' }}>✓ Opening your email client — send that message and we'll be in touch within 24 hours.</div>

  return (
    <form onSubmit={submit} style={{ display:'flex', gap:8, flexWrap:'wrap', justifyContent:'center', ...style }}>
      <input
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        style={{ padding:'12px 16px', borderRadius:10, border:'1px solid #e0e0e0', fontSize:14, width:240, outline:'none', fontFamily:'inherit' }}
      />
      <button type="submit" style={{ ...S.ctaPrimary, padding:'12px 20px', fontSize:14 }}>{label}</button>
    </form>
  )
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null)

  const faqs = [
    { q: 'What file format do I upload?', a: 'Any CSV or Excel file exported from Salesforce, HubSpot, or any CRM. As long as it has columns for email and/or phone, Fixlist can verify it.' },
    { q: 'How long does verification take?', a: 'Most lists come back in under 5 minutes. A list of 500 records typically takes 2–3 minutes.' },
    { q: 'What makes something yellow vs red?', a: 'Red means we confirmed the data is bad — email bounced, number disconnected. Yellow means we couldn\'t fully confirm it one way or the other — the mail server didn\'t respond, or the phone is active but registered differently. The $100 Pro plan has AI that resolves yellow records automatically.' },
    { q: 'Can I import the cleaned file back into Salesforce?', a: 'Yes. The output is a standard CSV formatted for Salesforce import, with a status column added. Green records are ready to go. You decide what to do with yellow and red.' },
    { q: 'Does Fixlist store my contact data?', a: 'No. Your CSV is processed and immediately deleted from our servers. We never store, sell, or use your contact data.' },
    { q: 'What\'s the difference between the $30 and $100 plan?', a: 'The $30 Starter plan flags bad data and tells you why. You fix it manually. The $100 Pro plan has AI that automatically resolves yellow and red records — finding who replaced a contact, correcting email patterns, locating missing phone numbers — and runs a monthly re-check on your data automatically.' },
  ]

  return (
    <>
      {/* NAV */}
      <nav style={S.nav}>
        <div style={S.logo}>
          <div style={S.logoMark}>F</div>
          <div style={S.logoText}>Fix<span style={S.logoSpan}>list</span></div>
        </div>
        <div style={S.navLinks}>
          <span style={{ cursor:'pointer' }} onClick={() => scrollTo('how')}>How it works</span>
          <span style={{ cursor:'pointer' }} onClick={() => scrollTo('pricing')}>Pricing</span>
          <span style={{ cursor:'pointer' }} onClick={() => scrollTo('faq')}>FAQ</span>
        </div>
        <a href="mailto:hello@getfixlist.com?subject=Early access" style={S.navCta}>Get early access</a>
      </nav>

      {/* HERO */}
      <section style={{ ...S.section, paddingTop:96, paddingBottom:80, textAlign:'center', background:'#fff' }}>
        <div style={S.sectionNarrow}>
          <div style={S.eyebrow}>Data verification for sales teams</div>
          <h1 style={S.h1}>
            Your CRM data is<br />
            <span style={S.h1Span}>probably wrong.</span>
          </h1>
          <p style={S.heroSub}>
            Bad emails. Disconnected numbers. Contacts who left 8 months ago. Fixlist verifies your Salesforce export and flags every bad record — before your reps waste another hour on dead leads.
          </p>
          <div style={S.ctaRow}>
            <EmailCTA label="Get early access — free trial →" />
          </div>
          <div style={S.heroNote}>No credit card required · First 10 customers get 30 days free</div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding:'0 48px 80px', background:'#fff' }}>
        <div style={{ ...S.statsRow, gridTemplateColumns:'repeat(3,1fr)' }}>
          <div style={S.statCell}>
            <div style={S.statNum}>27%</div>
            <div style={S.statLabel}>of a rep's day lost to bad data</div>
          </div>
          <div style={S.statCell}>
            <div style={S.statNum}>$3.1T</div>
            <div style={S.statLabel}>annual cost of bad data in the US</div>
          </div>
          <div style={S.statCell}>
            <div style={S.statNum}>62%</div>
            <div style={S.statLabel}>of CRM data degrades every year</div>
          </div>
        </div>
      </section>

      <div style={S.divider} />

      {/* BEFORE / AFTER */}
      <section style={{ ...S.section, background:'#fff' }}>
        <div style={S.sectionWide}>
          <div style={{ ...S.sectionCenter, marginBottom:48 }}>
            <div style={S.sectionLabel}>The problem</div>
            <h2 style={S.h2}>What your Salesforce export actually looks like</h2>
            <p style={{ ...S.h2Sub, marginBottom:0 }}>Upload your list. Get back the truth.</p>
          </div>
          <div style={S.baGrid}>
            <div style={{ ...S.baCol, ...S.baColLeft, background:'#fff9f9' }}>
              <div style={{ ...S.baHead, color:'#A32D2D' }}>
                <div style={{ ...S.baDot, background:'#A32D2D' }}></div>
                Before Fixlist
              </div>
              {[
                { company:'NovaTech Corp', name:'James Park — CRO', detail:'j.park@novatech.co · +1 646 555 0034', issue:'Left company 8 months ago' },
                { company:'Apex Solutions', name:'Sarah Torres — Dir. RevOps', detail:'storres@apex.com · +1 415 555 0091', issue:'Email server unresponsive' },
                { company:'Skybridge Co', name:'Rob Mills — Sales Dir.', detail:'r.mills@skybridge.com', issue:'Company rebranded, domain changed' },
                { company:'Cloudform Inc', name:'Dana Williams — VP Sales', detail:'d.williams@cloudform.io', issue:'No phone number on record' },
              ].map((r, i) => (
                <div key={i} style={S.baRow}>
                  <div style={{ ...S.baRowDot, background:'#E24B4A' }}></div>
                  <div>
                    <div style={S.baCompany}>{r.company}</div>
                    <div style={{ ...S.baDetail, color:'#444' }}>{r.name}</div>
                    <div style={S.baDetail}>{r.detail}</div>
                    <div style={{ ...S.baDetail, color:'#A32D2D', fontWeight:500 }}>{r.issue}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ ...S.baCol, background:'#f9fef9' }}>
              <div style={{ ...S.baHead, color:'#27500A' }}>
                <div style={{ ...S.baDot, background:'#3B6D11' }}></div>
                After Fixlist Pro
              </div>
              {[
                { company:'NovaTech Corp', name:'Lisa Zhao — CRO', detail:'l.zhao@novatech.co · +1 646 555 0178', fix:'AI found replacement contact' },
                { company:'Apex Solutions', name:'Sarah Torres — Dir. RevOps', detail:'storres@apex.com · +1 415 555 0091', fix:'Email pattern confirmed' },
                { company:'Skybridge Co', name:'Rob Mills — Sales Dir.', detail:'r.mills@skybridge.io', fix:'New domain located and verified' },
                { company:'Cloudform Inc', name:'Dana Williams — VP Sales', detail:'d.williams@cloudform.io · +1 737 555 0043', fix:'Phone found via company directory' },
              ].map((r, i) => (
                <div key={i} style={S.baRow}>
                  <div style={{ ...S.baRowDot, background:'#3B6D11' }}></div>
                  <div>
                    <div style={S.baCompany}>{r.company}</div>
                    <div style={{ ...S.baDetail, color:'#444' }}>{r.name}</div>
                    <div style={S.baDetail}>{r.detail}</div>
                    <div style={{ ...S.baDetail, color:'#27500A', fontWeight:500 }}>✓ {r.fix}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div style={S.divider} />

      {/* HOW IT WORKS */}
      <section style={{ ...S.section, background:'#fafafa' }} id="how">
        <div style={S.sectionWide}>
          <div style={{ ...S.sectionCenter, marginBottom:48 }}>
            <div style={S.sectionLabel}>How it works</div>
            <h2 style={S.h2}>Three steps. Five minutes.</h2>
          </div>
          <div style={S.stepsGrid}>
            {[
              { n:'1', title:'Export from Salesforce', desc:'Run any contact or lead report in Salesforce and download it as a CSV. Takes 60 seconds.' },
              { n:'2', title:'Upload to Fixlist', desc:'Drop your CSV into Fixlist. We verify every email address, phone number, and contact against live data sources.' },
              { n:'3', title:'Download your clean list', desc:'Every record is flagged green, yellow, or red with a clear reason. Download the verified sheet, fix or delete the bad records, re-import to Salesforce.' },
            ].map((s, i) => (
              <div key={i} style={S.stepCard}>
                <div style={S.stepNum}>{s.n}</div>
                <div style={S.stepTitle}>{s.title}</div>
                <div style={S.stepDesc}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={S.divider} />

      {/* FEATURES */}
      <section style={{ ...S.section, background:'#fff' }}>
        <div style={S.sectionWide}>
          <div style={{ ...S.sectionCenter, marginBottom:48 }}>
            <div style={S.sectionLabel}>What we verify</div>
            <h2 style={S.h2}>Every data point that matters</h2>
          </div>
          <div style={S.featGrid}>
            {[
              { icon:'✉', bg:'#E1F5EE', title:'Email verification', desc:'We ping the mail server directly to confirm the address exists and can receive email — before your domain reputation takes a hit from bounces.' },
              { icon:'📞', bg:'#EAF3DE', title:'Phone verification', desc:'Every phone number checked against carrier data. Active, inactive, or invalid — you\'ll know before your reps pick up the phone.' },
              { icon:'👤', bg:'#E6F1FB', title:'Contact status', desc:'We flag contacts who likely left their company based on inactivity signals and cross-reference against public data.' },
              { icon:'🏢', bg:'#FAEEDA', title:'Company data', desc:'Email domain mismatches, company rebrands, and domain changes caught automatically. The right company, the right email, every time.' },
              { icon:'✦', bg:'#EEEDFE', title:'AI auto-fix (Pro)', desc:'On the $100 plan, our AI resolves every yellow and red record automatically — finding replacements, correcting domains, locating missing phones.' },
              { icon:'🔄', bg:'#E1F5EE', title:'Monthly re-check (Pro)', desc:'Data goes stale. The Pro plan re-verifies your last upload every month and emails you a summary of what changed.' },
            ].map((f, i) => (
              <div key={i} style={S.featCard}>
                <div style={{ ...S.featIcon, background:f.bg }}>{f.icon}</div>
                <div>
                  <div style={S.featTitle}>{f.title}</div>
                  <div style={S.featDesc}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={S.divider} />

      {/* PRICING */}
      <section style={{ ...S.section, background:'#fafafa' }} id="pricing">
        <div style={S.sectionWide}>
          <div style={{ ...S.sectionCenter, marginBottom:48 }}>
            <div style={S.sectionLabel}>Pricing</div>
            <h2 style={S.h2}>Simple. No surprises.</h2>
            <p style={{ ...S.h2Sub, marginBottom:0 }}>Start free. Upgrade when you're ready.</p>
          </div>
          <div style={S.pricingGrid}>
            <div style={{ ...S.pricingCard }}>
              <div style={S.pricingName}>Starter</div>
              <div style={{ marginBottom:6 }}>
                <span style={S.pricingPrice}>$30</span>
                <span style={S.pricingPer}>/mo</span>
              </div>
              <div style={S.pricingDesc}>For sales reps and small teams who need clean data without the manual hunting.</div>
              <div style={S.pricingFeatures}>
                {[
                  ['500 records / month', true],
                  ['Email verification', true],
                  ['Phone verification', true],
                  ['Green / yellow / red flagging', true],
                  ['CSV export', true],
                  ['AI auto-fix', false],
                  ['Monthly maintenance checks', false],
                ].map(([f, has], i) => (
                  <div key={i} style={S.pricingFeat}>
                    <span style={has ? S.pricingCheck : S.pricingLock}>{has ? '✓' : '—'}</span>
                    <span style={has ? {} : { color:'#bbb' }}>{f}</span>
                  </div>
                ))}
              </div>
              <a href="mailto:hello@getfixlist.com?subject=Starter plan - early access&body=Hi, I'd like early access to the Fixlist Starter plan ($30/mo)." style={{ ...S.pricingBtn, ...S.pricingBtnSecondary }}>Get Starter →</a>
            </div>

            <div style={{ ...S.pricingCard, ...S.pricingCardFeatured }}>
              <div style={S.pricingBadge}>Most popular</div>
              <div style={S.pricingName}>Pro</div>
              <div style={{ marginBottom:6 }}>
                <span style={S.pricingPrice}>$100</span>
                <span style={S.pricingPer}>/mo</span>
              </div>
              <div style={S.pricingDesc}>For sales ops teams who want bad data fixed automatically — not just flagged.</div>
              <div style={S.pricingFeatures}>
                {[
                  ['Unlimited records', true],
                  ['Email verification', true],
                  ['Phone verification', true],
                  ['Green / yellow / red flagging', true],
                  ['CSV export', true],
                  ['AI auto-fix (Fix Data button)', true],
                  ['Monthly maintenance checks', true],
                ].map(([f, has], i) => (
                  <div key={i} style={S.pricingFeat}>
                    <span style={S.pricingCheck}>✓</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <a href="mailto:hello@getfixlist.com?subject=Pro plan - early access&body=Hi, I'd like early access to the Fixlist Pro plan ($100/mo)." style={{ ...S.pricingBtn, ...S.pricingBtnPrimary }}>Get Pro →</a>
            </div>
          </div>
          <div style={{ textAlign:'center', marginTop:32, fontSize:13, color:'#999' }}>
            First 10 customers get 30 days free on any plan · Cancel anytime · No contracts
          </div>
        </div>
      </section>

      <div style={S.divider} />

      {/* FAQ */}
      <section style={{ ...S.section, background:'#fff' }} id="faq">
        <div style={{ maxWidth:640, margin:'0 auto' }}>
          <div style={{ ...S.sectionCenter, marginBottom:40 }}>
            <div style={S.sectionLabel}>FAQ</div>
            <h2 style={S.h2}>Common questions</h2>
          </div>
          {faqs.map((f, i) => (
            <div key={i} style={S.faqItem}>
              <div style={S.faqQ} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span>{f.q}</span>
                <span style={{ color:'#1D9E75', fontSize:18, fontWeight:400 }}>{openFaq === i ? '−' : '+'}</span>
              </div>
              {openFaq === i && <div style={S.faqA}>{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      <div style={S.divider} />

      {/* BOTTOM CTA */}
      <section style={{ ...S.section, background:'#f9fef9', textAlign:'center' }}>
        <div style={S.sectionNarrow}>
          <h2 style={{ ...S.h2, marginBottom:12 }}>Ready to stop calling wrong numbers?</h2>
          <p style={{ fontSize:16, color:'#666', marginBottom:32, lineHeight:1.7 }}>
            Upload your Salesforce export. Get back a clean, verified list in minutes. First 10 customers get 30 days free.
          </p>
          <EmailCTA label="Get early access free →" />
          <div style={{ marginTop:12, fontSize:13, color:'#999' }}>No credit card · Setup in 2 minutes · Cancel anytime</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={S.footer}>
        <div style={S.footerLogo}>Fix<span style={S.logoSpan}>list</span></div>
        <div style={S.footerLinks}>
          <a href="mailto:hello@getfixlist.com" style={{ color:'#888', textDecoration:'none' }}>hello@getfixlist.com</a>
          <span onClick={() => scrollTo('pricing')} style={{ cursor:'pointer' }}>Pricing</span>
          <span onClick={() => scrollTo('faq')} style={{ cursor:'pointer' }}>FAQ</span>
        </div>
        <div style={S.footerCopy}>© 2025 Fixlist. All rights reserved.</div>
      </footer>
    </>
  )
}
