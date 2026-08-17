import {getSupabase,json,normalizePlayerName,playerKeyFromName,getLeaderboard} from "./_shared.mjs";
function num(v,min,max,f=0){const n=Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):f}
export default async(req)=>{
 if(req.method!=="POST")return json({error:"Method not allowed."},405);
 const s=getSupabase();let path="";let finalized=false;
 try{
  const b=await req.json(),name=normalizePlayerName(b.playerName),key=playerKeyFromName(name);
  if(!name)return json({error:"Player name is required."},400);
  const level=Math.round(num(b.level,1,3,1)),score=Math.round(num(b.score,0,1000000,0)),avg=num(b.avgResponseTime,0,999,999),hits=Math.round(num(b.hits,0,10000,0)),misses=Math.round(num(b.misses,0,10000,0)),accuracy=num(b.accuracy,0,100,0),streak=Math.round(num(b.bestStreak,0,10000,0));
  path=String(b.recordingPath||"");const mime=String(b.recordingMime||"video/webm").split(";")[0];
  if(!path.startsWith("attempts/")||path.includes("..")||!["video/webm","video/mp4"].includes(mime))return json({error:"Invalid recording."},400);
  const {data,error}=await s.rpc("consider_best_result",{p_player_name:name,p_player_key:key,p_score:score,p_avg_response_time:avg,p_level:level,p_hits:hits,p_misses:misses,p_accuracy:accuracy,p_best_streak:streak,p_recording_path:path,p_recording_mime:mime});
  if(error)throw error;
  finalized=true;
  const d=Array.isArray(data)?data[0]:data,accepted=Boolean(d?.accepted),old=d?.old_recording_path||null;
  if(accepted){if(old&&old!==path){const {error:e}=await s.storage.from("game-recordings").remove([old]);if(e)console.error("old recording cleanup",e)}}
  else{const {error:e}=await s.storage.from("game-recordings").remove([path]);if(e)console.error("weaker recording cleanup",e)}
  let leaderboard=[];
  try{leaderboard=await getLeaderboard(s)}catch(e){console.error("leaderboard refresh",e)}
  const rank=leaderboard.findIndex(r=>playerKeyFromName(r.player_name)===key)+1;
  return json({accepted,rank:rank>0?rank:null,leaderboard});
 }catch(e){
  console.error(e);
  if(path&&!finalized){try{await s.storage.from("game-recordings").remove([path])}catch(_){}}
  return json({error:"Could not finalize this game result."},500);
 }
};
export const config={path:"/.netlify/functions/finalize-game"};
