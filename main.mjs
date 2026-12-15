import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Flatten a JSON array of objects into a dotted-column CSV table.
// Columns are discovered once into an index map; each row keeps a flat
// [columnIndex, cell, ...] list, so writing a row is integer placement
// into a pre-sized line instead of repeated string-key lookups.
const NEEDS_QUOTE = /[",\n\r]/;

function esc(s) {
  return NEEDS_QUOTE.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

const file = readdirSync('/input')[0];
const rows = JSON.parse(readFileSync('/input/' + file, 'utf8'));

const seen = new Map();
const cols = [];
const outRows = new Array(rows.length);

function walk(obj, prefix, flat) {
  for (const key in obj) {
    const v = obj[key];
    const name = prefix === '' ? key : prefix + '.' + key;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, name, flat);
    } else {
      let idx = seen.get(name);
      if (idx === undefined) {
        idx = cols.length;
        seen.set(name, idx);
        cols.push(name);
      }
      flat.push(
        idx,
        typeof v === 'string'
          ? esc(v)
          : v === null
            ? ''
            : typeof v === 'object'
              ? esc(JSON.stringify(v))
              : String(v),
      );
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const flat = [];
  walk(rows[i], '', flat);
  outRows[i] = flat;
}

const sorted = cols.slice().sort();
const n = cols.length;
const pos = new Int32Array(n);
for (let j = 0; j < n; j++) pos[seen.get(sorted[j])] = j;

const pieces = new Array(rows.length + 1);
pieces[0] = sorted.map(esc).join(',');
const empty = new Array(n).fill('');
for (let i = 0; i < rows.length; i++) {
  const line = empty.slice();
  const flat = outRows[i];
  for (let k = 0; k < flat.length; k += 2) line[pos[flat[k]]] = flat[k + 1];
  pieces[i + 1] = line.join(',');
}

writeFileSync('/output/' + file.slice(0, -3) + '.out', pieces.join('\n') + '\n');
