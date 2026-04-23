import fs from 'fs';
const filePath = "./hello.txt"

//Wrtie to file (synchronously)
fs.writeFileSync(filePath,"Hello,Node.js beginneer!");

// Read the file (synchronously)
const content = fs.readFileSync(filePath,"utf8");
console.log("File Content:",content);





// //HERE convert sychronous to asynchronously
// //wrtie to file (asychronously)
// await fs.wrtieFile(filePath,"Hello,Node.js begineer");
// //Read to file (asynchronosuly)
// const content1 = await fs.readFile(filePath,"utf8");
// console.log("File Content:",content1)
