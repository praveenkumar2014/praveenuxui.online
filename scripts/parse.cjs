const fs = require('fs');
const { rawData } = require('./data.cjs');

const lines = rawData.split('\n');
let currentCategory = '';
const items = [];

for (let line of lines) {
  line = line.trim();
  if (!line) continue;

  if (!line.startsWith('[')) {
    currentCategory = line;
    continue;
  }

  // Parse [Name](Url) — Description
  const match = line.match(/^\[(.*?)\]\((.*?)\)\s*[—\-]\s*(.*)$/);
  if (match) {
    const name = match[1].trim();
    const url = match[2].trim();
    const desc = match[3].trim();

    // Extract first hex color if present
    const hexMatch = desc.match(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b/);
    let color = hexMatch ? `#${hexMatch[1]}` : '#5E6AD2';

    // Refine fallback color if no hex directly
    if (!hexMatch) {
      if (name.includes('TikTok')) color = '#00F2FE';
      else if (name.includes('BeReal')) color = '#FFFFFF';
      else if (name.includes('VSCO')) color = '#FFFFFF';
      else if (name.includes('Locket')) color = '#FFB02E';
      else if (name.includes('Gas')) color = '#6C5CE7';
      else if (name.includes('Midjourney')) color = '#FFFFFF';
      else if (name.includes('ChatGPT')) color = '#10A37F';
      else if (name.includes('Uber')) color = '#FFFFFF';
      else if (name.includes('Raya')) color = '#FFFFFF';
      else if (name.includes('Feeld')) color = '#E8FF63';
    }

    // Generate concise aesthetic tag
    let tag = desc.split('.')[0] || name;
    if (tag.length > 28) {
      tag = tag.substring(0, 26) + '...';
    }

    const catSlug = currentCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    items.push({
      name,
      url,
      desc,
      category: currentCategory,
      catSlug,
      color,
      tag,
      source: 'awesome-ios'
    });
  }
}

console.log(`Parsed ${items.length} items across categories!`);
fs.writeFileSync('scripts/parsed_ios.json', JSON.stringify(items, null, 2));
