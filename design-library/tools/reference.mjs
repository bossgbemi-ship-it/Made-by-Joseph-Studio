#!/usr/bin/env node
// Read or search the saved design studies.
// Usage: node design-library/tools/reference.mjs                    list every name
//        node design-library/tools/reference.mjs ferrari            print one
//        node design-library/tools/reference.mjs --find "hairline"  show which ones mention it
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const { files } = JSON.parse(gunzipSync(readFileSync(new URL('../source/references.json.gz', import.meta.url))));
const [first, ...rest] = process.argv.slice(2);

if (!first) {
  console.log(Object.keys(files).join('\n'));
} else if (first === '--find') {
  const term = rest.join(' ').toLowerCase();
  if (!term) { console.error('Add something to search for.'); process.exit(1); }
  const hits = Object.entries(files).flatMap(([slug, f]) => {
    const lines = f.text.split('\n').filter((l) => l.toLowerCase().includes(term));
    return lines.length ? [[slug, lines]] : [];
  }).sort((a, b) => b[1].length - a[1].length);
  console.log(`${hits.length} references mention "${term}"`);
  for (const [slug, lines] of hits.slice(0, 15)) console.log(`\n${slug} (${lines.length})\n  ${lines[0].trim().slice(0, 200)}`);
} else if (Object.hasOwn(files, first)) {
  console.log(files[first].text);
} else {
  const near = Object.keys(files).filter((s) => s.includes(first.toLowerCase()) || files[s].title.toLowerCase().includes(first.toLowerCase()));
  console.error(`No reference called "${first}".` + (near.length ? ` Did you mean: ${near.join(', ')}?` : ' Run without a name to list them.'));
  process.exit(1);
}
