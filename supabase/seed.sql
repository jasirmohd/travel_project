-- Insert sample flight fares
insert into public.flight_fares (origin, destination, airline, travel_date, price, currency, status)
values
  ('Delhi', 'Dubai', 'Emirates', '2025-06-15', 25000, 'INR', 'active'),
  ('Mumbai', 'London', 'British Airways', '2025-07-01', 55000, 'INR', 'hot_deal'),
  ('Bangalore', 'Singapore', 'Singapore Airlines', '2025-05-20', 30000, 'INR', 'active'),
  ('Chennai', 'Bangkok', 'Thai Airways', '2025-04-10', 18000, 'INR', 'expired');

-- Note: You need to manually create a user in Authentication tab, 
-- then grab their UUID to insert into profiles for admin testing.
-- insert into public.profiles (id, role) values ('USER_UUID_HERE', 'admin');
