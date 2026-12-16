import { useMemo, useState } from 'react';
import { Heart, Play, MapPin, X } from 'lucide-react';
import { CHHATTISGARH_DISTRICTS } from '@/data/config';
import { useLang } from '@/data/i18n';

type Kind = 'photo' | 'video';
type Tag = 'cinematic' | 'candid' | 'traditional' | 'drone';
type Filter = 'all' | Kind | Tag;

interface WorkItem {
  id: string;
  kind: Kind;
  tags: Tag[];
  title: string;
  titleHi: string;
  district: string;
  image: string;
  videoUrl?: string;
}

const WORKS: WorkItem[] = [
  { id: 'w1', kind: 'photo', tags: ['candid', 'traditional'], title: 'Ananya & Rahul - Lakeside Wedding', titleHi: 'अनन्या और राहुल - लेकसाइड वेडिंग', district: 'Raipur', image: 'https://images.pexels.com/photos/32151000/pexels-photo-32151000.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'w2', kind: 'video', tags: ['cinematic', 'drone'], title: 'Sangeet Night Highlights', titleHi: 'संगीत नाइट हाइलाइट्स', district: 'Bilaspur', image: 'https://images.pexels.com/photos/39005351/pexels-photo-39005351.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'w3', kind: 'photo', tags: ['candid'], title: 'Golden Hour Pre-Wedding', titleHi: 'गोल्डन आवर प्री-वेडिंग', district: 'Durg', image: 'https://images.pexels.com/photos/30161925/pexels-photo-30161925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'w4', kind: 'video', tags: ['cinematic'], title: 'Destination Wedding Film', titleHi: 'डेस्टिनेशन वेडिंग फिल्म', district: 'Kanker', image: 'https://images.pexels.com/photos/274922/pexels-photo-274922.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: 'w5', kind: 'photo', tags: ['traditional'], title: 'Traditional Garlands Ceremony', titleHi: 'पारंपरिक वरमाला समारोह', district: 'Korba', image: 'https://images.pexels.com/photos/6304624/pexels-photo-6304624.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'w6', kind: 'video', tags: ['cinematic', 'candid'], title: 'Reception Aftermovie', titleHi: 'रिसेप्शन आफ्टरमूवी', district: 'Raigarh', image: 'https://images.pexels.com/photos/15688993/pexels-photo-15688993.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

const FILTERS: { id: Filter; key: 'allTypes' | 'photo' | 'video' | 'cinematic' | 'candid' }[] = [
  { id: 'all', key: 'allTypes' },
  { id: 'photo', key: 'photo' },
  { id: 'video', key: 'video' },
  { id: 'cinematic', key: 'cinematic' },
  { id: 'candid', key: 'candid' },
];

export default function OurWork() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState<Filter>('all');
  const [district, setDistrict] = useState('all');
  const [openVideo, setOpenVideo] = useState<WorkItem | null>(null);
  const [openImage, setOpenImage] = useState<WorkItem | null>(null);
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) =>
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const filtered = useMemo(
    () =>
      WORKS.filter((w) => (filter === 'all' ? true : w.kind === filter || w.tags.includes(filter as Tag)))
        .filter((w) => (district === 'all' ? true : w.district === district)),
    [filter, district],
  );

  return (
    <div className="px-4 py-5 animate-fade-in">
      <h1 className="font-display text-2xl font-bold">{t('workTitle')}</h1>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 mb-4">{t('workSub')}</p>

      <div className="sticky top-16 z-20 -mx-4 px-4 py-2 bg-neutral-50/90 dark:bg-neutral-950/90 backdrop-blur space-y-2">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {FILTERS.map(({ id, key }) => (
            <button key={id} onClick={() => setFilter(id)} className={`chip whitespace-nowrap ${filter === id ? 'chip-active' : ''}`}>
              {t(key)}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button onClick={() => setDistrict('all')} className={`chip whitespace-nowrap ${district === 'all' ? 'chip-active' : ''}`}>
            {t('allDistricts')}
          </button>
          {CHHATTISGARH_DISTRICTS.map((d) => (
            <button key={d} onClick={() => setDistrict(d)} className={`chip whitespace-nowrap ${district === d ? 'chip-active' : ''}`}>
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 pb-4 space-y-4">
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-neutral-400">—</p>
        )}
        {filtered.map((item, i) => (
          <article
            key={item.id}
            style={{ animationDelay: `${Math.min(i, 5) * 60}ms` }}
            className="card overflow-hidden animate-slide-up group"
          >
            <button
              className="relative block w-full aspect-video overflow-hidden"
              onClick={() => (item.kind === 'video' && item.videoUrl ? setOpenVideo(item) : setOpenImage(item))}
              aria-label={item.title}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {item.kind === 'video' && (
                <span className="absolute inset-0 flex items-center justify-center bg-neutral-950/30 group-hover:bg-neutral-950/40 transition-colors">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg group-hover:scale-110 transition-transform">
                    <Play size={22} fill="currentColor" className="ml-0.5" />
                  </span>
                </span>
              )}
              <span className="absolute top-3 left-3 rounded-full bg-neutral-950/60 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-white capitalize">
                {item.kind === 'video' ? t('video') : t('photo')}
              </span>
            </button>
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold leading-snug line-clamp-1">
                  {lang === 'hi' ? item.titleHi : item.title}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400">
                  <MapPin size={12} /> {item.district}
                </p>
              </div>
              <button
                onClick={() => toggleLike(item.id)}
                aria-label="Like"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:scale-110 active:scale-95 transition-transform"
              >
                <Heart size={16} className={liked.has(item.id) ? 'fill-accent-500 text-accent-500' : ''} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {openVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/90 p-4 animate-fade-in"
             onClick={() => setOpenVideo(null)} role="dialog" aria-modal="true">
          <div className="w-full max-w-lg aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl"
               onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`${openVideo.videoUrl}?autoplay=1`}
              title={openVideo.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {openImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/95 p-3 animate-fade-in"
             onClick={() => setOpenImage(null)} role="dialog" aria-modal="true">
          <button className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" aria-label="Close">
            <X size={20} />
          </button>
          <figure className="max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={openImage.image.replace('h=650&w=940', 'h=1200&w=1800')} alt={openImage.title}
                 className="max-h-[80vh] w-auto rounded-xl shadow-2xl" />
            <figcaption className="mt-3 text-center text-sm text-neutral-300">
              {lang === 'hi' ? openImage.titleHi : openImage.title} · {openImage.district}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
