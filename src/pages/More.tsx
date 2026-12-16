import { ChevronRight, Mail, Phone, MapPin, Info, HelpCircle, FileText, Shield, Moon, Sun, Heart, UserSearch, Camera, UserRound, Film, LayoutGrid } from 'lucide-react';
import { SITE } from '@/data/config';
import { useLang } from '@/data/i18n';
import type { TabId } from '@/components/BottomTabs';

interface MoreProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (tab: TabId) => void;
}

export default function More({ theme, onToggleTheme, onNavigate }: MoreProps) {
  const { t } = useLang();

  const LINKS = [
    { icon: Info, label: t('about'), desc: t('aboutDesc') },
    { icon: HelpCircle, label: t('faq'), desc: t('faqDesc') },
    { icon: FileText, label: t('terms'), desc: t('termsDesc') },
    { icon: Shield, label: t('privacy'), desc: t('privacyDesc') },
  ];

  const FEATURES = [
    { tab: 'editors' as TabId, icon: UserSearch, label: t('editors'), desc: t('findEditorDesc') },
    { tab: 'photographers' as TabId, icon: UserRound, label: t('photographerReg'), desc: t('photographersSub') },
    { tab: 'films' as TabId, icon: Film, label: t('shortFilms'), desc: t('shortFilmsSub') },
    { tab: 'posts' as TabId, icon: LayoutGrid, label: t('boardTitle'), desc: t('boardCardDesc') },
    { tab: 'rent' as TabId, icon: Camera, label: t('cameraRentMore'), desc: t('cameraRentDesc') },
  ];

  return (
    <div className="px-4 py-5 animate-fade-in">
      <h1 className="font-display text-2xl font-bold">{t('moreTitle')}</h1>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{t('moreSub')}</p>

      <section className="mt-5">
        <h2 className="label">{t('explore')}</h2>
        <div className="card divide-y divide-neutral-200 dark:divide-neutral-800 overflow-hidden">
          {FEATURES.map(({ tab, icon: Icon, label, desc }) => (
            <button
              key={tab}
              onClick={() => onNavigate(tab)}
              className="flex w-full items-center gap-3.5 p-4 text-left hover:bg-neutral-50 dark:hover:bg-neutral-800/60 transition-colors"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
                <Icon size={16} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold">{label}</span>
                <span className="block text-xs text-neutral-500 dark:text-neutral-400">{desc}</span>
              </span>
              <ChevronRight size={16} className="text-neutral-400" />
            </button>
          ))}
        </div>
      </section>

      <section className="card mt-5 p-5 bg-gradient-to-br from-primary-600 to-primary-800 border-0 text-white">
        <h2 className="font-display text-lg font-bold">{t('getInTouch')}</h2>
        <p className="mt-0.5 text-sm text-primary-100">{t('replySoon')}</p>
        <div className="mt-4 space-y-2.5 text-sm">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 hover:text-accent-200 transition-colors">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><Phone size={15} /></span>
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-accent-200 transition-colors">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><Mail size={15} /></span>
            {SITE.email}
          </a>
          <p className="flex items-center gap-3 text-primary-100">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><MapPin size={15} /></span>
            {SITE.address}
          </p>
        </div>
        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi cgphotopedia! I have a question.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-primary-700 hover:bg-primary-50 active:scale-[0.98] transition-all"
        >
          <Heart size={15} /> {t('chatWa')}
        </a>
      </section>

      <section className="mt-5">
        <h2 className="label">{t('appearance')}</h2>
        <button
          onClick={onToggleTheme}
          className="card w-full flex items-center gap-3.5 p-4 hover:border-primary-400 dark:hover:border-primary-600 transition-all active:scale-[0.99]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </span>
          <span className="flex-1 text-left">
            <span className="block font-semibold text-sm">{theme === 'dark' ? t('lightMode') : t('darkMode')}</span>
            <span className="block text-xs text-neutral-500 dark:text-neutral-400">
              {t('themeNow')} {theme} {t('themeTap')}
            </span>
          </span>
        </button>
      </section>

      <section className="mt-5">
        <h2 className="label">{t('pages')}</h2>
        <div className="card divide-y divide-neutral-200 dark:divide-neutral-800 overflow-hidden">
          {LINKS.map(({ icon: Icon, label, desc }) => (
            <button
              key={label}
              className="flex w-full items-center gap-3.5 p-4 text-left hover:bg-neutral-50 dark:hover:bg-neutral-800/60 transition-colors"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
                <Icon size={16} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold">{label}</span>
                <span className="block text-xs text-neutral-500 dark:text-neutral-400">{desc}</span>
              </span>
              <ChevronRight size={16} className="text-neutral-400" />
            </button>
          ))}
        </div>
      </section>

      <p className="py-6 text-center text-xs text-neutral-400">
        cgphotopedia · {t('madeWith')}
      </p>
    </div>
  );
}
