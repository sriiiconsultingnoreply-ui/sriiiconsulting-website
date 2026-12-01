insert into public.crm_email_templates (
  id,
  label,
  description,
  subject,
  body,
  logo_url,
  primary_color,
  background_color,
  text_color,
  button_color,
  border_color,
  border_width,
  border_radius,
  font_family,
  updated_at
)
values
(
  'host_earn_webinar_reminder_60min',
  'Host & Earn Webinar — 60 min reminder',
  'Final reminder one hour before the Host & Earn live session.',
  'We''re live in 1 hour — Host & Earn Webinar',
  $$Hi {{firstName}},

We're going live in 1 hour for the Host & Earn Webinar.

Tonight, I'll show you how hosts in Philly and other FIFA 2026 markets can think smarter about guest readiness, pricing, and positioning for major travel demand.

Starts: 7:00 PM EST

Join Zoom:
{{zoomJoinLink}}

Bring your notes. Bring your questions. Let's get to work.

See you inside,
Coach Reed
Philly Host Got Hustle

Educational session only. Results vary. Not affiliated with Airbnb.$$,
  'https://i.imgur.com/skrct9t.jpeg',
  '#0f172a', '#f8fafc', '#111827', '#0f172a', '#e5e7eb', '1', '12', 'Arial, sans-serif',
  now()
),
(
  'host_earn_webinar_reminder_15min',
  'Host & Earn Webinar — 15 min reminder',
  'Short reminder fifteen minutes before the Host & Earn live session.',
  '15 minutes — grab your seat',
  $$Hi {{firstName}},

We're starting in 15 minutes.

Join the Host & Earn Webinar here:
{{zoomJoinLink}}

Meeting ID: 841 7447 5918
Passcode: 660435

Come ready to learn how to move like a prepared host in Philly or any FIFA market.

See you on Zoom,
Coach Reed
Philly Host Got Hustle$$,
  'https://i.imgur.com/skrct9t.jpeg',
  '#0f172a', '#f8fafc', '#111827', '#0f172a', '#e5e7eb', '1', '12', 'Arial, sans-serif',
  now()
),
(
  'host_earn_webinar_reminder_post',
  'Host & Earn Webinar — post session',
  'Thank-you and next step after the Host & Earn webinar.',
  'You showed up — now take the next step',
  $$Hi {{firstName}},

Thank you for attending or registering for the Host & Earn Webinar.

For everyone who joined live — big respect. You showed up ready to learn, and that momentum matters.

For those who couldn't make it, no worries — we'll send the replay video out later.

In the meantime, you can use my Airbnb host referral link to access white-glove Host Ambassador support:

Start here:
{{AirbnbReferralLink}}

Whether you're in Philly or another FIFA 2026 market, now is the time to get informed, get prepared, and move with purpose.

Let's keep building,
Coach Reed
Philly Host Got Hustle

Educational support only. Results vary. Not affiliated with Airbnb.$$,
  'https://i.imgur.com/skrct9t.jpeg',
  '#0f172a', '#f8fafc', '#111827', '#0f172a', '#e5e7eb', '1', '12', 'Arial, sans-serif',
  now()
)
on conflict (id) do update set
  label = excluded.label,
  description = excluded.description,
  subject = excluded.subject,
  body = excluded.body,
  updated_at = excluded.updated_at;
