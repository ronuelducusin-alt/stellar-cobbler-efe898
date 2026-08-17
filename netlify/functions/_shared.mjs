import { createClient } from "@supabase/supabase-js";
export function getSupabase(){const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error("Missing Supabase env vars");return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})}
export function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}})}
export function manilaDate(){const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Manila",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const m=Object.fromEntries(parts.map(p=>[p.type,p.value]));return `${m.year}-${m.month}-${m.day}`}
export function normalizePlayerName(v){return String(v||"").normalize("NFKC").replace(/\s+/g," ").trim().slice(0,40)}
export function playerKeyFromName(v){return normalizePlayerName(v).toLocaleLowerCase("en-US")}
export async function getLeaderboard(s){const {data,error}=await s.from("game_results").select("player_name,score,avg_response_time,level,played_on").order("score",{ascending:false}).order("avg_response_time",{ascending:true}).limit(10);if(error)throw error;return data||[]}
