import { useEffect, useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Megaphone, HandHelping, LayoutGrid, X, Plus } from 'lucide-react';
import { CHHATTISGARH_DISTRICTS, POST_CATEGORIES, type PostType } from '@/data/config';
import { submitPost, fetchDbPosts, type SubmitResult } from '@/data/backend';
import type { TabId } from '@/components/BottomTabs';
import PostCard from '@/components/PostCard';
import type { CommunityPost } from '@/data/types';
import { useLang } from '@/data/i18n';

interface PostProps {
  onNavigate?: (tab: TabId) => void;
}

interface FormState {
  type: PostType;
  name: string;
  phone: string;
  district: string;
  category: string;
  message: string;
}

const initial: FormState = {
  type: 'request',
  name: '',
  phone: '',
  district: '',
  category: POST_CATEGORIES[0],
  message: '',
};

export default function Post({ onNavigate }: PostProps) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [recent, setRecent] = useState<CommunityPost[]>([]);

  useEffect(() => {
    fetchDbPosts()
      .then((p) => setRecent(p.slice(0, 4)))
      .catch(() => setRecent([]));
  }, []);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const valid =
    form.name.trim().length >= 2 &&
    /^[6-9]\d{9}$/.test(form.phone) &&
    form.district !== '' &&
    form.message.trim().length >= 10;

  const closePopup = () => {
    setOpen(false);
    if (status === 'done') {
      setForm(initial);
      setStatus('idle');
      setResult(null);
      fetchDbPosts()
        .then((p) => setRecent(p.slice(0, 4)))
        .catch(() => setRecent([]));
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || status === 'saving') return;
    setStatus('saving');
    try {
      const res = await submitPost({
        type: form.type,
        name: form.name.trim(),
        phone: form.phone,
        district: form.district,
        category: form.category,
        message: form.message.trim(),
        submittedAt: new Date().toISOString(),
      });
      setResult(res);
      if (res.saved) {
        setStatus('done');
        setForm(initial);
      } else {
        setStatus('error');
      }
    } catch {
      setResult(null);
      setStatus('error');
    }
  };

  return (
    <div className="px-4 py-5 animate-fade-in">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">{t('postTitle')}</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{t('postSub')}</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary shrink-0 !px-3.5 !py-2 !text-xs">
          <Plus size={14} /> {t('publish')}
        </button>
      </div>

      <section className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {t('latestPosts')}
          </h2>
          {onNavigate && (
            <button
              onClick={() => onNavigate('posts')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <LayoutGrid size={13} /> {t('viewAllPosts')}
            </button>
          )}
        </div>
        {recent.length === 0 ? (
          <p className="card p-6 text-center text-sm text-neutral-400">{t('noPosts')}</p>
        ) : (
          <div className="space-y-3 pb-4">
            {recent.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </section>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-neutral-950/70 backdrop-blur-sm animate-fade-in"
          onClick={closePopup}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between bg-white dark:bg-neutral-900 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 rounded-t-2xl">
              <h2 className="font-display font-bold">{t('postTitle')}</h2>
              <button
                onClick={closePopup}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-4">
              {status === 'done' ? (
                <div className="py-8 text-center animate-fade-in">
                  <CheckCircle2 size={44} className="mx-auto text-emerald-500" />
                  <h3 className="mt-3 font-display text-lg font-bold">{t('posted')}</h3>
                  <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{t('postedMsg')}</p>
                  {result && !result.sheetSaved && (
                    <p className="mx-auto mt-3 max-w-sm rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
                      {t('sheetFailNote')}
                    </p>
                  )}
                  <div className="mt-5 flex flex-col sm:flex-row justify-center gap-2">
                    {onNavigate && (
                      <button onClick={() => { closePopup(); onNavigate('posts'); }} className="btn-primary">
                        <LayoutGrid size={16} /> {t('viewAllPosts')}
                      </button>
                    )}
                    <button onClick={() => { setForm(initial); setStatus('idle'); }} className="btn-outline">
                      {t('writeAnother')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => set('type', 'request')}
                      className={`card flex flex-col items-center gap-1.5 p-3 transition-all active:scale-[0.98] ${
                        form.type === 'request'
                          ? 'border-primary-500 ring-2 ring-primary-500/30'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <HandHelping size={20} className="text-primary-600 dark:text-primary-400" />
                      <span className="text-xs font-semibold">{t('iNeed')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => set('type', 'offer')}
                      className={`card flex flex-col items-center gap-1.5 p-3 transition-all active:scale-[0.98] ${
                        form.type === 'offer'
                          ? 'border-primary-500 ring-2 ring-primary-500/30'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Megaphone size={20} className="text-accent-500" />
                      <span className="text-xs font-semibold">{t('iOffer')}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="p-name" className="label">{t('yourName')}</label>
                      <input
                        id="p-name" className="input" required
                        placeholder={t('yourName')}
                        value={form.name}
                        onChange={(e) => set('name', e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="p-phone" className="label">{t('waNumber')}</label>
                      <input
                        id="p-phone" className="input" required inputMode="numeric" maxLength={10}
                        placeholder={t('phonePh')}
                        value={form.phone}
                        onChange={(e) => set('phone', e.target.value.replace(/\D/g, ''))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="p-district" className="label">{t('district')}</label>
                      <select
                        id="p-district" className="input" required
                        value={form.district}
                        onChange={(e) => set('district', e.target.value)}
                      >
                        <option value="" disabled>{t('select')}</option>
                        {CHHATTISGARH_DISTRICTS.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="p-category" className="label">{t('category')}</label>
                      <select
                        id="p-category" className="input"
                        value={form.category}
                        onChange={(e) => set('category', e.target.value)}
                      >
                        {POST_CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="p-message" className="label">
                      {form.type === 'request' ? t('whatNeed') : t('whatOffer')}
                    </label>
                    <textarea
                      id="p-message" className="input min-h-20 resize-y" required
                      placeholder={form.type === 'request' ? t('reqPh') : t('offPh')}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                      <AlertCircle size={16} /> {t('postFail')}
                    </p>
                  )}

                  <button type="submit" disabled={!valid || status === 'saving'} className="btn-primary w-full">
                    {status === 'saving' ? (
                      <><Loader2 size={16} className="animate-spin" /> {t('saving')}</>
                    ) : (
                      <><Send size={16} /> {t('publish')}</>
                    )}
                  </button>

                  <p className="text-center text-xs text-neutral-400">{t('postFooter')}</p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
