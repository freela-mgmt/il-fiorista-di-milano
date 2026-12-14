import { getContent, basePath, siteUrl } from '../lib/content';
import { Action } from '@milan/design-system';
import { Navigation, NativeVideo, ScrollScenes } from '../components/experience';
import { FloralBackground } from '../components/floral-background';

function Photo({id,priority=false}:{id:string;priority?:boolean}) {
  if(priority) return <picture><source media="(max-width: 640px)" srcSet={`${basePath}/media/hero-mobile.webp`}/><img src={`${basePath}/media/hero-desktop.webp`} alt="" width={1440} height={820} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover"/></picture>;
  return <img src={`${basePath}/media/${id}.webp`} alt="" width={1600} height={1600} loading="eager" fetchPriority={priority?'high':'auto'} className="absolute inset-0 h-full w-full object-cover"/>;
}
export default function Page() {
  const c=getContent();
  const graph={'@context':'https://schema.org','@type':'Florist',name:c.hero.title,url:`${siteUrl}${basePath}/`,telephone:c.brand.phone,address:{'@type':'PostalAddress',streetAddress:c.brand.address,addressLocality:c.brand.locality,postalCode:c.brand.postcode,addressCountry:'IT'},sameAs:[c.brand.instagram]};
  return <>
    <a href="#fioreria" className="sr-only fixed left-5 top-5 z-[80] bg-paper p-4 text-ink focus:not-sr-only">{c.ui.skip}</a>
    <Navigation address={c.brand.address} city={c.brand.city} name={c.brand.name} items={c.nav} ui={c.ui} whatsapp={c.brand.whatsapp} instagram={c.brand.instagram}/>
    <main className="overflow-x-clip">
      <section id="inizio" data-section="hero" className="relative mb-[22vh] flex h-[82vh] items-center justify-center overflow-hidden">
        <Photo id={c.hero.photo} priority/>
        <FloralBackground src={`${basePath}/media/${c.hero.photo}.webp`} pause={c.ui.pause} resume={c.ui.resume}/>
        <div className="pointer-events-none absolute inset-0 bg-paper/70"/>
        <div className="relative z-10 w-[85%] max-w-[1000px] text-center text-ink">
          <p className="mb-8 font-body text-base italic columns:text-xl">{c.hero.eyebrow}</p>
          <h1 className="font-display text-[clamp(2.4rem,8.5vw,8rem)] font-extrabold not-italic leading-[.9] tracking-tight">{c.brand.name}<span className="mt-5 block text-[.4em] font-medium tracking-[.16em]">{c.brand.subtitle}</span></h1>
          <div className="mt-10"><Action href={c.brand.whatsapp}>{c.hero.action}</Action></div>
        </div>
        <span className="absolute bottom-5 right-5 z-10 max-w-[25%] bg-paper/95 p-1 text-right font-display text-[9px] not-italic text-ink">{c.ui.illustrative}</span>
      </section>
      <section id="fioreria" data-section="intro-title" className="relative mx-auto mt-[15vh] flex h-[26px] max-w-[1026px] items-center justify-center p-content">
        <h2 className="my-[10vh] font-display text-[clamp(2rem,10vw,6.5rem)] font-normal not-italic leading-none">{c.intro.title}</h2>
      </section>
      <section data-section="intro-copy" className="mx-auto my-scene grid max-w-[1026px] gap-[34px] p-content columns:grid-cols-[21px_400px] columns:justify-end columns:gap-[7vw]">
        <span className="font-display text-sm not-italic">{c.intro.label}</span><p className="max-w-[400px] text-base leading-[1.4]">{c.intro.text}</p>
      </section>
      <ScrollScenes>
        <section id="fiori" data-section="row-scene" className="my-gallery flex h-[100svh] w-full items-center justify-center overflow-hidden motion-reduce:h-[80svh]">
          <div data-gallery="row" data-expanded="false" className="group relative flex h-full w-full flex-none items-center justify-center gap-[26px]">
            {[20,25,50,75,50,25,20].map((height,i)=><div key={i} data-cell className={`relative aspect-[2/3] flex-none overflow-hidden rounded-[6px] ${i===3?'z-10 h-[75vh] group-data-[expanded=true]:h-[100svh] group-data-[expanded=true]:w-screen group-data-[expanded=true]:aspect-auto':i===2||i===4?'h-[50vh] group-data-[expanded=true]:h-[20vh]':i===1||i===5?'h-[25vh] group-data-[expanded=true]:h-[20vh]':'h-[20vh]'}`}><div className="relative h-full w-full"><Photo id={c.row.photo}/></div><div className="pointer-events-none absolute inset-0 bg-primary/10 group-data-[expanded=true]:bg-primary/30"/></div>)}
            <div data-caption className="absolute -bottom-[50vh] left-0 z-20 w-full max-w-[860px] p-[4.5vw] opacity-0 group-data-[expanded=true]:bottom-0 group-data-[expanded=true]:opacity-100 motion-reduce:bottom-0 motion-reduce:opacity-100">
              <p className="bg-paper/95 p-4 font-display text-[clamp(1rem,3vw,1.75rem)] font-semibold not-italic leading-tight text-ink">{c.row.text}</p>
            </div>
          </div>
        </section>
        <section id="piante" data-section="grid-scene" className="my-gallery flex h-[110svh] w-full items-center justify-center overflow-hidden">
          <div data-gallery="grid" data-expanded="false" className="group relative grid h-auto w-full flex-none grid-cols-[repeat(3,auto)] grid-rows-[repeat(3,auto)] gap-x-[3vw] gap-y-[2.5vw] data-[expanded=true]:gap-0">
            {Array.from({length:9},(_,i)=><div key={i} data-cell className="relative grid h-[33vh] w-[33vw] flex-none place-items-center overflow-hidden rounded-[6px] group-data-[expanded=true]:h-[110vh] group-data-[expanded=true]:w-[110vw]"><div className="relative h-full w-full"><Photo id={c.grid.photo}/></div></div>)}
            <div data-caption className="absolute left-1/2 top-1/2 z-20 -ml-[50vw] mt-[50vh] grid h-screen w-screen place-items-center opacity-0 group-data-[expanded=true]:-mt-[40vh] group-data-[expanded=true]:opacity-100 motion-reduce:-mt-[40vh] motion-reduce:opacity-100">
              <div className="mx-[10vw] mt-[35vh] max-w-[850px] bg-paper/95 p-5 text-ink columns:mr-[30vw]"><p className="font-display text-[clamp(1rem,3vw,1.75rem)] font-semibold not-italic leading-tight">{c.grid.text}</p><p className="mt-6 text-sm leading-relaxed">{c.grid.note}</p></div>
            </div>
          </div>
        </section>
      </ScrollScenes>
      <section data-section="services" className="mx-auto my-scene grid max-w-[1026px] gap-[34px] p-content columns:grid-cols-2 columns:gap-[7vw]">
        <h2 className="font-display text-lg not-italic">{c.services.title}</h2><div>{c.services.items.map(item=><a href={c.brand.whatsapp} key={item} className="mb-4 flex min-h-11 items-center justify-between border-b border-current py-2 font-display text-base not-italic">{item}<span aria-hidden="true">↗</span></a>)}<p className="mt-5 text-sm leading-relaxed">{c.services.note}</p></div>
      </section>
      <section id="video" data-section="business-video" className="mx-auto my-scene max-w-[1026px] px-content py-10 text-center">
        <h2 className="font-display text-[clamp(1.6rem,5vw,3rem)] not-italic leading-tight">{c.video.title}</h2><p className="mx-auto mt-8 max-w-[500px] text-base leading-relaxed">{c.video.description}</p><NativeVideo id={c.video.id} title={c.video.title} action={c.video.action} fallback={c.video.fallback} url={c.video.url} choices={c.video.choices}/><p className="mt-4 font-display text-xs not-italic">{c.video.source}</p>
      </section>
      <footer id="contatti" data-section="contact" className="mx-auto mb-[20vh] mt-scene flex min-h-[80svh] max-w-[1026px] flex-col items-center justify-center gap-8 p-content text-center">
        <h2 className="font-display text-[clamp(2rem,8vw,5rem)] not-italic leading-none">{c.contact.title}</h2><p className="max-w-[500px] text-lg leading-relaxed">{c.contact.text}</p><Action href={c.brand.whatsapp}>{c.contact.action}</Action><a href={`tel:${c.brand.phone}`} className="flex min-h-11 items-center font-display not-italic">{c.brand.phoneLabel}</a><a href={c.brand.maps} className="flex min-h-11 items-center font-display text-sm not-italic underline">{c.contact.maps} ↗</a><address className="text-base not-italic">{c.brand.address}<br/>{c.brand.city}</address><p className="max-w-[700px] font-display text-xs not-italic leading-relaxed text-muted-ink">{c.contact.note}</p>
      </footer>
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,'\\u003c')}}/>
  </>;
}
