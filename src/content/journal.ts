/* ==========================================================================
   JOURNAL — "Notes from the field"
   Each article is a list of blocks: paragraphs (p), subheadings (h) and
   bullet lists (list). Add a new object to publish another note.
   ========================================================================== */

import type { Motif, Tone } from '../components/PhotoFrame';

export type Block = { type: 'p'; text: string } | { type: 'h'; text: string } | { type: 'list'; items: string[] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: { label: string; alt: string; tone: Tone; motif: Motif };
  blocks: Block[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'reading-the-ear',
    title: 'Reading the ear: what your horse’s body language is already telling you',
    category: 'Body language',
    readTime: '6 min read',
    excerpt:
      'Ears, eyes, tail, posture, and the much-misunderstood licking and chewing. A field guide to the language your horse speaks out loud, every day.',
    image: {
      label: 'Close-up of a bay horse’s pricked ears against a pale sky',
      alt: 'A bay horse’s ears, pricked forward and alert, against a pale morning sky',
      tone: 'gold',
      motif: 'horse',
    },
    blocks: [
      {
        type: 'p',
        text: 'Horses are fluent in a language most of us only half-read. Long before any intuitive work, the most useful thing I can offer an owner is a better eye for what their horse is already saying. Here is a field guide to start with: not rules, but tendencies, always read together and always in context.',
      },
      { type: 'h', text: 'Ears: where the attention goes' },
      {
        type: 'list',
        items: [
          'Both ears pricked forward: interest or alertness, aimed at whatever has caught their eye. Follow the ears and you will usually find the reason.',
          'One ear back, one forward: often simply listening to you, or to the rider, while keeping watch on the world. Under saddle, an ear flicking back to you is usually a good sign.',
          'Ears soft and drooping to the sides: relaxed, dozing or switched off. With a dull eye and poor appetite, it can also mean a horse feels unwell.',
          'Ears pinned flat against the neck: a clear warning of irritation, aggression or discomfort. Take it seriously and give space.',
          'Ears flicking constantly in every direction: taking in a great deal, and possibly anxious about it.',
        ],
      },
      { type: 'h', text: 'Eyes: soft or worried' },
      {
        type: 'list',
        items: [
          'A soft eye — relaxed lids, an easy blink — goes with a settled horse.',
          'A visible rim of white can signal fear or alarm, although some horses, Appaloosas among them, naturally show more white than others.',
          'Tension above the eye, sometimes called a worry wrinkle — the upper lid pulled into an angular shape — is one of the subtler signs of stress or pain.',
          'Half-closed eyes with a lowered head and a loose lower lip usually mean deep rest.',
        ],
      },
      { type: 'h', text: 'Mouth, nose, and the famous licking and chewing' },
      {
        type: 'p',
        text: 'Licking and chewing is often explained as a horse “understanding” or “submitting”. The research points to something simpler and more interesting: it tends to appear as tension releases, when the nervous system shifts back from alert to rest. It tells you a stressful moment has eased — not necessarily that a lesson has landed.',
      },
      {
        type: 'list',
        items: [
          'A tight, clamped mouth and a hard chin point to tension; a soft, wobbly lower lip to relaxation.',
          'Flared nostrils go with alertness, effort or fear. A long, soft, blowing-out snort has been linked in studies with relaxed, positive states.',
          'The curled top lip of the flehmen response is about scent: your horse is processing an interesting smell.',
          'Repeated yawning can be a release of stress, but frequent yawning has also been associated with gut discomfort. If it is new, mention it to your vet.',
        ],
      },
      { type: 'h', text: 'Tail and posture' },
      {
        type: 'list',
        items: [
          'A tail that swings loosely with the stride belongs to a relaxed horse. A clamped tail can mean fear, cold or pain.',
          'Hard, repetitive swishing when there are no flies about suggests irritation or discomfort, particularly under saddle.',
          'Resting a hind leg with the head lowered is ordinary dozing. Repeatedly resting a front leg, or rocking the weight back onto the heels, is not — call your vet.',
          'A high head and a braced neck say “on alert”. A lowered head and a long neck say “safe enough to soften”.',
        ],
      },
      { type: 'h', text: 'Putting it together' },
      {
        type: 'p',
        text: 'No single signal tells the whole story. A pinned ear at feed time is not the same as a pinned ear when the girth is done up. Look for clusters, notice what has changed, and trust the slow accumulation of watching. For ridden horses, Dr Sue Dyson’s Ridden Horse Pain Ethogram — 24 behaviours associated with musculoskeletal pain — is well worth reading alongside your own observations.',
      },
    ],
  },
  {
    slug: 'why-horses-mirror-our-nerves',
    title: 'Why horses mirror our nerves',
    category: 'Horse & rider',
    readTime: '5 min read',
    excerpt:
      'You tense on the walk to the warm-up and suddenly every leaf is a monster. It isn’t imagined — and the good news is that your breath is the place to start.',
    image: {
      label: 'A rider’s hands resting on a horse’s neck before a class',
      alt: 'A rider’s gloved hands resting lightly on a chestnut horse’s neck',
      tone: 'ember',
      motif: 'hands',
    },
    blocks: [
      {
        type: 'p',
        text: 'Most riders know the feeling. You tense on the walk to the warm-up arena, and by the time you are on board your horse is jogging, head up, every leaf a monster. Horses are prey animals, built to read the body language of those around them — and to a horse, you are part of the herd.',
      },
      { type: 'h', text: 'What the studies show' },
      {
        type: 'p',
        text: 'In a 2009 study from the Swedish University of Agricultural Sciences, handlers led horses past a spot where they had been told an umbrella might suddenly open. It never did, but the handlers’ heart rates rose in anticipation, and so did the horses’. Researchers at the University of Sussex have since shown that horses respond differently to photographs of angry and happy human faces, with angry faces raising heart rates and prompting more wary behaviour.',
      },
      {
        type: 'p',
        text: 'None of this means your horse is reading your mind. It means they are extraordinarily good at reading your breath, your seat, your hands and the set of your shoulders, often before you have noticed them yourself.',
      },
      { type: 'h', text: 'Small things that help' },
      {
        type: 'list',
        items: [
          'Breathe out for longer than you breathe in. Try four counts in and six out, for a minute, before you get on.',
          'Hum or sing quietly. It is very hard to hold your breath while humming, and your horse will hear the rhythm.',
          'Notice your hands and jaw. Tension travels: a clenched jaw becomes stiff shoulders becomes busy hands.',
          'Build a short pre-ride routine you do every time, at home and away, so the familiar steps carry you both.',
          'Give the nerves a name. Saying “I’m worried about the water jump” out loud often loosens its grip.',
        ],
      },
      { type: 'h', text: 'Where a reading fits' },
      {
        type: 'p',
        text: 'When a horse’s anxiety seems bigger than the situation, a reading can sometimes help untangle whose worry is whose. Often the most useful notes are about the rider. That is not a criticism; it is good news. Your own breath is something you can change today.',
      },
    ],
  },
  {
    slug: 'saying-goodbye',
    title: 'Saying goodbye: supporting a horse and owner through loss',
    category: 'End of life',
    readTime: '7 min read',
    excerpt:
      'Planning ahead, caring for the companions left behind, and making room for your own grief. Practical, gentle notes for the hardest part of loving a horse.',
    image: {
      label: 'An old grey horse grazing in a misty field at dawn',
      alt: 'An elderly grey horse grazing alone in a misty field at dawn',
      tone: 'dusk',
      motif: 'moon',
    },
    blocks: [
      {
        type: 'p',
        text: 'There is no easy way to write about the end of a horse’s life, and I will not pretend otherwise. But in the years I have spent with owners at this point, I have seen how much gentler it can be with a little planning, honest conversation, and room for grief.',
      },
      { type: 'h', text: 'Talk early, decide calmly' },
      {
        type: 'p',
        text: 'The kindest decisions are rarely made at two in the morning. If your horse is elderly or living with a long-term condition, talk to your vet while things are stable. A simple quality-of-life diary — good days against bad, appetite, comfort, interest in the herd — helps you see the trend rather than a single difficult moment.',
      },
      {
        type: 'list',
        items: [
          'Ask your vet to explain the options for euthanasia and what each involves, so nothing on the day is a surprise.',
          'Think about where. At home, in a familiar field, is often calmest — and access for collection matters.',
          'Decide on aftercare in advance. In the UK, burying a horse usually needs local authority permission and is restricted in many areas; cremation and fallen stock services are the usual routes. Your vet can advise.',
          'Decide whether you want to be there. Either choice is a loving one.',
        ],
      },
      { type: 'h', text: 'The companions left behind' },
      {
        type: 'p',
        text: 'Horses form deep bonds, and herd mates can be unsettled by a sudden absence. Many vets suggest letting a close companion see and smell the body afterwards, which seems to help some horses understand. In the days that follow, watch for calling, pacing, weight loss or going off their feed, keep routines steady, and consider a temporary companion if a horse is left on their own.',
      },
      { type: 'h', text: 'Caring for yourself' },
      {
        type: 'p',
        text: 'Grief for a horse is real grief, and it is often underestimated by people who have never shared their life with one. Let yourself feel it. In the UK, Blue Cross runs a free Pet Bereavement Support Service, and talking with someone who understands can make a surprising difference.',
      },
      { type: 'h', text: 'Where a memorial reading fits' },
      {
        type: 'p',
        text: 'Some owners come to me weeks or months later with questions they never had the chance to ask. A memorial reading cannot change what happened, and it is not a replacement for grief support. What it can offer, for some, is a quiet space to remember, to say what was left unsaid, and to keep a written note of a horse who mattered.',
      },
    ],
  },
];
