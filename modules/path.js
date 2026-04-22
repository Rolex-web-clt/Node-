import path from "path";
import url from "url";

const filePath ="folder1/floder2/folder3/data.json";

console.log(path.basename(filePath));
console.log(path.extname(filePath));
console.log(path.dirname(filePath));

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename);
console.log(__dirname);