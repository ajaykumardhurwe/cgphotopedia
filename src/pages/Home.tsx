import { useEffect, useState } from 'react';
import { ChevronRight, ArrowRight, MapPin, Users, Star, Images, PlusCircle, Briefcase, MoreHorizontal, UserSearch, Camera, Film, UserRound, LayoutGrid } from 'lucide-react';
import type { TabId } from '@/components/BottomTabs';
import { fetchShortFilms, type ShortFilmRow } from '@/data/backend';
import { useLang } from '@/data/i18n';

interface HomeProps {
  onNavigate: (tab: TabId) => void;
}

type NavRow = { tab: TabId; icon: typeof Images };

export default function Home({ onNavigate }: HomeProps) {
  const { t } = useLang();
  const [films, setFilms] = useState<ShortFilmRow[]>([]);

  useEffect(() => {
    fetchShortFilms()
      .then(setFilms)
      .catch(() => setFilms([]));
  }, []);

  const ROWS: (NavRow & { title: string; desc: string })[] = [
    { tab: 'work', icon: Images, title: t('workTitle'), desc: t('workDesc') },
    { tab: 'post', icon: PlusCircle, title: t('postTitle'), desc: t('postDesc') },
    { tab: 'services', icon: Briefcase, title: t('servicesTitle'), desc: t('servicesDesc') },
    { tab: 'editors', icon: UserSearch, title: t('findEditor'), desc: t('findEditorDesc') },
    { tab: 'photographers', icon: UserRound, title: t('photographers'), desc: t('photographersSub') },
    { tab: 'films', icon: Film, title: t('shortFilms'), desc: t('shortFilmsSub') },
    { tab: 'posts', icon: LayoutGrid, title: t('boardTitle'), desc: t('boardCardDesc') },
    { tab: 'rent', icon: Camera, title: t('cameraRent'), desc: t('cameraRentDesc') },
    { tab: 'more', icon: MoreHorizontal, title: t('moreTitle'), desc: t('moreDesc') },
  ];

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/27402589/pexels-photo-27402589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Wedding couple"
          className="h-56 w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-accent-300 mb-1">
            {t('heroTag')}
          </p>
          <h1 className="text-2xl font-bold text-white leading-tight">{t('heroTitle')}</h1>
        </div>
      </section>

      <section className="px-4 -mt-6 relative z-10">
        <div className="card p-4 grid grid-cols-3 divide-x divide-neutral-200 dark:divide-neutral-800 animate-slide-up">
          {[
            { icon: MapPin, value: '27', label: t('districts') },
            { icon: Users, value: '300+', label: t('eventsShot') },
            { icon: Star, value: '4.9', label: t('avgRating') },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-0.5 py-1">
              <Icon size={16} className="text-primary-600 dark:text-primary-400" />
              <span className="font-display font-bold text-lg">{value}</span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {films.length > 0 && (
        <section className="pt-6">
          <div className="px-4 flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t('shortFilms')}
            </h2>
            <button
              onClick={() => onNavigate('films')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
            >
              {t('getStarted').split(' ')[0]} <ChevronRight size={13} />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
            {films.slice(0, 6).map((f) => {
              const isYt = f.platform === 'youtube';
              const ytId = isYt ? (f.url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/)?.[1] ?? '') : '';
              const thumb = isYt && ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : f.url;
              return (
              <button
                key={f.id}
                onClick={() => onNavigate('films')}
                className="card shrink-0 w-44 overflow-hidden text-left hover:border-primary-400 dark:hover:border-primary-600 transition-all active:scale-[0.98]"
              >
                <div className="relative aspect-video bg-neutral-900">
                  {isYt && ytId ? (
                    <img src={thumb} alt={f.title} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-700 to-primary-900 text-white">
                      <Film size={22} />
                    </div>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-900">
                      <Film size={15} />
                    </span>
                  </span>
                </div>
                <div className="p-2.5">
                  <p className="text-xs font-semibold line-clamp-1">{f.title}</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-1">{t('by')} {f.creator}</p>
                </div>
              </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="px-4 pt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
          {t('explore')}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {ROWS.map(({ tab, icon: Icon, title, desc }, i) => (
            <button
              key={tab}
              onClick={() => onNavigate(tab)}
              style={{ animationDelay: `${i * 60}ms` }}
              className="card flex flex-col items-start gap-2.5 p-4 text-left animate-slide-up
                         hover:border-primary-400 dark:hover:border-primary-600 active:scale-[0.98] transition-all group"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition-transform">
                <Icon size={20} />
              </span>
              <span className="font-display font-bold text-[15px] leading-tight">{title}</span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 leading-snug line-clamp-2">{desc}</span>
              <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400">
                {t('getStarted').split(' ')[0]} <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="px-4 py-6">
        <button
          onClick={() => onNavigate('post')}
          className="w-full rounded-2xl bg-gradient-to-r from-primary-600 to-primary-800 p-5 text-left
                     relative overflow-hidden active:scale-[0.99] transition-transform"
        >
          <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10" />
          <div className="absolute -right-2 -bottom-8 h-20 w-20 rounded-full bg-white/10" />
          <p className="font-display font-bold text-white">{t('photographerCta')}</p>
          <p className="text-sm text-primary-100 mt-0.5">{t('photographerCtaSub')}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
            {t('getStarted')} <ArrowRight size={15} />
          </span>
        </button>
      </section>
    </div>
  );
}
