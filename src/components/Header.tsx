import { Instagram, Facebook, Youtube, Camera, Moon, Sun, Languages } from 'lucide-react';
import { SITE } from '@/data/config';
import { useLang } from '@/data/i18n';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Header({ theme, onToggleTheme }: HeaderProps) {
  const { lang, setLang } = useLang();
  const socials = [
    { icon: Instagram, href: SITE.instagram, label: 'Instagram' },
    { icon: Facebook, href: SITE.facebook, label: 'Facebook' },
    { icon: Youtube, href: SITE.youtube, label: 'YouTube' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
      <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5" aria-label="cgphotopedia home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-md shadow-primary-600/30">
            <Camera size={18} strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            cg<span className="text-primary-600 dark:text-primary-400">photo</span>pedia
          </span>
        </a>

        <div className="flex items-center gap-1.5">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 dark:text-neutral-400
                         hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <Icon size={19} />
            </a>
          ))}
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            aria-label="Switch language"
            className="flex h-9 items-center gap-1 rounded-full px-2.5 text-xs font-bold text-neutral-500 dark:text-neutral-400
                       hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Languages size={16} />
            {lang === 'en' ? 'हिं' : 'EN'}
          </button>
          <button
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 dark:text-neutral-400
                       hover:text-primary-600 dark:hover:text-primary-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
