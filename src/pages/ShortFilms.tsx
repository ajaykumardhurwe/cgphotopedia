import { useEffect, useMemo, useState } from 'react';
import { Loader2, Film, UserPlus, ExternalLink, Instagram, Youtube } from 'lucide-react';
import { fetchShortFilms, submitShortFilm, embedUrl, detectPlatform, type ShortFilmRow } from '@/data/backend';
import { CHHATTISGARH_DISTRICTS } from '@/data/config';
import { useLang } from '@/data/i18n';

const EMPTY = { title: '', creator: '', url: '', district: '', description: '' };

function FilmCard({ film, index }: { film: ShortFilmRow; index: number }) {
  const { t } = useLang();
  const embed = embedUrl(film.url, film.platform);

  return (
    <article style={{ animationDelay: `${Math.min(index, 5) * 60}ms` }} className="card overflow-hidden animate-slide-up">
      <div className="relative aspect-video bg-neutral-900">
        <iframe
          src={embed}
          title={film.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-sm font-bold leading-snug line-clamp-1">{film.title}</h3>
            <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
              {t('by')} {film.creator} · {film.district}
            </p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">
            {film.platform === 'instagram' ? <Instagram size={15} /> : <Youtube size={15} />}
          </span>
        </div>
        {film.description && (
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 line-clamp-2">{film.description}</p>
        )}
        <a
          href={film.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
        >
          <ExternalLink size={12} /> {t('watchFail')}
        </a>
      </div>
    </article>
  );
}

export default function ShortFilms() {
  const { t } = useLang();
  const [films, setFilms] = useState<ShortFilmRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [district, setDistrict] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  const load = () => {
    setLoading(true);
    fetchShortFilms()
      .then(setFilms)
      .catch(() => setFilms([]))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const filtered = useMemo(
    () => films.filter((f) => (district === 'all' ? true : f.district === district)),
    [films, district],
  );

  const set = (k: keyof typeof EMPTY, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const urlOk = /^https?:\/\/(www\.)?(youtube\.com|youtu\.be|instagram\.com)\//.test(form.url.trim());
  const valid = form.title.trim().length >= 2 && form.creator.trim().length >= 2 && urlOk && form.district !== '';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || saving) return;
    setSaving(true);
    setFailed(false);
    const url = form.url.trim();
    const ok = await submitShortFilm({
      title: form.title.trim(),
      creator: form.creator.trim(),
      url,
      platform: detectPlatform(url),
      district: form.district,
      description: form.description.trim(),
    });
    setSaving(false);
    if (ok) {
      setDone(true);
      setForm(EMPTY);
      load();
    } else {
      setFailed(true);
    }
  };

  return (
    <div className="px-4 py-5 animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">{t('shortFilms')}</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{t('shortFilmsSub')}</p>
        </div>
        <button onClick={() => { setShowForm((s) => !s); setDone(false); }} className="btn-primary shrink-0 !px-3">
          <UserPlus size={15} /> {lang2Short(t('submitFilm'))}
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="card mt-4 p-4 space-y-3.5 animate-slide-up">
          {done ? (
            <div className="text-center py-4">
              <p className="font-display font-bold text-lg">{t('filmPosted')}</p>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{t('filmPostedMsg')}</p>
              <button type="button" onClick={() => { setShowForm(false); setDone(false); }} className="btn-outline mt-4">
                {t('writeAnother')}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">{t('filmTitle')}</label>
                  <input className="input" value={form.title} onChange={(e) => set('title', e.target.value)} required />
                </div>
                <div>
                  <label className="label">{t('creator')}</label>
                  <input className="input" value={form.creator} onChange={(e) => set('creator', e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="label">{t('videoLink')}</label>
                <input className="input" type="url" placeholder={t('linkPh')} value={form.url} onChange={(e) => set('url', e.target.value)} required />
                {form.url.length > 8 && !urlOk && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{t('invalidLink')}</p>
                )}
              </div>
              <div>
                <label className="label">{t('district')}</label>
                <select className="input" value={form.district} onChange={(e) => set('district', e.target.value)} required>
                  <option value="" disabled>{t('select')}</option>
                  {CHHATTISGARH_DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="label">{t('description')} <span className="normal-case text-neutral-400">({t('optional')})</span></label>
                <textarea className="input min-h-20 resize-y" value={form.description} onChange={(e) => set('description', e.target.value)} />
              </div>
              {failed && <p className="text-sm text-red-600 dark:text-red-400">{t('postFail')}</p>}
              <button type="submit" disabled={!valid || saving} className="btn-primary w-full">
                {saving ? <><Loader2 size={16} className="animate-spin" /> {t('saving')}</> : <><Film size={16} /> {t('submitFilm')}</>}
              </button>
            </>
          )}
        </form>
      )}

      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <button onClick={() => setDistrict('all')} className={`chip whitespace-nowrap ${district === 'all' ? 'chip-active' : ''}`}>
          {t('allDistricts')}
        </button>
        {CHHATTISGARH_DISTRICTS.map((d) => (
          <button key={d} onClick={() => setDistrict(d)} className={`chip whitespace-nowrap ${district === d ? 'chip-active' : ''}`}>
            {d}
          </button>
        ))}
      </div>

      <div className="mt-3 pb-4 space-y-4">
        {loading ? (
          <p className="py-10 text-center text-sm text-neutral-400"><Loader2 className="inline animate-spin mr-2" size={16} />{t('saving')}</p>
        ) : filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-neutral-400">{t('noFilms')}</p>
        ) : (
          filtered.map((f, i) => <FilmCard key={f.id} film={f} index={i} />)
        )}
      </div>
    </div>
  );
}

function lang2Short(label: string): string {
  // Short label for the header toggle button.
  return label.length > 12 ? label.split(' ').slice(-1)[0] : label;
}
