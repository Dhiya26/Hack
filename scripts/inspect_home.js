const fs = require('fs');
const content = fs.readFileSync('home.html', 'utf8');
const lines = content.split('\n');
console.log('Total lines in home.html:', lines.length);
lines.forEach((l, idx) => {
  if (l.includes('<section') || l.includes('id="page') || l.includes('class="page') || l.includes('id="onboarding') || l.includes('id="profile') || l.includes('<script')) {
    console.log(`${idx + 1}: ${l.trim().substring(0, 100)}`);
  }
});
