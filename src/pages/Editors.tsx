import { useEffect, useMemo, useState } from 'react';
import { Loader2, AtSign, Mail, Youtube, Facebook, MessageCircle, UserPlus, Video, Image as ImageIcon, Layers } from 'lucide-react';
import { fetchEditors, registerEditor, type EditorRow } from '@/data/backend';
import { CHHATTISGARH_DISTRICTS } from '@/data/config';
import { useLang } from '@/data/i18n';

const EMPTY = {
  name: '', phone: '', whatsapp: '', email: '', instagram: '', youtube: '', facebook: '',
  kind: 'both' as EditorRow['kind'], district: '',
};

function EditorCard({ editor }: { editor: EditorRow }) {
  const { t } = useLang();
  const kindLabel = editor.kind === 'photo' ? t('photoEditor') : editor.kind === 'video' ? t('videoEditor') : t('bothEditor');
  const kindIcon = editor.kind === 'photo' ? ImageIcon : editor.kind === 'video' ? Video : Layers;
  const KindIcon = kindIcon;
  const links: { icon: typeof AtSign; href: string; label: string }[] = [];
  if (editor.instagram) links.push({ icon: AtSign, href: `https://instagram.com/${editor.instagram.replace('@', '')}`, label: 'Instagram' });
  if (editor.youtube) links.push({ icon: Youtube, href: editor.youtube.startsWith('http') ? editor.youtube : `https://${editor.youtube}`, label: 'YouTube' });
  if (editor.facebook) links.push({ icon: Facebook, href: editor.facebook.startsWith('http') ? editor.facebook : `https://facebook.com/${editor.facebook}`, label: 'Facebook' });

  return (
    <article className="card p-4 animate-slide-up">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display font-bold">{editor.name}</h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            <KindIcon size={12} /> {kindLabel} · {editor.district}
          </p>
        </div>
        {editor.whatsapp && /^[6-9]\d{9}$/.test(editor.whatsapp) && (
          <a
            href={`https://wa.me/91${editor.whatsapp}?text=${encodeURIComponent(`Hi ${editor.name}! I found you on cgphotopedia editors directory.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700 active:scale-95 transition-all"
          >
            <MessageCircle size={14} /> {t('connectWa')}
          </a>
        )}
      </div>
      {(links.length > 0 || editor.email) && (
        <div className="mt-3 flex flex-wrap gap-2">
          {editor.email && (
            <a href={`mailto:${editor.email}`} aria-label="Email" className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-950 hover:text-primary-600 transition-colors">
              <Mail size={14} />
            </a>
          )}
          {links.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-primary-50 dark:hover:bg-primary-950 hover:text-primary-600 transition-colors">
              <Icon size={14} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Editors() {
  const { t } = useLang();
  const [editors, setEditors] = useState<EditorRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [district, setDistrict] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  const load = () => {
    setLoading(true);
    fetchEditors()
      .then(setEditors)
      .catch(() => setEditors([]))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const filtered = useMemo(
    () => editors.filter((e) => (district === 'all' ? true : e.district === district)),
    [editors, district],
  );

  const set = (k: keyof typeof EMPTY, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const valid = form.name.trim().length >= 2 && /^[6-9]\d{9}$/.test(form.phone) && form.district !== '';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || saving) return;
    setSaving(true);
    setFailed(false);
    const ok = await registerEditor({
      ...form,
      name: form.name.trim(),
      phone: form.phone,
      whatsapp: form.whatsapp || form.phone,
      email: form.email.trim(),
      instagram: form.instagram.replace('@', '').trim(),
      youtube: form.youtube.trim(),
      facebook: form.facebook.trim(),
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
          <h1 className="font-display text-2xl font-bold">{t('editorsTitle')}</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{t('editorsSub')}</p>
        </div>
        <button onClick={() => { setShowForm((s) => !s); setDone(false); }} className="btn-primary shrink-0 !px-3">
          <UserPlus size={15} /> {t('registerEditor').split(' ')[0]}
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="card mt-4 p-4 space-y-3.5 animate-slide-up">
          {done ? (
            <div className="text-center py-4">
              <p className="font-display font-bold text-lg">{t('registered')}</p>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{t('registeredMsg')}</p>
              <button type="button" onClick={() => { setShowForm(false); setDone(false); }} className="btn-outline mt-4">
                {t('registered').replace('!', '')} ✓
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">{t('editName')}</label>
                  <input className="input" value={form.name} onChange={(e) => set('name', e.target.value)} required />
                </div>
                <div>
                  <label className="label">{t('mobile')}</label>
                  <input className="input" inputMode="numeric" maxLength={10} value={form.phone}
                         onChange={(e) => set('phone', e.target.value.replace(/\D/g, ''))} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">{t('whatsapp')} <span className="normal-case text-neutral-400">({t('optional')})</span></label>
                  <input className="input" inputMode="numeric" maxLength={10} value={form.whatsapp}
                         onChange={(e) => set('whatsapp', e.target.value.replace(/\D/g, ''))} />
                </div>
                <div>
                  <label className="label">{t('district')}</label>
                  <select className="input" value={form.district} onChange={(e) => set('district', e.target.value)} required>
                    <option value="" disabled>{t('select')}</option>
                    {CHHATTISGARH_DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">{t('editorType')}</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['photo', 'video', 'both'] as const).map((k) => (
                    <button type="button" key={k} onClick={() => set('kind', k)}
                            className={`chip justify-center ${form.kind === k ? 'chip-active' : ''}`}>
                      {k === 'photo' ? t('photoEditor') : k === 'video' ? t('videoEditor') : t('bothEditor')}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">{t('email')} <span className="normal-case text-neutral-400">({t('optional')})</span></label>
                  <input type="email" className="input" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </div>
                <div>
                  <label className="label">{t('instaId')} <span className="normal-case text-neutral-400">({t('optional')})</span></label>
                  <input className="input" placeholder="@handle" value={form.instagram} onChange={(e) => set('instagram', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">{t('youtube')} <span className="normal-case text-neutral-400">({t('optional')})</span></label>
                  <input className="input" value={form.youtube} onChange={(e) => set('youtube', e.target.value)} />
                </div>
                <div>
                  <label className="label">{t('fbId')} <span className="normal-case text-neutral-400">({t('optional')})</span></label>
                  <input className="input" value={form.facebook} onChange={(e) => set('facebook', e.target.value)} />
                </div>
              </div>
              {failed && <p className="text-sm text-red-600 dark:text-red-400">{t('postFail')}</p>}
              <button type="submit" disabled={!valid || saving} className="btn-primary w-full">
                {saving ? <><Loader2 size={16} className="animate-spin" /> {t('saving')}</> : t('submit')}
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

      <div className="mt-3 pb-4 space-y-3">
        {loading ? (
          <p className="py-10 text-center text-sm text-neutral-400"><Loader2 className="inline animate-spin mr-2" size={16} />{t('saving')}</p>
        ) : filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-neutral-400">{t('noEditors')}</p>
        ) : (
          filtered.map((e) => <EditorCard key={e.id} editor={e} />)
        )}
      </div>
    </div>
  );
}
