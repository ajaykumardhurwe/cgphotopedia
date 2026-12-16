import { Home, Images, PlusCircle, Briefcase, MoreHorizontal } from 'lucide-react';
import { useLang } from '@/data/i18n';

export type TabId = 'home' | 'work' | 'post' | 'posts' | 'services' | 'editors' | 'rent' | 'photographers' | 'films' | 'more';

interface BottomTabsProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export default function BottomTabs({ active, onChange }: BottomTabsProps) {
  const { t } = useLang();
  const TABS: { id: TabId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'work', label: t('work'), icon: Images },
    { id: 'post', label: t('post'), icon: PlusCircle },
    { id: 'services', label: t('services'), icon: Briefcase },
    { id: 'more', label: t('more'), icon: MoreHorizontal },
  ];
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-30 border-t border-neutral-200 dark:border-neutral-800
                 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-lg pb-[env(safe-area-inset-bottom)]"
      aria-label="Main navigation"
    >
      <div className="max-w-2xl mx-auto grid grid-cols-5 h-16">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              aria-current={isActive ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center gap-0.5 transition-colors"
            >
              <span
                className={`absolute top-0 h-0.5 w-10 rounded-full transition-all duration-300 ${
                  isActive ? 'bg-primary-600 dark:bg-primary-400' : 'bg-transparent'
                }`}
              />
              <Icon
                size={21}
                className={`transition-all duration-200 ${
                  isActive
                    ? 'text-primary-600 dark:text-primary-400 scale-110'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
                strokeWidth={isActive ? 2.4 : 1.8}
              />
              <span
                className={`text-[10.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-primary-600 dark:text-primary-400 font-semibold'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
