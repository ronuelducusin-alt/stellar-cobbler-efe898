import {getSupabase,json} from "./_shared.mjs";

export default async()=>{
  try{
    const supabase=getSupabase();

    const {data:bucket,error:bucketError}=await supabase.storage.getBucket("game-recordings");
    if(bucketError || !bucket){
      return json({
        ok:false,
        message:"game-recordings bucket not found.",
        detail:bucketError?.message||null
      },500);
    }

    const {data:files,error:listError}=await supabase.storage
      .from("game-recordings")
      .list("attempts",{limit:5,sortBy:{column:"created_at",order:"desc"}});

    if(listError){
      return json({
        ok:false,
        message:"Bucket exists but files could not be listed.",
        detail:listError.message
      },500);
    }

    return json({
      ok:true,
      bucket:{
        id:bucket.id,
        public:bucket.public,
        file_size_limit:bucket.file_size_limit,
        allowed_mime_types:bucket.allowed_mime_types
      },
      recent_files:(files||[]).map(f=>({
        name:f.name,
        created_at:f.created_at,
        size:f.metadata?.size||null
      }))
    });
  }catch(error){
    console.error(error);
    return json({ok:false,message:error?.message||"Storage health check failed."},500);
  }
};

export const config={path:"/.netlify/functions/storage-health"};
