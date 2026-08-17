import crypto from "node:crypto";
import {getSupabase,json,normalizePlayerName} from "./_shared.mjs";

function ext(mime){
  return String(mime||"").includes("mp4") ? "mp4" : "webm";
}

export default async(req)=>{
  if(req.method!=="POST")return json({error:"Method not allowed."},405);

  try{
    const body=await req.json();
    const playerName=normalizePlayerName(body.playerName);
    if(!playerName)return json({error:"Player name is required."},400);

    const mime=String(body.mimeType||"video/webm").split(";")[0];
    if(!["video/webm","video/mp4"].includes(mime)){
      return json({error:"Unsupported video format: "+mime},400);
    }

    const supabase=getSupabase();

    const {data:bucket,error:bucketError}=await supabase.storage.getBucket("game-recordings");
    if(bucketError || !bucket){
      throw new Error("Supabase bucket 'game-recordings' was not found.");
    }

    const path=`attempts/${crypto.randomUUID()}.${ext(mime)}`;

    const {data,error}=await supabase.storage
      .from("game-recordings")
      .createSignedUploadUrl(path,{upsert:false});

    if(error)throw error;

    return json({
      path:data.path,
      signedUrl:data.signedUrl
    });
  }catch(error){
    console.error(error);
    return json({
      error:"Could not prepare recording upload: "+(error?.message||"Unknown error")
    },500);
  }
};

export const config={path:"/.netlify/functions/create-upload"};
