create extension if not exists pgcrypto;
create table if not exists public.game_results (
  id uuid primary key default gen_random_uuid(), player_name text not null, player_key text not null unique,
  score integer not null check(score>=0), avg_response_time numeric(8,3) not null check(avg_response_time>=0),
  level smallint not null check(level between 1 and 3), hits integer not null default 0, misses integer not null default 0,
  accuracy numeric(6,2) not null default 0 check(accuracy between 0 and 100), best_streak integer not null default 0,
  recording_path text not null, recording_mime text, played_on date not null default ((now() at time zone 'Asia/Manila')::date),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
alter table public.game_results enable row level security;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('game-recordings','game-recordings',false,52428800,array['video/webm','video/mp4']) on conflict(id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
create or replace function public.consider_best_result(p_player_name text,p_player_key text,p_score integer,p_avg_response_time numeric,p_level smallint,p_hits integer,p_misses integer,p_accuracy numeric,p_best_streak integer,p_recording_path text,p_recording_mime text)
returns table(accepted boolean,old_recording_path text) language plpgsql security definer set search_path=public as $$
declare existing public.game_results%rowtype; old_path text;
begin
 select * into existing from public.game_results where player_key=p_player_key for update;
 if not found then
  insert into public.game_results(player_name,player_key,score,avg_response_time,level,hits,misses,accuracy,best_streak,recording_path,recording_mime,played_on,created_at,updated_at)
  values(p_player_name,p_player_key,p_score,p_avg_response_time,p_level,p_hits,p_misses,p_accuracy,p_best_streak,p_recording_path,p_recording_mime,(now() at time zone 'Asia/Manila')::date,now(),now());
  return query select true,null::text; return;
 end if;
 old_path:=existing.recording_path;
 if p_score>existing.score or (p_score=existing.score and p_avg_response_time<existing.avg_response_time) then
  update public.game_results set player_name=p_player_name,score=p_score,avg_response_time=p_avg_response_time,level=p_level,hits=p_hits,misses=p_misses,accuracy=p_accuracy,best_streak=p_best_streak,recording_path=p_recording_path,recording_mime=p_recording_mime,played_on=(now() at time zone 'Asia/Manila')::date,updated_at=now() where player_key=p_player_key;
  return query select true,old_path;
 else return query select false,old_path; end if;
end;$$;
revoke all on function public.consider_best_result(text,text,integer,numeric,smallint,integer,integer,numeric,integer,text,text) from public,anon,authenticated;
grant execute on function public.consider_best_result(text,text,integer,numeric,smallint,integer,integer,numeric,integer,text,text) to service_role;
drop index if exists public.game_results_daily_rank_idx;
create index if not exists game_results_global_rank_idx on public.game_results(score desc,avg_response_time asc);


-- ================================================================
-- GLOBAL TOP 10 FOR THE HTML
-- Safe to call with the browser publishable key.
-- Recording paths are NOT exposed.
-- ================================================================
create or replace function public.get_global_leaderboard()
returns table(
  player_name text,
  score integer,
  avg_response_time numeric,
  level smallint
)
language sql
stable
security definer
set search_path = public
as $$
  select
    g.player_name,
    g.score,
    g.avg_response_time,
    g.level
  from public.game_results g
  order by g.score desc, g.avg_response_time asc, g.updated_at asc
  limit 10;
$$;

revoke all on function public.get_global_leaderboard() from public;
grant execute on function public.get_global_leaderboard() to anon, authenticated;
