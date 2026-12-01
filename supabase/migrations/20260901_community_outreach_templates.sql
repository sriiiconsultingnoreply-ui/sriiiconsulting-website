-- Add community outreach email templates for general and follow-up outreach sequences.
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
  'general_outreach_quick_question',
  'General Outreach - Quick Question',
  'Warm outreach for community members, newsletter readers, and previous inquiries.',
  'A quick question for you',
  $$Hi {{firstName}},

I've been reaching out to people in our community and taking some time to listen before we decide what we build, offer, or focus on next.

I'd love to hear from you:

What's one opportunity you're trying to create right now, and what's getting in the way?

No survey or long response needed. Just hit reply. Even a sentence or two would be helpful.

I'd genuinely like to hear what you're working on.

Bes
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
  'outreach_previous_connection',
  'Previous Connection Outreach',
  'For former clients, event attendees, and previous coaching or program inquiries.',
  'What are you working on now?',
  $$Hi {{firstName}},

We may not have connected one-on-one in a while, so I wanted to reach out and hear what you're working on now.

What are you working toward right now, and what's making it difficult to move forward?

If you've already been working on it, I'd also be interested in hearing what you've tried so far.

Just reply when you have a moment. I'd genuinely like to hear what's happening with you.

Best,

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
  'kb_personal_outreach',
  'Personal Outreach from KB',
  'Personalized outreach from KB for contacts where outreach from KB feels more natural.',
  'I''d like to hear what you''re working on',
  $$Hi {{firstName}},

I'm Karabo - KB - Coach Reed's Executive Assistant.

We're reaching out to people in our community and taking some time to listen to what they're working toward before we decide where to focus next.

I'd love to hear from you:

What are you trying to make happen right now, and what's getting in the way?

Even a sentence or two would be helpful. Coach Reed and I will be reviewing what we're hearing from our community.

Best,

Karabo (KB)
Executive Assistant to Coach Reed$$,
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
  'move_from_email_to_conversation',
  'Move From Email to Conversation',
  'For contacts who have responded and would benefit from a deeper conversation.',
  'Would you be open to a short conversation?',
  $$Hi {{firstName}},

Thanks for sharing what you're working on.

I'd like to hear a little more, particularly about what's been challenging, what you've already tried, and what kind of support you think would actually be useful.

Would you be open to a 15-20 minute conversation?

Mostly, I'd like to listen and learn more about your experience.

If you're interested, just reply and KB can help us find a time.

Best,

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
  'small_group_listening_conversation',
  'Small Group Listening Conversation',
  'Invitation to a small-group conversation for selected participants.',
  'We''d like you to join the conversation',
  $$Hi {{firstName}},

We're bringing together a small group of entrepreneurs and aspiring entrepreneurs for an informal conversation about what people are trying to build, and what's getting in the way.

We'd like to hear about what you're working toward, where you're getting stuck, what you've already tried, and what kind of support would actually be useful.

No presentation, just a conversation.

We'll keep the group small, approximately 5-8 people for 45-60 minutes.

We'd value having your voice in the room.

[Choose a Session / RSVP]

Best,

Coach Reed / KB$$,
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
  'gentle_follow_up_outreach',
  'Gentle Follow-Up',
  'A follow-up for people who do not respond to the initial outreach.',
  'Just following up',
  $$Hi {{firstName}},

Just circling back on my earlier note.

I'd still love to hear:

What are you trying to accomplish right now, and what's getting in the way?

No long response needed. Even one sentence is useful.

And if now isn't a good time, that's perfectly fine too.

Best,

Coach Reed / KB$$,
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
  updated_at = excluded.updated_at;
