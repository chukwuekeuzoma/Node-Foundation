const { readFileSync, writeFileSync } = require('fs')

const firsttext = readFileSync('content/firsttext.txt', 'utf8');
const secondText = readFileSync('content/second.txt', 'utf8');

writeFileSync('content/combined.txt',`This is where the text fit ${firsttext} ${secondText}`, {flag: 'a'});

