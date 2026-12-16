import { useMemo, useState } from 'react';
import { Camera, Aperture, Lightbulb, MessageCircle, Cpu } from 'lucide-react';
import { CAMERA_RENTALS } from '@/data/cameraRentals';
import { SITE } from '@/data/config';
import { useLang } from '@/data/i18n';

type Cat = 'all' | 'camera' | 'lens' | 'accessory';

export default function CameraRent() {
  const { t } = useLang();
  const [cat, setCat] = useState<Cat>('all');

  const filtered = useMemo(
    () => CAMERA_RENTALS.filter((r) => (cat === 'all' ? true : r.category === cat)),
    [cat],
  );

  const catIcon = (c: CameraRentalCat) =>
    c === 'camera' ? Camera : c === 'lens' ? Aperture : Lightbulb;

  return (
    <div className="px-4 py-5 animate-fade-in">
      <h1 className="font-display text-2xl font-bold">{t('rentTitle')}</h1>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 mb-4">{t('rentSub')}</p>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {(
          [
            { id: 'all' as Cat, label: t('allTypes') },
            { id: 'camera' as Cat, label: 'Cameras' },
            { id: 'lens' as Cat, label: 'Lenses' },
            { id: 'accessory' as Cat, label: 'Accessories' },
          ]
        ).map(({ id, label }) => (
          <button key={id} onClick={() => setCat(id)} className={`chip whitespace-nowrap ${cat === id ? 'chip-active' : ''}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 pb-2">
        {filtered.map((r, i) => {
          const Icon = catIcon(r.category);
          return (
            <article key={r.id} style={{ animationDelay: `${i * 40}ms` }} className="card p-4 flex items-center gap-3.5 animate-slide-up">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
                <Icon size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm font-bold leading-tight">{r.name}</h3>
                <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
                  <Cpu size={11} /> {r.specs}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-display font-bold text-primary-600 dark:text-primary-400">
                  Rs. {r.perDay.toLocaleString('en-IN')}
                  <span className="text-[11px] font-medium text-neutral-400">{t('perDay')}</span>
                </p>
                <a
                  href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi! I want to rent the ${r.name} (${r.specs}) at Rs ${r.perDay}/day. Is it available?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 active:scale-95 transition-all"
                >
                  <MessageCircle size={12} /> {t('connectWa')}
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <p className="pb-4 text-center text-xs text-neutral-400">{t('rentNote')}</p>
    </div>
  );
}

type CameraRentalCat = 'camera' | 'lens' | 'accessory';
