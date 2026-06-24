const fs = require('fs');
let content = fs.readFileSync('src/data/mock.js', 'utf8');

const icons = {
  medal: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>',
  diamond: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
  shield: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
  zap: '<svg width="14" height="14" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"></polygon></svg>',
  users: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
  crosshair: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="22" y1="12" x2="18" y2="12"></line><line x1="6" y1="12" x2="2" y2="12"></line><line x1="12" y1="6" x2="12" y2="2"></line><line x1="12" y1="22" x2="12" y2="18"></line></svg>',
  sword: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline><line x1="13" y1="19" x2="19" y2="13"></line><line x1="16" y1="16" x2="20" y2="20"></line><line x1="19" y1="21" x2="21" y2="19"></line></svg>',
  trophy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 7 7 7 7"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 17 7 17 7"></path><path d="M4 22h16"></path><path d="M10 22V8h4v14"></path><path d="M8 9h8"></path><path d=\"M7 22V14\"></path><path d=\"M17 22V14\"></path></svg>'
};

content = content.replace(/emblem: ''/g, `emblem: '${icons.medal}'`);
content = content.replace(/{ id: 1, name: 'First Blood',    icon: '.*?',/g, `{ id: 1, name: 'First Blood',    icon: '${icons.sword}',`);
content = content.replace(/{ id: 2, name: 'Sharpshooter',   icon: '.*?',/g, `{ id: 2, name: 'Sharpshooter',   icon: '${icons.crosshair}',`);
content = content.replace(/{ id: 3, name: 'Squad Leader',   icon: '.*?',/g, `{ id: 3, name: 'Squad Leader',   icon: '${icons.users}',`);
content = content.replace(/{ id: 4, name: 'Booyah Master',  icon: '.*?',/g, `{ id: 4, name: 'Booyah Master',  icon: '${icons.trophy}',`);
content = content.replace(/{ id: 5, name: 'Diamond Grind',  icon: '.*?',/g, `{ id: 5, name: 'Diamond Grind',  icon: '${icons.diamond}',`);
content = content.replace(/{ id: 6, name: 'Untouchable',    icon: '.*?',/g, `{ id: 6, name: 'Untouchable',    icon: '${icons.shield}',`);
content = content.replace(/{ id: 7, name: 'Clan Champion',  icon: '.*?',/g, `{ id: 7, name: 'Clan Champion',  icon: '${icons.zap}',`);
content = content.replace(/{ id: 8, name: 'Legend',         icon: '.*?',/g, `{ id: 8, name: 'Legend',         icon: '${icons.diamond}',`);
content = content.replace(/emoji: ''/g, `emoji: '${icons.shield}'`);

fs.writeFileSync('src/data/mock.js', content);
