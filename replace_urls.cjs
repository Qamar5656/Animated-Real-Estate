const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src', 'pages');

const processFile = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');
  // Regex to match googleusercontent URLs that don't end with =s2048
  const regex = /(https:\/\/lh3\.googleusercontent\.com\/aida-public\/[a-zA-Z0-9_-]+)(?!=\w+)/g;
  
  const newContent = content.replace(regex, (match) => {
    return `${match}=s2048`;
  });

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Updated images in ${filePath}`);
  }
};

fs.readdirSync(directoryPath).forEach(file => {
  if (file.endsWith('.tsx')) {
    processFile(path.join(directoryPath, file));
  }
});
