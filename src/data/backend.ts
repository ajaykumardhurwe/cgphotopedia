import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SERVICE_PLANS, type ServicePlan } from './servicePlans';
import type { CommunityPost } from './types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Present in the hosted environment; absent locally. Pages fall back to
// demo data when it's missing so the frontend always renders.
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// Google Apps Script web app that appends post submissions to the owner's
// Google Sheet. Public endpoint, not a secret.
export const POSTS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxFoyaNUOwVPkRjVbuknnw49T8hz2FsTcIjtswCHKPE2h0m8h1d9rPPeEAnfNwWrik_/exec';

// Published CSV view of that same sheet, used as a secondary read source.
const POSTS_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTxIZqQeZ4TmK-b04WhJKiCDRPiXm2T6g6PaFvuDXGoEGKnMeKsRm6FZ5-iqfEfEKLB4VfBW_DMRYnf/pub?gid=0&single=true&output=csv';

export interface SubmitResult {
  saved: boolean;
  sheetSaved: boolean;
  dbSaved: boolean;
}

export async function submitPost(payload: Record<string, unknown>): Promise<SubmitResult> {
  const [sheetSaved, dbSaved] = await Promise.allSettled([
    postToSheet(payload),
    postToDb(payload),
  ]);
  return {
    sheetSaved: sheetSaved.status === 'fulfilled' && sheetSaved.value,
    dbSaved: dbSaved.status === 'fulfilled' && dbSaved.value,
    saved: (sheetSaved.status === 'fulfilled' && sheetSaved.value) || (dbSaved.status === 'fulfilled' && dbSaved.value),
  };
}

async function postToSheet(payload: Record<string, unknown>): Promise<boolean> {
  try {
    // "no-cors" keeps the browser from blocking Apps Script's opaque response,
    // but it also means we can never confirm the write actually landed.
    await fetch(POSTS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(payload),
    });
    return true;
  } catch {
    return false;
  }
}

async function postToDb(payload: Record<string, unknown>): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('community_posts').insert({
    type: payload.type === 'offer' ? 'offer' : 'request',
    name: String(payload.name ?? ''),
    phone: String(payload.phone ?? ''),
    district: String(payload.district ?? ''),
    category: String(payload.category ?? ''),
    message: String(payload.message ?? ''),
  });
  return !error;
}

export async function fetchServicePlans(): Promise<ServicePlan[]> {
  if (!supabase) return SERVICE_PLANS;
  const { data, error } = await supabase
    .from('service_plans')
    .select('*')
    .order('price', { ascending: true });
  if (error || !data?.length) return SERVICE_PLANS;
  return data as unknown as ServicePlan[];
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  row.push(field);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

const colIndex = (header: string[], names: string[]) =>
  header.findIndex((h) => names.includes(h));

export async function fetchSheetPosts(): Promise<CommunityPost[]> {
  const res = await fetch(POSTS_SHEET_CSV_URL + '&t=' + Date.now(), { cache: 'no-store' });
  if (!res.ok) throw new Error(`Sheet fetch failed (${res.status})`);
  const rows = parseCsv(await res.text());
  if (rows.length < 2) return [];

  const header = rows[0].map((h) => h.trim().toLowerCase());
  const iType = colIndex(header, ['type']);
  const iName = colIndex(header, ['name', 'your name']);
  const iPhone = colIndex(header, ['phone', 'whatsapp number', 'mobile', 'whatsapp']);
  const iDistrict = colIndex(header, ['district']);
  const iCategory = colIndex(header, ['category']);
  const iMessage = colIndex(header, ['message', 'what do you need', 'what do you offer', 'description']);
  const iTime = colIndex(header, ['submittedat', 'submitted at', 'timestamp', 'date']);

  return rows
    .slice(1)
    .map((row, i): CommunityPost => ({
      id: `sheet-${i}`,
      type: (row[iType] ?? '').trim().toLowerCase() === 'offer' ? 'offer' : 'request',
      name: (iName >= 0 ? row[iName] : '') || 'Anonymous',
      phone: (iPhone >= 0 ? row[iPhone] : '').trim(),
      district: (iDistrict >= 0 ? row[iDistrict] : '').trim(),
      category: (iCategory >= 0 ? row[iCategory] : '').trim(),
      message: (iMessage >= 0 ? row[iMessage] : '').trim(),
      created_at: iTime >= 0 ? row[iTime] : undefined,
    }));
}

export async function fetchDbPosts(): Promise<CommunityPost[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('community_posts')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as CommunityPost[];
}

export async function createPost(input: Omit<CommunityPost, 'id' | 'created_at'>): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('community_posts').insert(input);
  return !error;
}

export interface EditorInput {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  youtube: string;
  facebook: string;
  kind: 'photo' | 'video' | 'both';
  district: string;
}

export async function fetchEditors(district?: string): Promise<EditorRow[]> {
  if (!supabase) return [];
  let q = supabase
    .from('editors')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);
  if (district) q = q.eq('district', district);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as EditorRow[];
}

export async function registerEditor(input: EditorInput): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('editors').insert(input);
  return !error;
}

export interface EditorRow {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  youtube: string;
  facebook: string;
  kind: 'photo' | 'video' | 'both';
  district: string;
  created_at?: string;
}

export interface PhotographerInput {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  youtube: string;
  facebook: string;
  studio: string;
  district: string;
}

export interface PhotographerRow {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  youtube: string;
  facebook: string;
  studio: string;
  district: string;
  created_at?: string;
}

export async function fetchPhotographers(district?: string): Promise<PhotographerRow[]> {
  if (!supabase) return [];
  let q = supabase
    .from('photographers')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);
  if (district) q = q.eq('district', district);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as PhotographerRow[];
}

export async function registerPhotographer(input: PhotographerInput): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('photographers').insert(input);
  return !error;
}

export interface ShortFilmInput {
  title: string;
  creator: string;
  url: string;
  platform: 'youtube' | 'instagram';
  district: string;
  description: string;
}

export interface ShortFilmRow extends ShortFilmInput {
  id: string;
  created_at?: string;
}

export async function fetchShortFilms(district?: string): Promise<ShortFilmRow[]> {
  if (!supabase) return [];
  let q = supabase
    .from('short_films')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);
  if (district) q = q.eq('district', district);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as ShortFilmRow[];
}

export async function submitShortFilm(input: ShortFilmInput): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('short_films').insert(input);
  return !error;
}

// Extract the embeddable player URL from a pasted YouTube/Instagram link.
export function embedUrl(raw: string, platform: 'youtube' | 'instagram'): string {
  if (platform === 'youtube') {
    const m = raw.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/);
    return m ? `https://www.youtube.com/embed/${m[1]}` : raw;
  }
  const m = raw.match(/instagram\.com\/(reel|p)\/([\w-]+)/);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed` : raw;
}

export function detectPlatform(raw: string): 'youtube' | 'instagram' {
  return /instagram\.com/.test(raw) ? 'instagram' : 'youtube';
}
