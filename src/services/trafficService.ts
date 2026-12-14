import { isSupabaseConfigured, supabase } from '../lib/supabase';
export interface TrafficDay { day: string; visits: number; page_views: number; }
const rpcClient = supabase as unknown as {
 rpc(name: 'track_site_visit', args: { p_visit: string; p_path: string }): PromiseLike<{data: null; error: {message:string} | null}>;
 rpc(name: 'site_traffic_daily', args: { p_days: number }): PromiseLike<{data: TrafficDay[] | null; error: {message:string} | null}>;
};
const publicPaths = new Set(['/', '/talents','/opportunites','/structures','/ecosysteme','/marketplace','/boutiques','/evenements','/actualites','/partenaires','/confiance','/confidentialite','/comparer']);
export function trafficPath(pathname: string): string | null {
 const path=pathname.replace(/\/+$/, '') || '/';
 if(publicPaths.has(path)) return path;
 for(const [prefix,label] of [['/talents/','/talents/:profil'],['/opportunites/','/opportunites/:offre'],['/structures/','/structures/:fiche']]) if(path.startsWith(prefix)) return label;
 return null;
}
let recentPath='', recentTime=0;
export async function recordVisit(pathname: string) {
 if(!isSupabaseConfigured || !['ttalent.pro','www.ttalent.pro'].includes(location.hostname) || navigator.doNotTrack==='1' || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl) return;
 const path=trafficPath(pathname); if(!path) return;
 const now=Date.now(); if(path===recentPath && now-recentTime<2000)return;
 let visit: string;
 try {const day=new Date().toISOString().slice(0,10);const key='tt-traffic-'+day;visit=sessionStorage.getItem(key)||crypto.randomUUID(); for(let i=sessionStorage.length-1;i>=0;i--){const k=sessionStorage.key(i);if(k?.startsWith('tt-traffic-')&&k!==key)sessionStorage.removeItem(k);}sessionStorage.setItem(key,visit);}catch{return;}
 recentPath=path;recentTime=now;
 // Telemetry is best effort: it must never block navigation or authentication.
 try {await rpcClient.rpc('track_site_visit',{p_visit:visit,p_path:path});}catch{/* Offline/ad blockers: ignore. */}
}
export async function loadTraffic(days: number): Promise<TrafficDay[]> {
 if(!isSupabaseConfigured)throw new Error('Le service de statistiques n’est pas configuré.');
 const {data,error}=await rpcClient.rpc('site_traffic_daily',{p_days:days});
 if(error)throw new Error('Statistiques indisponibles. Vérifiez la connexion et l’activation du suivi sur le serveur.');
 return data||[];
}
