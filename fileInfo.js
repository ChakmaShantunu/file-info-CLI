const fs = require('fs');
const path = require('path');

const targetPath = process.argv[2];

if (!targetPath) {
    console.log("Please provide a file or folder");
    console.log("Example: node fileInfo.js ./text.txt")
    process.exit(1);
}

const fullPath = path.resolve(targetPath);

try {
    const stats = fs.statSync(fullPath);
    console.log("File Information");
    console.log("Path:", fullPath);
    console.log("Type:", stats.isFile() ? "File" : "Folder");
    console.log("Size:", stats.size, "bytes");
    console.log("Last modified:", stats.mtime);
} catch (error) {
    console.error("Error reading file or folder", error.message)
}