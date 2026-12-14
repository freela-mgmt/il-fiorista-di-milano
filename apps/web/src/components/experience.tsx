'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { mountMotion } from '../lib/client/motion';

export function ScrollScenes({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => root.current ? mountMotion(root.current) : undefined, []);
  return <div ref={root}>{children}</div>;
}

export function Navigation({ address, city, name, items, ui, whatsapp, instagram }: {
  address: string; city: string; name: string; items: {label:string;href:string}[];
  ui: Record<string,string>; whatsapp:string; instagram:string;
}) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    document.documentElement.dataset.dark = String(dark);
    return () => { delete document.documentElement.dataset.dark; };
  }, [dark]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menu.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
      if (event.key === 'Tab') {
        const links = [...(menu.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []), trigger.current].filter(Boolean) as HTMLElement[];
        const at = links.indexOf(document.activeElement as HTMLElement);
        if (at >= 0) { event.preventDefault(); links[(at + (event.shiftKey ? links.length-1 : 1)) % links.length]?.focus(); }
      }
    };
    document.addEventListener('keydown', keyboard);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', keyboard); };
  }, [open]);
  return <>
    <div className="fixed left-edge top-edge z-40 max-w-[45%] bg-paper/95 p-1 font-display text-xs not-italic uppercase leading-tight text-ink desk:text-sm"><a href="#contatti">{address}<br/>{city}</a></div>
    <a href="#inizio" aria-label={name} className="fixed left-1/2 top-edge z-40 hidden -translate-x-1/2 bg-paper/95 px-2 py-1 font-display text-sm font-bold not-italic text-ink desk:block">{name}</a>
    <div className="fixed right-edge top-edge z-40 flex flex-col items-end bg-paper/95 p-1 font-display text-xs not-italic uppercase leading-tight text-ink desk:text-sm">
      <button aria-label={ui.theme} aria-pressed={dark} onClick={()=>setDark(!dark)} className="mb-1 flex min-h-11 min-w-11 items-center justify-end gap-2"><span aria-hidden="true">◐</span><span className="h-5 w-9 rounded-full border border-current p-0.5"><span className={`block h-3.5 w-3.5 rounded-full bg-current transition-transform duration-theme motion-reduce:transition-none ${dark?'translate-x-4':''}`}/></span></button>
      <a href={instagram} className="flex min-h-8 items-center">{ui.instagram}</a><a href={whatsapp} className="flex min-h-8 items-center">{ui.contact}</a>
    </div>
    <nav ref={menu} id="navigation" aria-label={ui.menu} className={`fixed inset-0 z-50 flex flex-col items-center justify-center rounded-t-2xl bg-paper font-display not-italic text-ink transition-[transform,opacity] duration-menu ease-menu motion-reduce:transition-none desk:inset-auto desk:bottom-0 desk:left-0 desk:h-[71px] desk:w-full desk:translate-y-0 desk:flex-row desk:border-t desk:border-line ${open?'translate-y-0 opacity-100':'pointer-events-none translate-y-full opacity-0 desk:pointer-events-auto desk:opacity-100'}`} inert={!open ? true : undefined}>
      <div className="flex w-full flex-col gap-2 px-9 text-center desk:flex-row desk:items-center desk:justify-between desk:gap-5 desk:text-xs">{items.map(item=><a key={item.href} href={item.href} tabIndex={!open ? -1 : 0} onClick={()=>{setOpen(false); trigger.current?.focus();}} className="flex min-h-11 items-center justify-center text-2xl uppercase desk:text-xs">{item.label}</a>)}<span className="text-xs text-muted-ink">{ui.preview}</span></div>
    </nav>
    <DesktopNavigation items={items} preview={ui.preview} label={ui.navigation}/>
    <button ref={trigger} aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)} className="fixed bottom-[45px] left-1/2 z-[60] flex min-h-12 min-w-12 -translate-x-1/2 items-center justify-center rounded-full border border-ink bg-paper font-display text-xl not-italic text-ink shadow-sm desk:hidden"><span aria-hidden="true">{open?'×':'+'}</span><span className="absolute -bottom-6 text-xs">{open?ui.close:ui.menu}</span></button>
  </>;
}
function DesktopNavigation({items,preview,label}:{items:{label:string;href:string}[];preview:string;label:string}) {
  return <nav aria-label={label} className="fixed bottom-0 left-0 z-50 hidden h-[71px] w-full items-center justify-between gap-5 rounded-t-2xl border-t border-line bg-paper px-9 font-display text-xs not-italic text-ink desk:flex">{items.map(x=><a key={x.href} href={x.href} className="flex min-h-11 items-center">{x.label}</a>)}<span className="text-muted-ink">{preview}</span></nav>;
}

export function NativeVideo({id,title,action,fallback,url,choices}:{id:string;title:string;action:string;fallback:string;url:string;choices:{id:string;label:string}[]}) {
  const [loaded,setLoaded] = useState(false);
  const [selected,setSelected] = useState(id);
  return <div className="mx-auto mt-10 w-full max-w-[400px]"><div className="mb-4 flex flex-wrap justify-center gap-2">{choices.map(choice=><button key={choice.id} aria-pressed={selected===choice.id} onClick={()=>{setSelected(choice.id);setLoaded(false);}} className={`min-h-11 border border-ink px-3 font-display text-xs not-italic ${selected===choice.id?'bg-accent text-on-accent':'bg-paper text-ink'}`}>{choice.label}</button>)}</div>
    {loaded ? <iframe src={`https://www.instagram.com/reel/${selected}/embed/`} title={title} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen className="h-[650px] w-full border-0 bg-surface"/> : <button onClick={()=>setLoaded(true)} className="flex min-h-[180px] w-full items-center justify-center border border-ink bg-surface px-6 font-display text-sm not-italic text-ink transition-colors duration-button hover:bg-accent motion-reduce:transition-none">{action} ↗</button>}
    <a href={selected===id?url:`https://www.instagram.com/reel/${selected}/`} className="mt-4 flex min-h-11 items-center justify-center font-display text-xs not-italic underline">{fallback} ↗</a>
  </div>;
}
