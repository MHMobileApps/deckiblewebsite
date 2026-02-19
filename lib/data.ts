export type IntentKey = 'improve-myself' | 'work-better' | 'connect-with-others' | 'create-express' | 'celebrate-fun' | 'adult-intimate';

export const intents = [
  { key: 'improve-myself', title: 'Improve Myself', description: 'Reflection, mindfulness, growth, healing and spiritual clarity.' },
  { key: 'work-better', title: 'Work Better', description: 'Facilitation, strategy, team rituals and coaching tools for performance.' },
  { key: 'connect-with-others', title: 'Connect With Others', description: 'Conversation starters, relationships, empathy and shared understanding.' },
  { key: 'create-express', title: 'Create & Express', description: 'Creativity prompts, ideation systems and artistic expansion.' },
  { key: 'celebrate-fun', title: 'Celebrate & Fun', description: 'Party decks, social games and play-first engagement moments.' },
  { key: 'adult-intimate', title: 'Adult & Intimate', description: 'Sensual, erotic and intimacy-focused decks for mature audiences.' }
] as const;

export const creators = [
  { slug: 'jennifer-barnfield', name: 'Jennifer Barnfield', specialty: 'Creator education', followers: 4900 },
  { slug: 'sara-grace-stasi', name: 'Sara Grace Stasi', specialty: 'Futurism & AI rituals', followers: 2200 },
  { slug: 'ian-mcclerin', name: 'Ian McClerin', specialty: 'Satire & social play', followers: 3100 },
  { slug: 'delilah-miske', name: 'Delilah Miske', specialty: 'Tarot adaptation', followers: 1800 },
  { slug: 'angie-shearer', name: 'Angie Shearer', specialty: 'Positive psychology', followers: 2700 },
  { slug: 'gaynor-beck', name: 'Gaynor Beck', specialty: 'Consciousness journeys', followers: 1600 }
];

export const decks = [
  { slug: 'create-your-own', title: 'Create Your Own Deck', creator: 'jennifer-barnfield', price: 29, rating: 4.9, reviews: 238, intent: 'create-express', tags: ['Templates', 'Creator toolkit'], image: 'https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=1200&q=80' },
  { slug: 'ai-dreams-oracle', title: 'A.I. Dreams Oracle', creator: 'sara-grace-stasi', price: 19, rating: 4.7, reviews: 129, intent: 'improve-myself', tags: ['Oracle', 'AI'], image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80' },
  { slug: 'cards-against-inhumanity', title: 'Cards Against Inhumanity', creator: 'ian-mcclerin', price: 14, rating: 4.8, reviews: 452, intent: 'celebrate-fun', tags: ['Humor', 'Party'], image: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=1200&q=80' },
  { slug: 'mime-that-sound', title: 'Mime That Sound', creator: 'ian-mcclerin', price: 9, rating: 4.5, reviews: 80, intent: 'connect-with-others', tags: ['Icebreaker'], image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1200&q=80' },
  { slug: 'adapt-tarot', title: 'Adapt Tarot Deck', creator: 'delilah-miske', price: 24, rating: 4.9, reviews: 190, intent: 'improve-myself', tags: ['Tarot'], image: 'https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?w=1200&q=80' },
  { slug: 'character-strengths', title: 'Character Strengths Cards', creator: 'angie-shearer', price: 17, rating: 4.9, reviews: 203, intent: 'work-better', tags: ['Coaching'], image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80' },
  { slug: 'into-the-void', title: 'Into the Void', creator: 'gaynor-beck', price: 18, rating: 4.6, reviews: 96, intent: 'improve-myself', tags: ['Spirituality'], image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=1200&q=80' },
  { slug: 'focus-sprints', title: 'Focus Sprint Rituals', creator: 'angie-shearer', price: 13, rating: 4.8, reviews: 120, intent: 'work-better', tags: ['Productivity'], image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1200&q=80' },
  { slug: 'facilitator-flywheel', title: 'Facilitator Flywheel', creator: 'jennifer-barnfield', price: 27, rating: 4.9, reviews: 250, intent: 'work-better', tags: ['Facilitation'], image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80' },
  { slug: 'date-night-prompts', title: 'Date Night Prompts', creator: 'gaynor-beck', price: 16, rating: 4.7, reviews: 142, intent: 'connect-with-others', tags: ['Relationships'], image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&q=80' },
  { slug: 'parent-kid-wonder', title: 'Parent + Kid Wonder', creator: 'angie-shearer', price: 11, rating: 4.8, reviews: 210, intent: 'connect-with-others', tags: ['Kids'], image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=80' },
  { slug: 'story-spark-lab', title: 'Story Spark Lab', creator: 'sara-grace-stasi', price: 20, rating: 4.6, reviews: 89, intent: 'create-express', tags: ['Writing'], image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80' },
  { slug: 'visual-thinking-flips', title: 'Visual Thinking Flips', creator: 'jennifer-barnfield', price: 15, rating: 4.7, reviews: 104, intent: 'create-express', tags: ['Ideation'], image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200&q=80' },
  { slug: 'holiday-roast', title: 'Holiday Roast & Toast', creator: 'ian-mcclerin', price: 12, rating: 4.4, reviews: 61, intent: 'celebrate-fun', tags: ['Holiday'], image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=1200&q=80' },
  { slug: 'team-laugh-loop', title: 'Team Laugh Loop', creator: 'ian-mcclerin', price: 8, rating: 4.3, reviews: 71, intent: 'celebrate-fun', tags: ['Games'], image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80' },
  { slug: 'desire-dialogues', title: 'Desire Dialogues', creator: 'gaynor-beck', price: 25, rating: 4.9, reviews: 156, intent: 'adult-intimate', tags: ['Intimacy'], image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&q=80' },
  { slug: 'sensuality-ritual-kit', title: 'Sensuality Ritual Kit', creator: 'delilah-miske', price: 26, rating: 4.8, reviews: 133, intent: 'adult-intimate', tags: ['18+'], image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1200&q=80' },
  { slug: 'energy-reset-mini', title: 'Energy Reset Mini (Free)', creator: 'delilah-miske', price: 0, rating: 4.5, reviews: 320, intent: 'improve-myself', tags: ['Free'], image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80' }
] as const;

export const byCreator = (slug: string) => decks.filter((deck) => deck.creator === slug);
export const byIntent = (intent: IntentKey) => decks.filter((deck) => deck.intent === intent);
