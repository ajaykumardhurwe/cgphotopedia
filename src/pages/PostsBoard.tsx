import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Search, AlertCircle } from 'lucide-react';
import { fetchDbPosts, fetchSheetPosts } from '@/data/backend';
import { CHHATTISGARH_DISTRICTS } from '@/data/config';
import PostCard from '@/components/PostCard';
import type { CommunityPost } from '@/data/types';
import { useLang } from '@/data/i18n';

type TypeFilter = 'all' | 'request' | 'offer';

export default function PostsBoard() {
  const { t } = useLang();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [type, setType] = useState<TypeFilter>('all');
  const [district, setDistrict] = useState('all');
  const [query, setQuery] = useState('');

  const load = () => {
    setLoading(true);
    setError(false);
    // Read the live database first; the published Google Sheet is the backup
    // source if the database is unreachable.
    fetchDbPosts()
      .catch(() => fetchSheetPosts())
      .then(setPosts)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const filtered = useMemo(
    () =>
      posts
        .filter((p) => (type === 'all' ? true : p.type === type))
        .filter((p) => (district === 'all' ? true : p.district === district))
        .filter((p) =>
          query.trim() === ''
            ? true
            : (p.message + ' ' + p.name + ' ' + p.category).toLowerCase().includes(query.toLowerCase()),
        ),
    [posts, type, district, query],
  );

  return (
    <div className="px-4 py-5 animate-fade-in">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">{t('boardTitle')}</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{t('boardSub')}</p>
        </div>
        <button
          onClick={load}
          aria-label="Refresh posts"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-300 dark:border-neutral-700
                     text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="sticky top-16 z-20 -mx-4 px-4 py-2 mt-2 bg-neutral-50/90 dark:bg-neutral-950/90 backdrop-blur">
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search')}
            aria-label="Search posts"
            className="input !pl-10"
          />
        </div>
        <div className="mt-2.5 flex gap-2 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all' as TypeFilter, label: t('allTypes') },
              { id: 'request' as TypeFilter, label: t('needed') },
              { id: 'offer' as TypeFilter, label: t('offered') },
            ]
          ).map(({ id, label }) => (
            <button key={id} onClick={() => setType(id)} className={`chip whitespace-nowrap ${type === id ? 'chip-active' : ''}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button onClick={() => setDistrict('all')} className={`chip whitespace-nowrap ${district === 'all' ? 'chip-active' : ''}`}>
            {t('allDistricts')}
          </button>
          {CHHATTISGARH_DISTRICTS.map((d) => (
            <button
              key={d}
              onClick={() => setDistrict(d)}
              className={`chip whitespace-nowrap ${district === d ? 'chip-active' : ''}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-3 pb-4 space-y-3">
        {loading && (
          <>
            {[0, 1, 2].map((i) => (
              <div key={i} className="card p-4 animate-pulse">
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-xl bg-neutral-200 dark:bg-neutral-800" />
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-3 w-1/3 rounded bg-neutral-200 dark:bg-neutral-800" />
                    <div className="h-3 w-1/4 rounded bg-neutral-200 dark:bg-neutral-800" />
                  </div>
                </div>
                <div className="mt-3 h-3 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
                <div className="mt-2 h-3 w-2/3 rounded bg-neutral-200 dark:bg-neutral-800" />
              </div>
            ))}
          </>
        )}

        {error && (
          <div className="card p-8 text-center">
            <AlertCircle size={36} className="mx-auto text-red-500" />
            <p className="mt-3 font-semibold">{t('loadFail')}</p>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{t('loadFailSub')}</p>
            <button onClick={load} className="btn-primary mt-4">{t('retry')}</button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-neutral-400">{t('noPosts')}</p>
        )}

        {!loading && !error && filtered.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
}
