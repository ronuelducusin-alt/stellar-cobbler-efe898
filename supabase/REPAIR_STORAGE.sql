-- Run this once if the game-recordings bucket already exists.
update storage.buckets
set
  public = false,
  file_size_limit = 52428800,
  allowed_mime_types = array['video/webm','video/mp4']
where id = 'game-recordings';

select id,name,public,file_size_limit,allowed_mime_types
from storage.buckets
where id = 'game-recordings';
