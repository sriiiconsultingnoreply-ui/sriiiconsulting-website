-- Ensure newer template style columns exist for Supabase-backed CRM template saves.
alter table if exists public.crm_email_templates
  add column if not exists border_color text not null default '',
  add column if not exists border_width text not null default '',
  add column if not exists border_radius text not null default '',
  add column if not exists font_family text not null default '';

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
  'hosts_got_hustle_1_welcome',
  'Hosts Got Hustle 1 - Welcome & Opportunity',
  'Intro email for FIFA hosting opportunity campaign.',
  '{{firstName}}, could your space create income during FIFA?',
  $$Hi {{firstName}},

Thank you for checking out our Philly’s Hosts Got Hustle campaign.

With FIFA and increased tourism activity coming to Philadelphia, many people are beginning to explore how hosting on Airbnb could create additional income opportunities.

At {{siteName}}, we’re helping community members learn how to:
- Prepare a space for hosting
- Understand what makes a good listing
- Explore co-hosting support
- Host smarter without feeling overwhelmed

Whether you’re simply curious or seriously considering hosting, we’d love to support you.

We’ll also be hosting upcoming information sessions focused on:
- Beginner-friendly hosting tips
- FIFA travel demand opportunities
- Co-hosting support systems
- Preparing your home or space
- Hosting smarter, not harder

Reserve your spot here:
{{webinarLink}}

If you’d like to learn more or begin exploring hosting, use my Airbnb link below so we can connect directly on the platform:
{{airbnbLink}}

Best,
{{senderName}}
{{siteName}}$$,
  'https://kommodo.ai/i/HSDUKBZSRBEDzgbjiVA6',
  '#0f172a',
  '#f8fafc',
  '#111827',
  '#0f172a',
  '#e5e7eb',
  '1',
  '12',
  'Arial, sans-serif',
  now()
),
(
  'hosts_got_hustle_2_support',
  'Hosts Got Hustle 2 - Hosting Support',
  'Support-focused message for new hosts.',
  'Hosting doesn’t have to feel overwhelming',
  $$Hi {{firstName}},

One thing many first-time hosts discover is that they do not have to figure everything out alone.

Some people:
- Manage their listing themselves
- Use co-hosting support
- Get help with setup and guest communication
- Start small and grow over time

At {{siteName}}, we’re focused on helping people think through what hosting could realistically look like for them.

Questions we often help people explore:
- Is my space a good fit?
- What should I do before listing?
- How much support might I need?
- How can I prepare for FIFA visitors?
- Could co-hosting make this easier?

Reserve your spot here:
{{webinarLink}}

If you’re interested in learning more, use my Airbnb link below so we can connect directly:
{{airbnbLink}}

Best,
{{senderName}}
{{siteName}}$$,
  'https://kommodo.ai/i/HSDUKBZSRBEDzgbjiVA6',
  '#0f172a',
  '#f8fafc',
  '#111827',
  '#0f172a',
  '#e5e7eb',
  '1',
  '12',
  'Arial, sans-serif',
  now()
),
(
  'hosts_got_hustle_3_fifa_neighborhood',
  'Hosts Got Hustle 3 - FIFA Neighborhood Opportunity',
  'Neighborhood-level FIFA demand email.',
  'Is your neighborhood ready for FIFA visitors?',
  $$Hi {{firstName}},

As Philadelphia prepares for FIFA-related tourism activity, certain neighborhoods may see increased demand for short-term stays.

Many people are now exploring:
- Hosting opportunities
- Preparing guest-ready spaces
- Co-hosting support
- Supplemental income opportunities tied to tourism

What’s exciting is that hosting can look different for different people.

Some hosts want to be fully hands-on. Others want support managing the process. Both approaches can work.

At {{siteName}}, we believe preparation and education are key.

Reserve your spot here:
{{webinarLink}}

If you’re interested in exploring whether hosting may be a fit for your space, use my Airbnb link below to connect:
{{airbnbLink}}

Best,
{{senderName}}
{{siteName}}$$,
  'https://kommodo.ai/i/HSDUKBZSRBEDzgbjiVA6',
  '#0f172a',
  '#f8fafc',
  '#111827',
  '#0f172a',
  '#e5e7eb',
  '1',
  '12',
  'Arial, sans-serif',
  now()
),
(
  'hosts_got_hustle_4_hospitality',
  'Hosts Got Hustle 4 - Hosting Is Hospitality',
  'Brand and purpose message beyond income.',
  'Hosting is more than income',
  $$Hi {{firstName}},

Hosting is not only about creating an income opportunity. It is also about hospitality, preparation, and helping visitors experience Philadelphia in a meaningful way.

As more people come to the city, local hosts may have the opportunity to:
- Share their neighborhoods
- Support local tourism
- Create flexible income
- Build hosting skills
- Learn systems that make hosting easier

Through Philly’s Hosts Got Hustle, we want to help people approach hosting thoughtfully and sustainably.

Reserve your spot here:
{{webinarLink}}

Use my Airbnb link below to continue exploring:
{{airbnbLink}}

Best,
{{senderName}}
{{siteName}}$$,
  'https://kommodo.ai/i/HSDUKBZSRBEDzgbjiVA6',
  '#0f172a',
  '#f8fafc',
  '#111827',
  '#0f172a',
  '#e5e7eb',
  '1',
  '12',
  'Arial, sans-serif',
  now()
),
(
  'hosts_got_hustle_5_final_nudge',
  'Hosts Got Hustle 5 - Final Nudge',
  'Final reminder for campaign sequence.',
  'Final nudge: are you still thinking about hosting?',
  $$Hi {{firstName}},

I wanted to send one final nudge in case hosting is still on your mind.

With FIFA coming to Philadelphia, this may be a good time to explore whether your space could be guest-ready or whether co-hosting support could make the process easier.

You do not need to have everything figured out today. The first step is simply learning what is possible and deciding whether hosting fits your goals, space, and capacity.

If you’re ready to take a closer look, use my Airbnb link below so we can connect directly on the platform:
{{referralLink}}

Thanks again for your interest in Philly’s Hosts Got Hustle.

Best,
{{senderName}}
{{siteName}}$$,
  'https://kommodo.ai/i/HSDUKBZSRBEDzgbjiVA6',
  '#0f172a',
  '#f8fafc',
  '#111827',
  '#0f172a',
  '#e5e7eb',
  '1',
  '12',
  'Arial, sans-serif',
  now()
)
on conflict (id) do update set
  label = excluded.label,
  description = excluded.description,
  subject = excluded.subject,
  body = excluded.body,
  logo_url = excluded.logo_url,
  primary_color = excluded.primary_color,
  background_color = excluded.background_color,
  text_color = excluded.text_color,
  button_color = excluded.button_color,
  border_color = excluded.border_color,
  border_width = excluded.border_width,
  border_radius = excluded.border_radius,
  font_family = excluded.font_family,
  updated_at = now();
