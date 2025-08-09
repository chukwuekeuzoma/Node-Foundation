const path = require('path');

console.log(path.sep);

const filePath = path.join('//content', 'subfolder', 'text.txt');
console.log(filePath);
console.log(path.basename(filePath));

// to fins the absolute path
const absolutePath = path.resolve(__dirname, 'content', 'subfolder', 'text.txt')

console.log(absolutePath);