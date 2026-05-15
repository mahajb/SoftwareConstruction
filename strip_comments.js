const strip = require('strip-comments');
const fs = require('fs');
const path = require('path');

const dirsToProcess = [
  'c:\\Users\\fahad\\Downloads\\ezgif-1235b271b4d9e05c-jpg\\car-scrollytelling\\src',
  'c:\\Users\\fahad\\Downloads\\Rentalution\\car-scrollytelling\\src'
];

function walkDir(dir, callback) {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
        if (f !== 'node_modules' && f !== '.next' && f !== '.git') {
            walkDir(dirPath, callback);
        }
    } else {
      callback(dirPath);
    }
  });
}

function processFile(filePath) {
    if (!filePath.match(/\.(ts|tsx|js|jsx)$/)) return;
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const stripped = strip(content);
        if (content !== stripped) {
            fs.writeFileSync(filePath, stripped, 'utf8');
            console.log('Stripped comments from:', filePath);
        }
    } catch (e) {
        console.error('Failed to process:', filePath, e);
    }
}

dirsToProcess.forEach(dir => {
    console.log('Processing directory:', dir);
    walkDir(dir, processFile);
});

console.log('Done.');
