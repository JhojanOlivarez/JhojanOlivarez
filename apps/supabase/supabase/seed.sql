insert into public.profiles (id, email, display_name)
values
  ('00000000-0000-0000-0000-000000000000', 'demo@example.com', 'Demo User')
on conflict (id) do nothing;
