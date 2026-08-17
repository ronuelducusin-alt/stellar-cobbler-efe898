# DEPLOY CHECKLIST

- [ ] Create Supabase project
- [ ] Run `supabase/setup.sql`
- [ ] Confirm `game_results` table exists
- [ ] Confirm private `game-recordings` bucket exists
- [ ] Copy `SUPABASE_URL`
- [ ] Copy `SUPABASE_SECRET_KEY`
- [ ] Create GitHub repository
- [ ] Upload this project's files/folders to repository root
- [ ] Import GitHub repository into Netlify
- [ ] Add both Supabase environment variables in Netlify
- [ ] Redeploy
- [ ] Open Netlify HTTPS link
- [ ] Test YES camera/microphone permission flow
- [ ] Test NO camera permission flow
- [ ] Finish one game
- [ ] Confirm score saved in Supabase
- [ ] Confirm recording saved in Supabase Storage
- [ ] Confirm Global Top 10 shows the result
