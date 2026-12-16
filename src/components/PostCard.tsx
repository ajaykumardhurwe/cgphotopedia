import { MapPin, Tag, HandHelping, Megaphone, MessageCircle } from 'lucide-react';
import type { CommunityPost } from '@/data/types';
import { useLang } from '@/data/i18n';

export default function PostCard({ post }: { post: CommunityPost }) {
  const { t } = useLang();
  const isOffer = post.type === 'offer';
  const waText = isOffer
    ? `Hi ${post.name}! I saw your service offer on cgphotopedia (${post.category}, ${post.district}). I'm interested.`
    : `Hi ${post.name}! I saw your request on cgphotopedia (${post.category}, ${post.district}). I can help.`;

  return (
    <article className="card p-4 animate-slide-up">
      <div className="flex items-start gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            isOffer
              ? 'bg-accent-50 dark:bg-accent-950 text-accent-500'
              : 'bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400'
          }`}
        >
          {isOffer ? <Megaphone size={18} /> : <HandHelping size={18} />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display text-sm font-bold">{post.name}</h3>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                isOffer
                  ? 'bg-accent-100 dark:bg-accent-950 text-accent-700 dark:text-accent-300'
                  : 'bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300'
              }`}
            >
              {isOffer ? t('offered') : t('needed')}
            </span>
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="flex items-center gap-1"><MapPin size={12} /> {post.district}</span>
            {post.category && (
              <span className="flex items-center gap-1"><Tag size={12} /> {post.category}</span>
            )}
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
        {post.message}
      </p>
      {post.phone && /^[6-9]\d{9}$/.test(post.phone) && (
        <a
          href={`https://wa.me/91${post.phone}?text=${encodeURIComponent(waText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline mt-3 w-full !py-2 text-primary-600 dark:text-primary-400 border-primary-300 dark:border-primary-800 hover:!bg-primary-50 dark:hover:!bg-primary-950"
        >
          <MessageCircle size={15} /> {t('reply')}
        </a>
      )}
    </article>
  );
}
