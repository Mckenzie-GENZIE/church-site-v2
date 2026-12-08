// Turns every purple in the site into dark green.
// Run from the church-site-v2 folder:  node recolor-green.js
const fs = require('fs');

const files = [
  'public/site.css',
  'public/panel/panel.css',
  'public/panel/manifest.webmanifest',
  'pages/admin-panel.html',
];

const map = {
  '#2a1145': '#0a3320', '#3d1a63': '#0f4d2e', '#6a2fa3': '#1b7a46', '#522381': '#14633a',
  '#8445c4': '#2f9d62', '#efe6fa': '#dcebe1', '#f8f4fd': '#f1f8f3', '#cdbfe0': '#b7d3c2',
  '#2b2236': '#1d2b23', '#150d20': '#0c1a13', '#1d1230': '#11241a', '#251840': '#163123',
  '#3a2a58': '#25503a', '#4d3a70': '#2f6347', '#0f0818': '#07140e', '#efe9f7': '#e8f3ec',
  '#b2a6c4': '#a9c2b3', '#dcc8f6': '#bfe5cd', '#c29cf0': '#7fd1a0', '#e3d2f8': '#d4efdf',
  '106, 47, 163': '27, 122, 70', '61, 26, 99': '15, 77, 46', '30, 10, 50': '6, 36, 22',
  '42, 17, 69': '10, 51, 32', '37, 24, 64': '22, 49, 35', '15, 6, 28': '7, 20, 14',
};

files.forEach((file) => {
  if (!fs.existsSync(file)) { console.log('Skipped (not found): ' + file); return; }
  let text = fs.readFileSync(file, 'utf8');
  let changes = 0;
  Object.keys(map).forEach((from) => {
    const re = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    text = text.replace(re, () => { changes += 1; return map[from]; });
  });
  fs.writeFileSync(file, text);
  console.log(file + ': ' + changes + ' colours changed');
});
console.log('Done. Refresh the browser with Ctrl + F5.');
