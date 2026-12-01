-- Add new Airbnb referral nurture templates into CRM email templates.
-- Run this migration with the Supabase migrations CLI or SQL editor.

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
  'airbnb_referral_webinar_replay',
  'Airbnb Referral Webinar Replay',
  'Replay email for the Airbnb referral webinar nurture sequence.',
  'Watch the training: your Airbnb hosting opportunity',
  $$Hi {{firstName}},

The truth is that successful hosts rarely start with all the answers.

They:

• Learn the basics
• Ask questions
• Connect with experienced hosts
• Take action before everything feels perfect

You don't need to have everything figured out today.

You simply need to start learning.

Watch the Training:
{{WebinarReplayLink}}

And join us at our upcoming live workshop where we'll discuss what new hosts should know before getting started.

— Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'airbnb_referral_your_home_your_hustle',
  'Your Home. Your Hustle. Your Opportunity.',
  'Workshop invitation email driving hosts to the live workshop through existing space opportunity.',
  'What if your next opportunity is already under your roof?',
  $$Hi {{firstName}},

Many people spend their time looking for the next opportunity.

A promotion.

A second job.

A side hustle.

An investment.

But sometimes opportunity is already closer than we think.

For many hosts, it starts with a space they already have.

Maybe it's:

• A spare bedroom
• A basement apartment
• A guest suite
• A property sitting underutilized

Hosting isn't for everyone.

But learning what's possible is for everyone.

That's why we're inviting you to join our upcoming live workshop.

Reserve Your Seat:
{{WorkshopLink}}

We'll help you better understand your options and whether hosting aligns with your goals.

— Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'airbnb_referral_live_workshop_invite',
  'Invitation to Join Us Live',
  'Live workshop invitation email for hosts exploring Airbnb opportunities.',
  'Don''t wait for opportunity. Create it.',
  $$Hi {{firstName}},

Over the past few weeks, we've shared stories, insights, and lessons from people exploring hosting.

One thing keeps showing up:

Opportunity rarely arrives when we're waiting for it.

It often begins when we decide to look at what we already have differently.

For some people, that's a skill.

For others, it's a relationship.

And for many hosts, it starts with space they already have.

If you've been curious about hosting, this is your invitation to learn more.

Join us for our upcoming live workshop where we'll discuss:

• What hosting actually looks like
• Common misconceptions
• Guest experience basics
• How successful hosts think about hospitality
• Next steps for aspiring hosts

Save Your Seat:
{{WorkshopLink}}

We look forward to seeing you there.

Work Smarter, Not Harder.

— Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'opportunity_builder_thank_you',
  'Opportunity Builder Thank You',
  'Thank-you email for supporters of the Opportunity Builder program.',
  'You Helped Build This. Thank You.',
  $$Hi {{firstName}},

Before I ask you to do anything, I simply want to say thank you.

Because of people like you, Sriii Consulting has been able to do far more than deliver programs—we've been able to create opportunities.

Over the past year, we've helped young people discover their strengths, think like entrepreneurs, develop real-world skills, and begin believing in possibilities they may never have imagined.

This summer, I'm seeing that transformation happen once again through our Opportunity Builders Summer Program.

Watching students move from ideas to action reminds me why I began this work in the first place.

It also reminds me that none of this happens alone.

It happens because people like you choose to believe in young people before they fully believe in themselves.

Thank you for being part of that story.

Over the next few weeks I'll share where we're headed next and how we're creating even more opportunities through our new Opportunity Builder Micro Grant Fund.

For today...

I simply wanted to say thank you.

With gratitude,

Coach Sam Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'opportunity_builder_opportunity_doesnt_knock',
  'Opportunity Builder Invitation',
  'Invitation email introducing the Opportunity Builder Micro Grant Fund and upcoming celebration.',
  'Opportunity Doesn''t Always Knock...',
  $$Hi {{firstName}},

People often say opportunity knocks.

I've discovered something different.

Opportunity usually starts exactly where we are.

That's become the philosophy behind everything we're building at Sriii Consulting.

When young people receive encouragement, coaching, practical experience, and someone willing to invest in their ideas, remarkable things begin to happen.

That's why we're launching the Opportunity Builder Micro Grant Fund.

These aren't simply financial gifts.

They're votes of confidence.

They're saying,

"We believe in you."

On July 23 we'll celebrate this year's Opportunity Builders while introducing the next phase of this work.

I'd love for you to be part of it.

Thank you for continuing this journey with us.

Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'opportunity_builder_micro_grant_launch',
  'Opportunity Builder Micro Grant Launch',
  'Fundraising email asking supporters to help launch the first Opportunity Builder Micro Grants.',
  'Will You Help Launch Our First Opportunity Builder Micro Grants?',
  $$Hi {{firstName}},

Today I'm asking you to help us invest in the next generation of Opportunity Builders.

Our goal is simple.

Raise $2,500.

Those funds will help provide:

• Opportunity Builder Micro Grants

• Youth entrepreneurship coaching

• Mentorship

• Community learning experiences

• Resources that help students continue growing long after the classroom experience ends.

Every gift matters.

$25 encourages.

$50 equips.

$100 helps remove barriers.

Larger gifts help us fund multiple students and expand the program.

If our work has ever inspired you, encouraged you, or reminded you that opportunity begins with community...

Would you consider making a gift today?

[DONATE]

Thank you for believing in the next generation.

Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'opportunity_builder_look_what_you_helped_build',
  'Opportunity Builder Celebration Follow-Up',
  'Thank-you follow-up after the celebration event and campaign update.',
  'Look What You Helped Build',
  $$Hi {{firstName}},

Last night's Opportunity Starts Where You Are celebration reminded me why community matters.

We celebrated students.

Families.

Entrepreneurs.

Partners.

Dreams.

Most importantly...

We celebrated possibility.

Every smile.

Every conversation.

Every student who walked across the stage.

Every parent filled with pride.

Every new partnership.

It happened because people like you have continued believing in this mission.

Whether you attended or simply cheered us on from afar...

Thank you.

If you'd still like to help us fund additional Opportunity Builder Micro Grants, our Giving Tuesday in July campaign continues through August 3.

Together, we're creating opportunities that extend far beyond one evening.

Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'opportunity_builder_still_time_to_change',
  'Opportunity Builder Final Appeal',
  'Closing appeal for the Opportunity Builder Micro Grant campaign.',
  'There''s Still Time to Change One More Life',
  $$Hi {{firstName}},

As our Giving Tuesday in July campaign comes to a close, I keep thinking about one simple truth.

The greatest investment we can make is in people.

Every gift to the Opportunity Builder Micro Grant Fund represents more than dollars.

It represents confidence.

Hope.

Encouragement.

Opportunity.

If you've already given...

Thank you.

If you've been meaning to...

There's still time.

Our campaign closes on August 3.

Would you help us finish strong?

[DONATE NOW]

Together we're proving that...

Opportunity Starts Where You Are.

With gratitude,

Coach Sam Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'opportunity_builder_two_days_left',
  'Opportunity Builder Two Days Left Reminder',
  'Short reminder email sent two days before the campaign closes.',
  'Two Days Left to Invest in an Opportunity Builder',
  $$Hi {{firstName}},

Our Opportunity Builder Micro Grant Campaign ends in just 48 hours.

If you've been considering making a gift, now is the perfect time.

Every dollar helps a young person move from possibility to action.

[Donate Today]

Thank you for believing in the next generation.

Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  'opportunity_builder_last_chance',
  'Opportunity Builder Last Chance',
  'Final campaign email sent on the last day of the drive.',
  'Last Chance to Help an Opportunity Builder',
  $$Hi {{firstName}},

Tonight our campaign closes.

If you'd still like to invest in the next generation of Opportunity Builders, there's still time.

Every gift matters.

Every student matters.

Every opportunity matters.

Thank you for walking this journey with us.

[Donate Now]

Coach Reed$$,
  'https://i.imgur.com/skrct9t.jpeg',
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
  updated_at = excluded.updated_at;
