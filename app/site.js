import { ArrowDown, ArrowUpRight, Smartphone, Clapperboard, ShoppingBag, Globe, Mail } from 'lucide-react'
import { translate } from './i18n'

const email = 'jadelee@canvion.net'

function Site({ locale, bio = false, children }) {
  const t = translate(locale)
  const korean = locale === 'ko'
  const root = korean ? '/ko/' : '/'
  const other = korean ? '/' : '/ko/'
  return <>
    <header className="flex flex-wrap items-center justify-between gap-3 py-4 md:px-[1%] md:py-6">
      <a className="flex items-center gap-1 text-[26px] font-[850] tracking-tight md:text-[32px]" href={root}>
        <img className="size-8 md:size-10" alt="" src="/icon.svg"/>Canvion
      </a>
      <nav className="flex w-full items-center gap-5 text-sm font-semibold underline-offset-4 sm:w-auto md:gap-8 md:text-base">
        <a className="hover:underline aria-[current=page]:text-brand" aria-current={!bio ? 'page' : undefined} href={root}>{t('nav.home')}</a>
        <a className="hover:underline aria-[current=page]:text-brand" aria-current={bio ? 'page' : undefined} href={root+'bio/'}>{t('nav.bio')}</a>
        <a className="ml-auto flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-2 hover:bg-sky-50"
          href={other + (bio ? 'bio/' : '')} hrefLang={korean ? 'en' : 'ko'} title={t('nav.language')}>
          <Globe size={16}/><span lang={korean ? 'en' : 'ko'}>{korean ? 'English' : '한국어'}</span>
        </a>
        <a className="button bg-brand px-3 py-2.5 max-sm:absolute max-sm:top-4 max-sm:right-[4%] md:px-5 md:py-3" href={'mailto:'+email}>
          {t('nav.contact')} <ArrowUpRight size={18}/>
        </a>
      </nav>
    </header>
    {children}
    <footer className="flex flex-wrap justify-between gap-2 border-t border-slate-200 px-[1%] py-6 text-xs sm:text-sm">
      <span>© {new Date().getFullYear()} Canvion Ltd</span><a className="hover:underline" href={'mailto:'+email}>{email}</a>
    </footer>
  </>
}

const services = [
  [Smartphone, 'apps', 'bg-[#eeeaff] text-[#6845dc]'],
  [Clapperboard, 'content', 'bg-[#ffebdf] text-[#d65429]'],
  [ShoppingBag, 'shop', 'bg-[#dff7ee] text-[#068468]']
]

export function Home({ locale }) {
  const t = translate(locale)
  return <Site locale={locale}><main>
    <section className="panel px-[5.5%] pt-9 md:flex md:min-h-[min(40vw,565px)] md:items-center md:py-[6%]">
      <div className="relative z-10 md:w-[56%]">
        <h1 className="headline">{t('home.first')}<br/>{t('home.second')}<span className="accent relative whitespace-nowrap">{t('home.accent')}</span></h1>
        <p className="intro max-w-[460px]">{t('home.description')}</p>
        <a href="#work" className="button">{t('home.explore')} <ArrowDown size={18}/></a>
      </div>
      <img className="relative -mt-2 -mr-[7%] ml-auto w-full max-w-[390px] md:absolute md:right-0 md:bottom-0 md:m-0 md:w-[48%] md:max-w-none lg:w-[51%]" src="/cloud.svg" alt=""/>
    </section>
    <section id="work" className="py-9 md:pt-14 md:pb-18">
      <h2 className="mb-5 text-center text-[34px] font-bold tracking-tight md:mb-8 md:text-[42px]">{t('home.work')}</h2>
      <div className="grid gap-3 md:grid-cols-3 lg:gap-6">{services.map(([Icon,key,colors]) =>
        <article key={key} className={'rounded-[26px] p-5 lg:p-8 '+colors}>
          <div className="grid size-14 -rotate-6 place-items-center rounded-[18px] bg-white"><Icon size={29}/></div>
          <h3 className="mt-5 mb-2 text-[26px] font-bold tracking-tight text-ink">{t('home.'+key+'.name')}</h3>
          <p className="leading-relaxed text-[#354363]">{t('home.'+key+'.text')}</p>
        </article>)}</div>
    </section>
  </main></Site>
}

export function Bio({ locale }) {
  const t = translate(locale)
  return <Site locale={locale} bio>
    <main className="panel mb-12 items-center gap-[7%] p-[5%] md:flex">
      <img className="mb-6 max-h-[410px] w-full rounded-3xl object-cover object-[50%_26%] md:mb-0 md:max-h-none md:w-[37%]"
        src="/jee-won-lee.jpg" alt={t('bio.alt')} width="558" height="806"/>
      <div>
        <strong className="mb-4 block text-[#3047bf]">{t('bio.role')}</strong>
        <h1 className="headline">{t('bio.name')}</h1>
        <p className="intro">{t('bio.description')}</p>
        <p className="intro">{t('bio.background')}</p>
        <a className="button max-sm:px-4" href={'mailto:'+email}><Mail size={19}/> {email}</a>
      </div>
    </main>
  </Site>
}
