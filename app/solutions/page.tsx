import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/container'
export const metadata: Metadata = {title:'Business Solutions | Ahrok LLC',description:'Custom software, workflow automation and operations improvement for small businesses and education.'}
const services=[
 ['Custom software','Replace fragmented tools with focused software built around your team.','Web applications · Mobile apps · Customer portals · Administrative dashboards'],
 ['Workflow automation','Reduce duplicate entry, manual handoffs and routine follow-ups.','Integrations · Notifications · Reporting · Process automation'],
 ['Operations improvement','Identify bottlenecks and prioritize improvements before investing in technology.','Process mapping · Requirements · Lean implementation · Performance measurement']
]
export default function SolutionsPage(){return <main><Container><div style={{padding:'clamp(48px,8vw,96px) 0'}}>
 <p style={{color:'var(--ahrok-accent)',fontWeight:700,letterSpacing:'.1em',fontSize:12}}>BUSINESS SOLUTIONS</p>
 <h1 style={{fontSize:'clamp(36px,6vw,64px)',lineHeight:1.1,letterSpacing:'-.04em',margin:'18px 0'}}>Better workflows.<br/>Less unnecessary complexity.</h1>
 <p style={{maxWidth:700,fontSize:20,lineHeight:1.6,color:'var(--fgColor-muted)'}}>Technology should solve a measurable operational problem. Ahrok helps businesses and educational organizations evaluate, design and implement focused digital solutions.</p>
 <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:18,margin:'40px 0'}}>{services.map(([name,body,examples])=><article key={name} style={{padding:26,border:'1px solid var(--borderColor-default)',borderRadius:16}}><h2 style={{fontSize:23,marginBottom:14}}>{name}</h2><p style={{lineHeight:1.6,color:'var(--fgColor-muted)'}}>{body}</p><p style={{marginTop:22,lineHeight:1.6,fontSize:14,color:'var(--ahrok-accent)'}}>{examples}</p></article>)}</div>
 <h2 style={{fontSize:30,marginBottom:18}}>How we approach a project</h2><ol style={{paddingLeft:22,lineHeight:2,color:'var(--fgColor-muted)'}}><li>Understand the current workflow and desired outcome.</li><li>Define scope, priorities and implementation constraints.</li><li>Build and validate a focused solution.</li><li>Review results and identify useful improvements.</li></ol>
 <Link href="/contact" style={{display:'inline-block',marginTop:32,padding:'14px 22px',borderRadius:9,background:'#b8541a',color:'#fff',textDecoration:'none',fontWeight:600}}>Discuss your project →</Link>
 </div></Container></main>}
