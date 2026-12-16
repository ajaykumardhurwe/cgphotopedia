import { useEffect, useMemo, useState } from 'react';
import { Camera, Clapperboard, Clock, Users, Images, Video, Check, MessageCircle, ChevronDown, Download, Loader2, FileDown } from 'lucide-react';
import { fetchServicePlans } from '@/data/backend';
import { SERVICE_PLANS, whatsappLink, type ServicePlan } from '@/data/servicePlans';
import { SITE, SERVICE_LEVELS, LEVEL_META, type ServiceLevel } from '@/data/config';
import { useLang } from '@/data/i18n';

type Filter = 'all' | 'photography' | 'cinematography';

const LEVEL_BADGE: Record<ServiceLevel, string> = {
  basic: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300',
  premium: 'bg-accent-100 dark:bg-accent-950 text-accent-700 dark:text-accent-300',
  elite: 'bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300',
};

const HI_FEATURE: Record<string, string> = {
  'One event / function': 'एक इवेंट / फंक्शन',
  'Online gallery': 'ऑनलाइन गैलरी',
  '48-hour sneak peek': '48 घंटे में झलक',
  'Basic retouching': 'बेसिक रीटचिंग',
  'Full wedding day': 'पूरे वेडिंग डे की कवरेज',
  'Candid + traditional mix': 'कैंडिड + पारंपरिक मिक्स',
  'Online gallery + pen drive': 'ऑनलाइन गैलरी + पेन ड्राइव',
  'Drone highlights': 'ड्रोन हाइलाइट्स',
  '72-hour sneak peek': '72 घंटे में झलक',
  'Mehendi to reception': 'मेहंदी से रिसेप्शन तक',
  'Premium 40-page album': 'प्रीमियम 40 पेज एल्बम',
  'Pre-wedding included': 'प्री-वेडिंग शामिल',
  'Dedicated coordinator': 'समर्पित कोऑर्डिनेटर',
  'Same-day display setup': 'सेम-डे डिस्प्ले सेटअप',
  'Gimbal stabilised': 'जिम्बल स्टेबलाइज्ड',
  'Drone shots (where allowed)': 'ड्रोन शॉट्स (जहाँ अनुमति हो)',
  'Licensed music': 'लाइसेंस्ड म्यूज़िक',
  '4K delivery': '4K डिलीवरी',
  'Cinematic colour grading': 'सिनेमैटिक कलर ग्रेडिंग',
  'Same-day teaser edit': 'सेम-डे टीज़र एडिट',
  'Wireless audio capture': 'वायरलेस ऑडियो',
  '4K master + web version': '4K मास्टर + वेब वर्ज़न',
  'Cinema-grade cameras': 'सिनेमा-ग्रेड कैमरे',
  'Dedicated editor on tour': 'टूर पर समर्पित एडिटर',
  'Teasers for every event': 'हर इवेंट का टीज़र',
  'Aerial + slider + crane shots': 'एरियल + स्लाइडर + क्रेन शॉट्स',
  'Premiere-night screening cut': 'प्रीमियर-नाइट स्क्रीनिंग कट',
};

function downloadPlanPdf(plan: ServicePlan, lang: 'en' | 'hi') {
  const w = window.open('', '_blank', 'width=800,height=900');
  if (!w) return;
  const L = (en: string, hi: string) => (lang === 'hi' ? hi : en);
  const rows = [
    [L('Type', 'प्रकार'), plan.type === 'photography' ? L('Photography', 'फोटोग्राफी') : L('Cinematography', 'सिनेमैटोग्राफी')],
    [L('Level', 'लेवल'), LEVEL_META[plan.level].label],
    [L('Price', 'कीमत'), `Rs. ${plan.price.toLocaleString('en-IN')}`],
    [L('Hours', 'समय'), plan.details.hours],
    [L('Crew', 'टीम'), plan.details.crew],
    [L('Photos', 'फोटो'), plan.details.photos],
    [L('Video', 'वीडियो'), plan.details.video],
  ];
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${plan.title} — cgphotopedia</title>
<style>body{font-family:Arial,sans-serif;padding:40px;color:#111}h1{margin:0 0 4px}p.sub{color:#555;margin:0 0 24px}
table{width:100%;border-collapse:collapse;margin-bottom:24px}td{padding:8px 10px;border-bottom:1px solid #eee;vertical-align:top}
td:first-child{font-weight:bold;width:35%}ul{padding-left:18px}li{margin-bottom:6px}
.brand{color:#1c69ec;font-weight:bold}.foot{margin-top:36px;font-size:12px;color:#888}</style></head><body>
<h1>${plan.title}</h1><p class="sub">${plan.short}</p><table>
${rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
</table><h3>${L('Included', 'शामिल है')}</h3><ul>
${plan.details.features.map((f) => `<li>${lang === 'hi' ? HI_FEATURE[f] ?? f : f}</li>`).join('')}
</ul><p class="foot">cgphotopedia · ${SITE.phone} · ${SITE.email}<br>${L('Prices are indicative and may vary by date and district.', 'कीमतें तय हैं और तारीख व जिले के अनुसार बदल सकती हैं।')}</p>
<script>window.onload=function(){window.print()}</script></body></html>`);
  w.document.close();
}

function PlanCard({ plan, index }: { plan: ServicePlan; index: number }) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <article style={{ animationDelay: `${index * 60}ms` }} className="card overflow-hidden animate-slide-up flex flex-col">
      <div className="relative h-44 overflow-hidden">
        <img src={plan.image} alt={plan.title} loading="lazy" className="h-full w-full object-cover" />
        <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${LEVEL_BADGE[plan.level]}`}>
          {LEVEL_META[plan.level].label}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-neutral-950/60 backdrop-blur px-3 py-1 text-xs font-semibold text-white">
          Rs. {plan.price.toLocaleString('en-IN')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          {plan.type === 'photography' ? (
            <><Camera size={13} /> {t('photography')}</>
          ) : (
            <><Clapperboard size={13} /> {t('cinematography')}</>
          )}
        </div>
        <h3 className="mt-1.5 font-display text-lg font-bold leading-tight">{plan.title}</h3>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{plan.short}</p>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-neutral-600 dark:text-neutral-300">
          <span className="flex items-center gap-1.5"><Clock size={13} className="text-primary-500" /> {plan.details.hours}</span>
          <span className="flex items-center gap-1.5"><Users size={13} className="text-primary-500" /> {plan.details.crew}</span>
          {plan.details.photos !== 'Not included' && (
            <span className="flex items-center gap-1.5"><Images size={13} className="text-primary-500" /> {plan.details.photos}</span>
          )}
          {plan.details.video !== 'Not included' && (
            <span className="flex items-center gap-1.5"><Video size={13} className="text-primary-500" /> {plan.details.video}</span>
          )}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-3 flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950/50 transition-colors"
          aria-expanded={open}
        >
          {t('details')}
          <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <ul className="mt-2 space-y-1.5 animate-fade-in">
            {plan.details.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                <Check size={13} className="mt-0.5 shrink-0 text-emerald-500" />
                {lang === 'hi' ? HI_FEATURE[f] ?? f : f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
          <a href={whatsappLink(SITE.whatsapp, plan)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
            <MessageCircle size={16} /> {t('bookWa')}
          </a>
          <button onClick={() => downloadPlanPdf(plan, lang)} className="btn-outline !px-3" title={t('downloadPdf')}>
            <FileDown size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const { t } = useLang();
  const [plans, setPlans] = useState<ServicePlan[]>(SERVICE_PLANS);
  const [level, setLevel] = useState<ServiceLevel | 'all'>('all');
  const [type, setType] = useState<Filter>('all');
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    fetchServicePlans().then(setPlans);
  }, []);

  const filtered = useMemo(
    () =>
      plans
        .filter((p) => (level === 'all' ? true : p.level === level))
        .filter((p) => (type === 'all' ? true : p.type === type))
        .sort((a, b) => a.price - b.price),
    [plans, level, type],
  );

  const downloadAllPdf = () => {
    setPdfLoading(true);
    setTimeout(() => {
      const w = window.open('', '_blank', 'width=800,height=900');
      if (w) {
        const html = filtered
          .map(
            (p) => `<div style="page-break-after:always;padding:40px;font-family:Arial,sans-serif">
<h1>${p.title}</h1><p style="color:#555">${p.short}</p>
<table style="width:100%;border-collapse:collapse">
<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Level</td><td style="padding:8px;border-bottom:1px solid #eee">${LEVEL_META[p.level].label}</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Price</td><td style="padding:8px;border-bottom:1px solid #eee">Rs. ${p.price.toLocaleString('en-IN')}</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Hours</td><td style="padding:8px;border-bottom:1px solid #eee">${p.details.hours}</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Crew</td><td style="padding:8px;border-bottom:1px solid #eee">${p.details.crew}</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Photos</td><td style="padding:8px;border-bottom:1px solid #eee">${p.details.photos}</td></tr>
<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold">Video</td><td style="padding:8px;border-bottom:1px solid #eee">${p.details.video}</td></tr>
</table><ul>${p.details.features.map((f) => `<li>${f}</li>`).join('')}</ul></div>`,
          )
          .join('');
        w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>cgphotopedia — Services</title></head>
<body style="margin:0"><div style="padding:40px;font-family:Arial,sans-serif"><h1>cgphotopedia Services</h1><p>All plans, ${new Date().toLocaleDateString('en-IN')}</p></div>${html}</body></html>`);
        w.document.close();
        setTimeout(() => w.print(), 400);
      }
      setPdfLoading(false);
    }, 100);
  };

  return (
    <div className="px-4 py-5 animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">{t('servicesTitle')}</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{t('servicesSub')}</p>
        </div>
        <button onClick={downloadAllPdf} className="btn-primary shrink-0 !px-3" disabled={pdfLoading}>
          {pdfLoading ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
          <span className="hidden sm:inline">{t('downloadPdf')}</span>
        </button>
      </div>

      <div className="flex flex-col gap-2.5 pb-2 sticky top-16 z-20 -mx-4 px-4 bg-neutral-50/90 dark:bg-neutral-950/90 backdrop-blur py-2 mt-2">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all' as Filter, label: t('allTypes') },
              { id: 'photography' as Filter, label: t('photography') },
              { id: 'cinematography' as Filter, label: t('cinematography') },
            ]
          ).map(({ id, label }) => (
            <button key={id} onClick={() => setType(id)} className={`chip whitespace-nowrap ${type === id ? 'chip-active' : ''}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {(['all', ...SERVICE_LEVELS] as const).map((id) => (
            <button key={id} onClick={() => setLevel(id)}
                    className={`chip whitespace-nowrap ${level === id ? 'chip-active' : ''}`}>
              {id === 'all'
                ? t('allLevels')
                : t(id === 'basic' ? 'basic' : id === 'premium' ? 'premium' : 'elite')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 pt-2 pb-4">
        {filtered.map((plan, i) => (
          <PlanCard key={plan.id} plan={plan} index={i} />
        ))}
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-neutral-400">{t('noPlans')}</p>
        )}
      </div>
    </div>
  );
}
