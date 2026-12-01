'use client';
import Link from 'next/link';
import { useState } from 'react';
import { navigation, program } from '@/lib/content';
export function Header({ application = false }: { application?: boolean }) {
 const [open,setOpen]=useState(false);
 return <header className="header"><Link href="/" className="brand" aria-label="Dspace — Home"><img src="/brand/dspace-logo.svg" alt="Dspace" width="1628" height="463"/></Link><nav className={open?'nav is-open':'nav'} aria-label="Main navigation">{navigation.map(n=><Link onClick={()=>setOpen(false)} key={n.href} href={`${application?'/':''}${n.href}`}>{n.label}</Link>)}<Link className="button nav-apply" href="/apply">Apply now <span>↗</span></Link></nav><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={open?'Close menu':'Open menu'}>{open?'Close −':'Menu +'}</button></header>
}
export function Footer(){return <footer className="footer"><div><Link href="/" className="footer-brand" aria-label="Dspace — Home"><img src="/brand/dspace-logo.svg" alt="Dspace" width="1628" height="463"/></Link><p>Designing Space. Creating possibilities.</p></div><div><p>S1 The Sun Avenue, 28 Mai Chi Tho<br/>Binh Trung Ward, Ho Chi Minh City</p><a href={`mailto:${program.email}`}>{program.email} ↗</a></div><div><a href="tel:+84918457770">+84 918 457 770</a><a href="https://www.facebook.com/Dspace.event" target="_blank" rel="noreferrer">Facebook ↗</a><small>© {new Date().getFullYear()} Dspace</small></div></footer>}
export function VenueImage({id,alt,className=''}:{id:string;alt:string;className?:string}) {return <div className={`editorial-image ${className}`}><img src={`/images/${id}.webp`} alt={alt} loading="lazy"/></div>}
