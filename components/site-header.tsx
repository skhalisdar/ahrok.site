'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
const links=[['/','Home'],['/products','Products'],['/solutions','Solutions'],['/about','About'],['/contact','Contact']]
export function SiteHeader(){
 const path=usePathname()
 return <header style={{position:'sticky',top:0,zIndex:100,background:'var(--bgColor-default)',borderBottom:'1px solid var(--borderColor-default)'}}>
 <nav aria-label="Main navigation" style={{maxWidth:1120,margin:'auto',padding:'12px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'12px 24px'}}>
 <Link href="/" style={{display:'flex',alignItems:'center',gap:8,color:'var(--fgColor-default)',textDecoration:'none',fontWeight:700}}><img src="/brand/ahrok-logo.png" width={30} height={30} alt="" />Ahrok LLC</Link>
 <div style={{display:'flex',flexWrap:'wrap',gap:'8px 18px',alignItems:'center'}}>{links.map(([href,label])=>{const active=href==='/'?path==='/':path.startsWith(href);return <Link key={href} href={href} aria-current={active?'page':undefined} style={{fontSize:14,padding:'8px 0',color:active?'var(--ahrok-accent)':'var(--fgColor-default)',fontWeight:active?700:400,textDecoration:'none'}}>{label}</Link>})}</div>
 <Link href="/contact" style={{background:'#b8541a',color:'#fff',padding:'10px 15px',borderRadius:8,textDecoration:'none',fontSize:14,fontWeight:600}}>Discuss a project</Link>
 </nav></header>
}
