import type {
  MemoryCollection,
  MemoryItem,
  QuickPrompt,
  StoryChapter,
} from '../types/memory';

export const INITIAL_COLLECTIONS: MemoryCollection[] = [
  {
    id: 'college-days',
    name: 'College Days',
    description: 'Autumn afternoons on the quad, late-night finals prep, and campus rituals.',
    dateSpan: '2021 – 2024',
    coverImage: '/src/assets/images/memory_college_campus_1797427984679.jpg',
    accentFrom: 'from-violet-500',
    accentTo: 'to-blue-500',
  },
  {
    id: 'travel',
    name: 'Travel',
    description: 'Lantern-lit Kyoto alleys, coastal highways, and passport stamps.',
    dateSpan: '2023 – 2026',
    coverImage: '/src/assets/images/memory_kyoto_lanterns_1797427984485.jpg',
    accentFrom: 'from-blue-500',
    accentTo: 'to-indigo-500',
  },
  {
    id: 'birthdays',
    name: 'Birthdays',
    description: 'Candlelit rooftop dinners, sparklers, and midnight toasts.',
    dateSpan: '2022 – 2026',
    coverImage: '/src/assets/images/memory_birthday_dinner_1797427984965.jpg',
    accentFrom: 'from-purple-500',
    accentTo: 'to-blue-400',
  },
  {
    id: 'friends',
    name: 'Friends',
    description: 'Beach bonfires, weekend drives, and the conversations that lasted past midnight.',
    dateSpan: '2021 – 2026',
    coverImage: '/src/assets/images/memory_friends_bonfire_1797427985886.jpg',
    accentFrom: 'from-indigo-500',
    accentTo: 'to-violet-500',
  },
];

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-kyoto-pontocho',
    title: 'Blue Hour Through Pontocho Alley',
    story:
      'Rain had just cleared off the Kyoto cobblestones. Hana and Claire stopped beneath the warm cedar lanterns while searching for the tiny ramen counter with six stools.',
    date: '2025-11-14',
    displayDate: 'Nov 14, 2025',
    location: 'Kyoto, Japan',
    collection: 'travel',
    collectionLabel: 'Travel',
    imageUrl: '/src/assets/images/memory_kyoto_lanterns_1797427984485.jpg',
    people: ['Hana Sato', 'Claire Lin'],
    camera: 'Leica M6 · 35mm f/2',
    keywords: [
      'kyoto',
      'japan',
      'lantern',
      'rain',
      'evening',
      'night',
      'alley',
      'pontocho',
      'hana',
      'claire',
      'trip',
      'travel',
    ],
    favorite: true,
  },
  {
    id: 'mem-maya-25th-rooftop',
    title: "Maya's 25th Rooftop Dinner",
    story:
      'String lights over the terrace, homemade berry cake, and six of us crowded around a wooden table talking until the city skyline blurred into midnight.',
    date: '2025-09-22',
    displayDate: 'Sep 22, 2025',
    location: 'Brooklyn, New York',
    collection: 'birthdays',
    collectionLabel: 'Birthdays',
    imageUrl: '/src/assets/images/memory_birthday_dinner_1797427984965.jpg',
    people: ['Maya Patel', 'Daniel Brooks', 'Claire Lin', 'Liam Vance'],
    camera: 'Fujifilm X100VI · 23mm',
    keywords: [
      'birthday',
      'maya',
      'cake',
      'candles',
      'rooftop',
      'dinner',
      'brooklyn',
      'new york',
      'celebration',
      '25th',
    ],
    favorite: true,
  },
  {
    id: 'mem-big-sur-pch',
    title: 'Golden Hour Above Big Sur',
    story:
      'We pulled off Highway 1 just past Bixby Bridge with forty minutes of sunlight left. Four wool blankets on the roof rack, salt air, and zero cell reception.',
    date: '2025-06-08',
    displayDate: 'Jun 8, 2025',
    location: 'Big Sur, California',
    collection: 'friends',
    collectionLabel: 'Friends',
    imageUrl: '/src/assets/images/memory_coastal_roadtrip_1797427986027.jpg',
    people: ['Daniel Brooks', 'Elena Gomez', 'Liam Vance', 'Maya Patel'],
    camera: 'Contax T2 · Portra 400',
    keywords: [
      'big sur',
      'california',
      'road trip',
      'coast',
      'ocean',
      'sunset',
      'car',
      'highway',
      'friends',
      'pacific',
    ],
    favorite: true,
  },
  {
    id: 'mem-half-moon-bonfire',
    title: 'Embers at Half Moon Bay',
    story:
      'Wrapped in oversized wool blankets after the fog rolled in. Someone brought a thermos of spiced cider and we stayed until the tide pushed us back up the dunes.',
    date: '2024-10-19',
    displayDate: 'Oct 19, 2024',
    location: 'Half Moon Bay, California',
    collection: 'friends',
    collectionLabel: 'Friends',
    imageUrl: '/src/assets/images/memory_friends_bonfire_1797427985886.jpg',
    people: ['Elena Gomez', 'Liam Vance', 'Maya Patel', 'Noah Kim'],
    camera: 'Sony A7C · 35mm f/1.8',
    keywords: [
      'bonfire',
      'beach',
      'fire',
      'ocean',
      'blankets',
      'night',
      'half moon bay',
      'friends',
      'autumn',
    ],
    favorite: false,
  },
  {
    id: 'mem-ginkgo-quad-autumn',
    title: 'Ginkgo Leaves on North Quad',
    story:
      'The one week every October when the ginkgo trees turned bright gold overnight. We skipped the afternoon seminar to sketch notes and play guitar on the grass.',
    date: '2023-10-27',
    displayDate: 'Oct 27, 2023',
    location: 'Providence, Rhode Island',
    collection: 'college-days',
    collectionLabel: 'College Days',
    imageUrl: '/src/assets/images/memory_college_campus_1797427984679.jpg',
    people: ['Claire Lin', 'Noah Kim', 'Daniel Brooks'],
    camera: 'Nikon FM2 · 50mm f/1.4',
    keywords: [
      'college',
      'campus',
      'university',
      'quad',
      'autumn',
      'fall',
      'ginkgo',
      'study',
      'grass',
      'coffee',
    ],
    favorite: true,
  },
  {
    id: 'mem-sterling-finals-night',
    title: '1:40 AM in the Reading Room',
    story:
      'Final week of senior thesis revisions. Three ceramic mugs of cold-brew, brass desk lamps glowing down the oak tables, and the quiet solidarity of everyone still awake.',
    date: '2023-05-11',
    displayDate: 'May 11, 2023',
    location: 'Reading Room, Campus',
    collection: 'college-days',
    collectionLabel: 'College Days',
    imageUrl: '/src/assets/images/memory_library_late_night_1797427984841.jpg',
    people: ['Maya Patel', 'Noah Kim'],
    camera: 'iPhone 15 Pro · 24mm',
    keywords: [
      'library',
      'study',
      'finals',
      'college',
      'night',
      'books',
      'thesis',
      'reading room',
      'coffee',
      'lamps',
    ],
    favorite: false,
  },
];

export const QUICK_SEARCH_PROMPTS: QuickPrompt[] = [
  {
    id: 'p-kyoto',
    label: 'Lantern walk in Kyoto',
    query: 'When did we walk through the lantern alleys in Kyoto?',
  },
  {
    id: 'p-birthday',
    label: "Maya's rooftop birthday",
    query: "Show photos from Maya's 25th rooftop birthday dinner",
  },
  {
    id: 'p-roadtrip',
    label: 'Pacific Coast sunset',
    query: 'Big Sur coastal road trip at golden hour with friends',
  },
  {
    id: 'p-campus',
    label: 'Autumn on the college quad',
    query: 'College autumn afternoon under the ginkgo trees and library nights',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'chapter-kyoto-twilight',
    title: 'Lanterns After the Rain',
    subtitle: 'A quiet evening walk through Kyoto and the friends who turned a detour into a ritual',
    collectionId: 'travel',
    timeframe: 'November 2025',
    paragraphs: [
      'The best evenings rarely survive an itinerary. By the time the November rain eased over Kyoto, our original dinner reservation had already passed, leaving only damp flagstones and the warm amber glow of cedar lanterns along Pontocho Alley.',
      'Hana spotted a six-seat ramen counter tucked behind a wooden lattice, while Claire paused mid-stride with her 35mm Leica still hanging from her coat. Nothing about that night felt hurried—just quiet footsteps, steam rising from ceramic bowls, and the feeling of being exactly where time slowed down.',
    ],
    highlightQuote:
      'When you look back at travel years later, it is rarely the monuments you remember first—it is the walk between them after the rain.',
    memoryIds: ['mem-kyoto-pontocho', 'mem-big-sur-pch'],
  },
  {
    id: 'chapter-campus-seasons',
    title: 'Oak Tables & Ginkgo Gold',
    subtitle: 'Four years measured in autumn afternoons on the quad and 1:40 AM library lamps',
    collectionId: 'college-days',
    timeframe: '2023 – 2024',
    paragraphs: [
      'College had two distinct rhythms: the golden stillness of late October when the ginkgo trees dropped yellow fans across the brick quad, and the hushed intensity of May inside the wood-paneled reading room.',
      'Between those two poles lived everything that mattered—notebooks spread across plaid blankets, cold coffee mugs beside brass desk lamps, and friendships forged quietly over shared deadlines and unscheduled afternoons.',
    ],
    highlightQuote:
      'At 1:40 AM in the reading room, nobody needed to say much. Just knowing the same three friends were still at the table was enough.',
    memoryIds: ['mem-ginkgo-quad-autumn', 'mem-sterling-finals-night'],
  },
  {
    id: 'chapter-coast-and-firelight',
    title: 'Salt Air, String Lights & Embers',
    subtitle: 'Milestones celebrated around rooftop tables, coastal cliffs, and beach bonfires',
    collectionId: 'friends',
    timeframe: '2024 – 2025',
    paragraphs: [
      'Across two coasts and three seasons, the backdrop kept changing while the faces stayed remarkably constant. In June it was the hood of a vintage hatchback perched above Big Sur; by September it was candlelit cake on a Brooklyn rooftop for Maya’s twenty-fifth.',
      'Even when autumn fog rolled over Half Moon Bay in October, four wool blankets and a small drift-wood fire turned an ordinary Saturday night into one of the clearest markers of our twenties.',
    ],
    highlightQuote:
      'Every milestone felt lighter because the same circle showed up—whether on a cliffside overlook or around a rooftop table.',
    memoryIds: [
      'mem-maya-25th-rooftop',
      'mem-big-sur-pch',
      'mem-half-moon-bonfire',
    ],
  },
];

export function searchMemoriesSemantically(
  query: string,
  memories: MemoryItem[]
): {
  results: Array<MemoryItem & { matchReason: string; relevanceScore: number }>;
  summary: string;
  people: string[];
  locations: string[];
  timeframe: string;
} {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return {
      results: [],
      summary: '',
      people: [],
      locations: [],
      timeframe: '',
    };
  }

  const stopWords = new Set([
    'when',
    'did',
    'we',
    'the',
    'in',
    'at',
    'on',
    'to',
    'from',
    'with',
    'and',
    'or',
    'a',
    'an',
    'my',
    'show',
    'me',
    'photos',
    'photo',
    'pictures',
    'memories',
    'memory',
    'about',
    'find',
    'what',
    'where',
    'were',
    'was',
    'of',
    'for',
  ]);

  const tokens = trimmed
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !stopWords.has(t));

  const scored = memories
    .map((mem) => {
      const haystack = [
        mem.title,
        mem.story,
        mem.location,
        mem.collectionLabel,
        mem.displayDate,
        ...mem.people,
        ...mem.keywords,
      ]
        .join(' ')
        .toLowerCase();

      let score = 0;
      const matchedTerms: string[] = [];

      for (const token of tokens) {
        if (haystack.includes(token)) {
          score += 2;
          matchedTerms.push(token);
        }
      }

      // Boost direct title / location / people hits
      for (const token of tokens) {
        if (mem.title.toLowerCase().includes(token)) score += 3;
        if (mem.location.toLowerCase().includes(token)) score += 3;
        if (mem.people.some((p) => p.toLowerCase().includes(token))) score += 3;
        if (mem.collectionLabel.toLowerCase().includes(token)) score += 2;
      }

      const uniqueTerms = Array.from(new Set(matchedTerms)).slice(0, 3);
      const matchReason =
        uniqueTerms.length > 0
          ? `Matched context: ${uniqueTerms.join(', ')} · ${mem.location}`
          : `Related collection: ${mem.collectionLabel}`;

      return {
        ...mem,
        relevanceScore: score,
        matchReason,
      };
    })
    .filter((item) => item.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore);

  const uniquePeople = Array.from(
    new Set(scored.flatMap((item) => item.people))
  ).slice(0, 5);
  const uniqueLocations = Array.from(
    new Set(scored.map((item) => item.location))
  ).slice(0, 4);

  const dates = scored.map((s) => s.date).sort();
  const timeframe =
    dates.length === 0
      ? ''
      : dates.length === 1
      ? scored[0].displayDate
      : `${dates[0].slice(0, 4)} – ${dates[dates.length - 1].slice(0, 4)}`;

  let summary = '';
  if (scored.length > 0) {
    const top = scored[0];
    if (scored.length === 1) {
      summary = `Found 1 closely matching memory from ${top.displayDate} in ${top.location}. ${top.story}`;
    } else {
      summary = `Found ${scored.length} matching memories spanning ${uniqueLocations.join(' and ')}. The strongest match is "${top.title}" (${top.displayDate}), featuring ${top.people.slice(0, 2).join(' and ')}.`;
    }
  } else {
    summary = `No exact matches surfaced for "${query.trim()}". Try asking about Kyoto, Maya's birthday, Big Sur, campus life, or a person's name.`;
  }

  return {
    results: scored,
    summary,
    people: uniquePeople,
    locations: uniqueLocations,
    timeframe,
  };
}
