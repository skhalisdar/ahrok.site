import Link from 'next/link'
import { Container } from '@/components/container'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

const services = [
  ['01', 'Custom software', 'Web and mobile applications built around your actual workflow, not a generic template.'],
  ['02', 'Workflow automation', 'Reduce repetitive data entry, handoffs and administrative work with focused integrations.'],
  ['03', 'Operations improvement', 'Identify process bottlenecks and prioritize practical, cost-conscious digital improvements.'],
]
const button = { display: 'inline-block', padding: '13px 20px', borderRadius: 9, fontWeight: 600, textDecoration: 'none' } as const
const primary = { ...button, background: '#b8541a', color: '#fff' }
const secondary = { ...button, border: '1px solid var(--borderColor-default)', color: 'var(--fgColor-default)' }
const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 18 }
const tile = { border: '1px solid var(--borderColor-default)', borderRadius: 16, padding: 24, background: 'var(--bgColor-default)' }
const heading = { fontSize: 'clamp(26px, 4vw, 38px)', letterSpacing: '-0.035em', lineHeight: 1.15, marginBottom: 14 }
const copy = { color: 'var(--fgColor-muted)', lineHeight: 1.65, fontSize: 16 }
export default function HomePage() {
  const featured = products.filter(p => ['fieldrelay','zeroanx','nycmc-yard-sale'].includes(p.slug))
  return (
    <main>
      <section style={{ background: 'radial-gradient(ellipse at 85% 0%, rgba(232,112,42,.16), transparent 55%)', borderBottom: '1px solid var(--borderColor-default)' }}>
        <Container>
          <div style={{ padding: 'clamp(60px, 10vw, 120px) 0' }}>
            <div style={{ color: 'var(--ahrok-accent)', fontSize: 12, fontWeight: 700, letterSpacing: '.14em', marginBottom: 24 }}>INDEPENDENT TECHNOLOGY &amp; SOLUTIONS COMPANY</div>
            <h1 style={{ fontSize: 'clamp(42px, 7vw, 78px)', lineHeight: 1.04, letterSpacing: '-.055em', maxWidth: 900, fontWeight: 650 }}>Simplify operations.<br/>Build smarter.<br/><span style={{color:'var(--ahrok-accent)'}}>Move forward.</span></h1>
            <p style={{ ...copy, fontSize: 'clamp(17px, 2vw, 21px)', maxWidth: 700, margin: '24px 0 30px' }}>Ahrok LLC builds practical software, workflow automation and custom digital solutions for small businesses and educational organizations.</p>
            <div style={{display:'flex', flexWrap:'wrap', gap:12}}><Link href="/products" style={primary}>Explore our products →</Link><Link href="/contact" style={secondary}>Discuss your project</Link></div>
            <p style={{...copy, fontSize:13, marginTop:28}}>Focused solutions · Lean implementation · Built around real work</p>
          </div>
        </Container>
      </section>
      <section id="products" style={{padding:'64px 0'}}>
        <Container>
          <h2 style={heading}>Software for real-world work.</h2>
          <p style={{...copy,marginBottom:26,maxWidth:700}}>Explore our product portfolio, including education administration, field coordination and everyday productivity.</p>
          <div style={{...grid,marginBottom:18}}>
            <article style={{...tile, background:'linear-gradient(145deg, var(--ahrok-accent-muted), var(--bgColor-default))'}}>
              <p style={{color:'var(--ahrok-accent)',fontSize:12,fontWeight:700,letterSpacing:'.08em'}}>EDUCATION OPERATIONS</p>
              <h3 style={{fontSize:32,margin:'12px 0'}}>Kite</h3><p style={copy}>After-school program management for attendance, staff coordination, group schedules and daily operations.</p>
              <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:22}}><Link href="/kite" style={primary}>Explore Kite →</Link><Link href="/contact" style={secondary}>Request a demo</Link></div>
            </article>
            <article style={tile}><p style={{color:'var(--ahrok-accent)',fontSize:12,fontWeight:700,letterSpacing:'.08em'}}>PERSONAL PRODUCTIVITY</p><h3 style={{fontSize:32,margin:'12px 0'}}>TapLog &amp; Adab Clock</h3><p style={copy}>Focused mobile tools for everyday recordkeeping and time awareness.</p><p style={{...copy,fontSize:13,marginTop:18}}>Contact us for availability.</p></article>
          </div>
          <div style={grid}>{featured.map(product => <ProductCard key={product.slug} product={product}/>)}</div>
          <div style={{marginTop:24}}><Link href="/products" style={secondary}>View full portfolio →</Link></div>
        </Container>
      </section>
      <section id="solutions" style={{padding:'64px 0',background:'var(--bgColor-muted)',borderTop:'1px solid var(--borderColor-default)'}}>
        <Container><h2 style={heading}>Technology that earns its place.</h2><p style={{...copy,marginBottom:26}}>Start with the operational problem. Build only what creates value.</p><div style={grid}>{services.map(([n,title,body])=><article key={n} style={tile}><span style={{color:'var(--ahrok-accent)',fontWeight:700}}>{n}</span><h3 style={{fontSize:22,margin:'12px 0'}}>{title}</h3><p style={copy}>{body}</p></article>)}</div><div style={{marginTop:28}}><Link href="/contact" style={primary}>Discuss your needs →</Link></div></Container>
      </section>
      <section style={{padding:'72px 0'}}><Container><h2 style={heading}>From operational friction to practical solutions.</h2><p style={{...copy,maxWidth:670,marginBottom:24}}>Tell us what slows your team down. We can help define a focused scope, evaluate implementation options and build a solution around your priorities.</p><Link href="/contact" style={primary}>Contact Ahrok →</Link></Container></section>
    </main>
  )
}
