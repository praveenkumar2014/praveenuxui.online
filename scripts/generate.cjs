const fs = require('fs');

const iosItems = JSON.parse(fs.readFileSync('scripts/parsed_ios.json', 'utf8'));

// Specific known brand accent overrides for precision
const brandColors = {
  'Instagram': '#E1306C',
  'TikTok': '#00F2FE',
  'Threads': '#FFFFFF',
  'LinkedIn': '#0A66C2',
  'BeReal': '#FFFFFF',
  'Nextdoor': '#00B246',
  'Tumblr': '#00B8FF',
  'VSCO': '#FFFFFF',
  'Clubhouse': '#38B569',
  'Lemon8': '#FFE600',
  'Flickr': '#FF0084',
  'Vimeo': '#00ADEF',
  'Vero': '#00C2B8',
  'Gas': '#6C5CE7',
  'Locket': '#FFB02E',
  'WhatsApp': '#25D366',
  'Telegram': '#0088CC',
  'Discord': '#5865F2',
  'Slack': '#4A154B',
  'Signal': '#3A76F0',
  'Messenger': '#0A7CFF',
  'LINE': '#06C755',
  'WeChat': '#07C160',
  'iMessage': '#007AFF',
  'Viber': '#7360F2',
  'Skype': '#00AFF0',
  'Kik': '#00B0F0',
  'GroupMe': '#00AFF0',
  'KakaoTalk': '#FEE500',
  'Zalo': '#0068FF',
  'Threema': '#088A29',
  'Airbnb': '#FF385C',
  'Uber': '#FFFFFF',
  'Google Maps': '#4285F4',
  'Apple Maps': '#0A84FF',
  'Waze': '#33CCFF',
  'Lyft': '#FF00BF',
  'Booking.com': '#0071C2',
  'Tripadvisor': '#34E0A1',
  'Hopper': '#FA4747',
  'Flighty': '#0A84FF',
  'Expedia': '#FFC94D',
  'KAYAK': '#FF690F',
  'Vrbo': '#245ABC',
  'Marriott Bonvoy': '#B3852A',
  'Delta': '#C8102E',
  'United': '#1414FF',
  'Southwest': '#304CB2',
  'Turo': '#593BFB',
  'Skyscanner': '#0770E3',
  'Citymapper': '#00C281',
  'Spotify': '#1DB954',
  'Apple Music': '#FA2D48',
  'SoundCloud': '#FF5500',
  'TIDAL': '#00FFFF',
  'Shazam': '#0088FF',
  'Audible': '#FF9900',
  'Pandora': '#3668FF',
  'Deezer': '#A238FF',
  'YouTube Music': '#FF0000',
  'Amazon Music': '#00A8E1',
  'iHeartRadio': '#C6002B',
  'Bandcamp': '#1DA0C3',
  'Pocket Casts': '#F43E37',
  'Overcast': '#FC7E0F',
  'YouTube': '#FF0000',
  'Netflix': '#E50914',
  'Disney+': '#0063E5',
  'Hulu': '#1CE783',
  'Max': '#7B2FF7',
  'Twitch': '#9146FF',
  'Prime Video': '#00A8E1',
  'Peacock': '#FACC15',
  'Paramount+': '#0064FF',
  'Apple TV': '#0A84FF',
  'Crunchyroll': '#F47521',
  'Plex': '#E5A00D',
  'ESPN': '#D50A0A',
  'Tubi': '#FF00FF',
  'Pluto TV': '#0048FF',
  'Kick': '#53FC18',
  'DoorDash': '#EB1700',
  'Starbucks': '#00704A',
  'Uber Eats': '#06C167',
  'Instacart': '#0AAD0A',
  'Chipotle': '#A81612',
  "Domino's": '#E31837',
  'Grubhub': '#F63440',
  'Deliveroo': '#00CCBC',
  'Zomato': '#E23744',
  'Swiggy': '#FC8019',
  "McDonald's": '#FFC72C',
  'Taco Bell': '#C72BC8',
  'Panera': '#4C8B2B',
  'OpenTable': '#DA3743',
  'Resy': '#C73E3A',
  'Yelp': '#FF1A1A',
  'Venmo': '#008CFF',
  'Cash App': '#00D632',
  'PayPal': '#0070BA',
  'Robinhood': '#00C805',
  'Coinbase': '#0052FF',
  'Apple Wallet': '#FFFFFF',
  'Etsy': '#F1641E',
  'eBay': '#0064D2',
  'Walmart': '#0071DC',
  'Revolut': '#5B6BFF',
  'Wise': '#9FE870',
  'Klarna': '#FFB3C7',
  'Chime': '#1EC677',
  'SoFi': '#00A0DF',
  'Monzo': '#FF3464',
  'Nubank': '#820AD1',
  'Acorns': '#6FBF4E',
  'Fidelity': '#368727',
  'Charles Schwab': '#009DDC',
  'Webull': '#1B9EFB',
  'Binance': '#F0B90B',
  'Crypto.com': '#1199FA',
  'Strava': '#FC4C02',
  'Nike Run Club': '#CCFF00',
  'Headspace': '#FF6B35',
  'MyFitnessPal': '#0072CE',
  'WHOOP': '#00FF7B',
  'Calm': '#2A6FD6',
  'Oura': '#4FD1C5',
  'Flo': '#FF6B81',
  'AllTrails': '#428000',
  'Fitbit': '#00B0B9',
  'Garmin Connect': '#007CC3',
  'Peloton': '#DF1E2E',
  'Apple Fitness': '#FA114F',
  'Hevy': '#1E6FFF',
  'Strong': '#2F80ED',
  'Zwift': '#FC6719',
  'Sleep Cycle': '#7FE3F0',
  'Noom': '#2A5DF6',
  'Runna': '#C2F94E',
  'Notion': '#FFFFFF',
  'Figma': '#0D99FF',
  'Apple Notes': '#F09A38',
  'Todoist': '#DC4C3E',
  'Google Calendar': '#1A73E8',
  'Trello': '#0C66E4',
  'Linear': '#5E6AD2',
  'Zoom': '#2D8CFF',
  'Microsoft Teams': '#6264A7',
  'Things 3': '#4F97FF',
  'Obsidian': '#7C3AED',
  'Dropbox': '#0061FF',
  'Asana': '#F06A6A',
  'monday.com': '#0073EA',
  'ClickUp': '#7B68EE',
  'Jira': '#0052CC',
  'Evernote': '#00A82D',
  'Bear': '#FF8A65',
  'Craft': '#6E56CF',
  'Miro': '#FFD02F',
  'Canva': '#00C4CC',
  'Grammarly': '#15C39A',
  'Tinder': '#FD267A',
  'Hinge': '#A0522D',
  'Bumble': '#FFC629',
  'Grindr': '#FFDE00',
  'OkCupid': '#E2024F',
  'Coffee Meets Bagel': '#F4623A',
  'Plenty of Fish': '#0098DB',
  'Match': '#E92434',
  'The League': '#C8A35A',
  'Raya': '#FFFFFF',
  'Feeld': '#E8FF63',
  'happn': '#FF4865',
  'ChatGPT': '#10A37F',
  'Claude': '#D97757',
  'Perplexity': '#20B8CD',
  'Gmail': '#D93025',
  'Amazon': '#FF9900',
  'Cal AI': '#FFFFFF',
  'Duolingo': '#58CC02',
  'Google Gemini': '#9B72CB',
  'Microsoft Copilot': '#0078D4',
  'Grok': '#1D9BF0',
  'Character.AI': '#3A7BFD',
  'Midjourney': '#FFFFFF',
  'DeepSeek': '#4D6BFE',
  'GitHub': '#2F81F7',
  'Vercel': '#FFFFFF',
  'Postman': '#FF6C37',
  'Life360': '#7E57C2',
  'Goodreads': '#E9A100',
  'Kindle': '#FF9900',
  'Substack': '#FF6719'
};

for (const item of iosItems) {
  if (brandColors[item.name]) {
    item.color = brandColors[item.name];
  }
}

const webItems = [
  { name: "Mistral AI", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/mistral.ai/design-md", desc: "Open-weight LLM provider. French-engineered minimalism, purple-toned, pixel art motifs.", color: "#FF7000", tag: "Mistral Orange & Violet", source: "getdesign.md" },
  { name: "Ollama", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/ollama/design-md", desc: "Run LLMs locally. Terminal-first, monochrome simplicity, ASCII llama branding.", color: "#FFFFFF", tag: "Monochrome Terminal", source: "getdesign.md" },
  { name: "OpenCode AI", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/opencode.ai/design-md", desc: "AI coding platform. Developer-centric dark theme, code-block syntax emphasis.", color: "#10B981", tag: "Code-Centric Dark", source: "getdesign.md" },
  { name: "Replicate", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/replicate/design-md", desc: "Run ML models via API. Clean white canvas, code-forward, monospace parameter tables.", color: "#111111", tag: "Clean Canvas API", source: "getdesign.md" },
  { name: "RunwayML", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/runwayml/design-md", desc: "AI video generation. Cinematic dark UI, media-rich layout, video canvas focus.", color: "#0B0C0E", tag: "Cinematic Dark Media", source: "getdesign.md" },
  { name: "Together AI", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/together.ai/design-md", desc: "Open-source AI infrastructure. Technical, blueprint-style design, subtle isometric grids.", color: "#3B82F6", tag: "Blueprint Technical", source: "getdesign.md" },
  { name: "VoltAgent", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/voltagent/design-md", desc: "AI agent framework. Void-black canvas, emerald accent, terminal-native.", color: "#10B981", tag: "Void Black & Emerald", source: "getdesign.md" },
  { name: "xAI", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/x.ai/design-md", desc: "Elon Musk's AI lab. Stark monochrome, futuristic minimalism, hyper-clean geometry.", color: "#FFFFFF", tag: "Futuristic Monochrome", source: "getdesign.md" },
  { name: "Cursor", category: "Productivity", catSlug: "productivity", url: "https://getdesign.md/cursor/design-md", desc: "AI-first code editor. Sleek dark interface, gradient accents, command palette focus.", color: "#8B5CF6", tag: "AI Code Editor Dark", source: "getdesign.md" },
  { name: "Expo", category: "Productivity", catSlug: "productivity", url: "https://getdesign.md/expo/design-md", desc: "React Native platform. Dark theme, tight letter-spacing, code-centric hierarchy.", color: "#4630EB", tag: "Tight Letter-Spacing", source: "getdesign.md" },
  { name: "Lovable", category: "Productivity", catSlug: "productivity", url: "https://getdesign.md/lovable/design-md", desc: "AI full-stack builder. Playful gradients, friendly dev aesthetic, pastel glows.", color: "#FF3366", tag: "Playful Dev Gradients", source: "getdesign.md" },
  { name: "Raycast", category: "Productivity", catSlug: "productivity", url: "https://getdesign.md/raycast/design-md", desc: "Productivity launcher. Sleek dark chrome, vibrant gradient accents, keyboard-first.", color: "#FF6363", tag: "Sleek Dark Chrome", source: "getdesign.md" },
  { name: "Superhuman", category: "Productivity", catSlug: "productivity", url: "https://getdesign.md/superhuman/design-md", desc: "Fast email client. Premium dark UI, keyboard-first, purple glow, speed indicators.", color: "#6C5CE7", tag: "Keyboard-First Glow", source: "getdesign.md" },
  { name: "Warp", category: "Productivity", catSlug: "productivity", url: "https://getdesign.md/warp/design-md", desc: "Modern terminal. Dark IDE-like interface, block-based command UI, neon prompts.", color: "#00E5FF", tag: "Block-based Terminal", source: "getdesign.md" },
  { name: "ClickHouse", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/clickhouse/design-md", desc: "Fast analytics database. Yellow-accented, technical documentation style.", color: "#FAFF00", tag: "Signal Yellow Tech", source: "getdesign.md" },
  { name: "Composio", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/composio/design-md", desc: "Tool integration platform. Modern dark with colorful integration icons.", color: "#6366F1", tag: "App Badges Dark", source: "getdesign.md" },
  { name: "HashiCorp", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/hashicorp/design-md", desc: "Infrastructure automation. Enterprise-clean, black and white, isometric geometry.", color: "#000000", tag: "Enterprise Clean", source: "getdesign.md" },
  { name: "MongoDB", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/mongodb/design-md", desc: "Document database. Green leaf branding, developer documentation focus.", color: "#00ED64", tag: "Forest Green Dev", source: "getdesign.md" },
  { name: "PostHog", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/posthog/design-md", desc: "Product analytics. Playful hedgehog branding, developer-friendly dark UI, retro quirks.", color: "#F5A623", tag: "Retro Hedgehog Dev", source: "getdesign.md" },
  { name: "Sanity", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/sanity/design-md", desc: "Headless CMS. Red accent, content-first editorial layout, structured schema view.", color: "#F03E2F", tag: "Studio Red Editorial", source: "getdesign.md" },
  { name: "Sentry", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/sentry/design-md", desc: "Error monitoring. Dark dashboard, data-dense, pink-purple accent, flamegraphs.", color: "#E1567C", tag: "Pink Flamegraph Dense", source: "getdesign.md" },
  { name: "Supabase", category: "AI, Dev & Misc", catSlug: "ai-dev", url: "https://getdesign.md/supabase/design-md", desc: "Open-source Firebase alternative. Dark emerald theme, code-first, SQL-centric.", color: "#3ECF8E", tag: "Dark Emerald & SQL", source: "getdesign.md" },
  { name: "Stripe", category: "Finance", catSlug: "finance", url: "https://getdesign.md/stripe/design-md", desc: "Payment infrastructure. Signature purple gradients, weight-300 elegance, ambient mesh.", color: "#635BFF", tag: "Mesh Gradients & Indigo", source: "getdesign.md" },
  { name: "BMW", category: "Automotive", catSlug: "automotive", url: "https://getdesign.md/bmw/design-md", desc: "Luxury automotive. Dark premium surfaces, precise German engineering aesthetic.", color: "#1C69D4", tag: "German Sapphire Steel", source: "getdesign.md" },
  { name: "Bugatti", category: "Automotive", catSlug: "automotive", url: "https://getdesign.md/bugatti/design-md", desc: "Luxury hypercar. Cinema-black canvas, monochrome austerity, monumental display type.", color: "#001489", tag: "Cinema Black Hypercar", source: "getdesign.md" },
  { name: "Ferrari", category: "Automotive", catSlug: "automotive", url: "https://getdesign.md/ferrari/design-md", desc: "Luxury automotive. Chiaroscuro black-white editorial, Ferrari Red with extreme sparseness.", color: "#D40000", tag: "Chiaroscuro Rosso Corsa", source: "getdesign.md" },
  { name: "Lamborghini", category: "Automotive", catSlug: "automotive", url: "https://getdesign.md/lamborghini/design-md", desc: "Luxury automotive. True black cathedral, gold accent, LamboType custom Neo-Grotesk.", color: "#FFC700", tag: "Cathedral Black & Gold", source: "getdesign.md" },
  { name: "Renault", category: "Automotive", catSlug: "automotive", url: "https://getdesign.md/renault/design-md", desc: "French automotive. Vivid aurora gradients, NouvelR proprietary typeface, zero-radius buttons.", color: "#FF9900", tag: "Aurora Gradients Sharp", source: "getdesign.md" },
  { name: "Tesla", category: "Automotive", catSlug: "automotive", url: "https://getdesign.md/tesla/design-md", desc: "Electric vehicles. Radical subtraction, cinematic full-viewport photography, Universal Sans.", color: "#3E444A", tag: "Radical Subtraction", source: "getdesign.md" }
];

const allCombined = [...iosItems];
for (const w of webItems) {
  if (!allCombined.find(i => i.name.toLowerCase() === w.name.toLowerCase())) {
    allCombined.push(w);
  }
}

for (const item of allCombined) {
  if (item.category === 'Misc') {
    item.category = 'AI, Dev & Misc';
    item.catSlug = 'ai-dev';
  }
}

fs.writeFileSync('scripts/all_systems.json', JSON.stringify(allCombined, null, 2));

let md = `# Modern Design Systems & Aesthetic Architecture Reference

Curated catalog of **${allCombined.length}+ design systems**, aesthetic specifications, and visual design tokens curated by **Praveen Kumar** across:
1. **[awesome-ios-design-md](https://github.com/praveenkumar2014/awesome-ios-design-md)** — Comprehensive iOS Design System specifications.
2. **[getdesign.md](https://getdesign.md)** — Web platform and developer infrastructure design profiles.

---

## 📑 Table of Contents
- [Social (${allCombined.filter(i=>i.category==='Social').length} apps)](#social)
- [Messaging (${allCombined.filter(i=>i.category==='Messaging').length} apps)](#messaging)
- [Travel (${allCombined.filter(i=>i.category==='Travel').length} apps)](#travel)
- [Music & Audio (${allCombined.filter(i=>i.category==='Music').length} apps)](#music)
- [Video & Streaming (${allCombined.filter(i=>i.category==='Video').length} apps)](#video)
- [Food & Dining (${allCombined.filter(i=>i.category==='Food').length} apps)](#food)
- [Finance & Crypto (${allCombined.filter(i=>i.category==='Finance').length} apps)](#finance)
- [Fitness & Health (${allCombined.filter(i=>i.category==='Fitness').length} apps)](#fitness)
- [Productivity & Workspaces (${allCombined.filter(i=>i.category==='Productivity').length} apps)](#productivity)
- [Dating (${allCombined.filter(i=>i.category==='Dating').length} apps)](#dating)
- [AI, Dev & Misc (${allCombined.filter(i=>i.category==='AI, Dev & Misc').length} apps)](#ai-dev--misc)
- [Automotive (${allCombined.filter(i=>i.category==='Automotive').length} brands)](#automotive)

---
`;

const categories = [
  'Social',
  'Messaging',
  'Travel',
  'Music',
  'Video',
  'Food',
  'Finance',
  'Fitness',
  'Productivity',
  'Dating',
  'AI, Dev & Misc',
  'Automotive'
];

for (const cat of categories) {
  const catItems = allCombined.filter(i => i.category === cat);
  if (!catItems.length) continue;

  md += `\n## ${cat} (${catItems.length})\n\n`;
  md += `| Platform | Source & Spec | Signature Aesthetic & Token Analysis | Color Accent |\n`;
  md += `| :--- | :--- | :--- | :--- |\n`;

  for (const item of catItems) {
    const sourceLabel = item.source === 'awesome-ios' ? 'iOS Design MD' : 'getdesign.md';
    md += `| **${item.name}** | [${sourceLabel}](${item.url}) | ${item.desc.replace(/\|/g, '\\|')} | \`${item.color}\` |\n`;
  }
}

fs.writeFileSync('DESIGN_SYSTEMS.md', md);
console.log(`DESIGN_SYSTEMS.md built with ${allCombined.length} items!`);
