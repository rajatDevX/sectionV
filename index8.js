const path=require("path");
// /users/rajat/downloads/sectionV
// \users\rajat\downloads\sectionV
console.log(__dirname);
console.log(__filename);
const path1=path.join(__dirname,"test","hello.html");
console.log(path1);
const path2=path.join("a","b","c","d","e");
console.log(path2);
const path3=path.resolve("a","b","c","d","e");
console.log(path3);
const path4=path.resolve("a","/b","c");
console.log(path4);
const path5=path.parse("/Users/rajat/Downloads/sectionV/a/b/c/d/e");
console.log(path5);
const path6=path.format({
  root: '/',
  dir: '/Users/rajat/Downloads/sectionV/a/b/c/d',
  base: 'e',
  ext: '',
  name: 'e'
});
console.log(path6);