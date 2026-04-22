# 📁 Node.js File System (`fs`) Module – Complete Notes

---

## 🔹 1. Introduction

* `fs` = File System module in Node.js
* Used for handling files and directories

✔️ Common Operations:

* Create file
* Read file
* Update file
* Delete file
* Create folders

---

## 🔹 2. Types of Methods

### ✅ 1. Synchronous (Blocking)

* Executes line by line
* Blocks further execution until task completes

```js
import fs from "fs";

const data = fs.readFileSync("data/data.txt", "utf8");
console.log(data);

console.log("Runs AFTER file read");
```

📌 Use Cases:

* Small scripts
* Debugging

❌ Not recommended for servers

---

### ✅ 2. Asynchronous (Non-blocking)

* Does NOT block execution
* Uses callbacks

```js
console.log("Before");

fs.readFile("data/data.txt", "utf8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(data);
});

console.log("After");
```

📌 Output:

```
Before
After
(file content)
```

✔️ Used in real-world applications

---

## 🔹 3. File Operations

### 📖 Read File

```js
fs.readFile("file.txt", "utf8", callback);
fs.readFileSync("file.txt","utf8");
```

---

### ✍️ Write File (Create/Overwrite)

```js
fs.writeFile("file.txt", "Hello", (err) => {
  if (err) console.log(err);
});
```

✔️ Overwrites existing content

---

### ➕ Append File (Update)

```js
fs.appendFile("file.txt", "New Data", (err) => {
  if (err) console.log(err);
});
```

✔️ Adds content at the end

---

### ❌ Delete File

```js
fs.rm("file.txt", (err) => {
  if (err) console.log(err);
});
```

---

### 📁 Create Folder

```js
fs.mkdir("myfolder", (err) => {
  if (err) console.log(err);
});
```

---

## 🔹 4. Important Concepts (Real-World)

### ❗ Error Handling (Very Important)

```js
fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error:", err.message);
    return;
  }
  console.log(data);
});

```

---

### 🔄 Callback Hell

```js
fs.readFile("a.txt", (err, data) => {
  fs.writeFile("b.txt", data, () => {
    fs.appendFile("c.txt", "done", () => {
      console.log("Finished");
    });
  });
});
```

❌ Hard to read and maintain

---

### 🚀 Promises (Modern Approach)

```js
import fs from "fs/promises";

async function readFileExample() {
  try {
    const data = await fs.readFile("file.txt", "utf8");
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

readFileExample();
```

✔️ Recommended in real-world apps

---

### 📂 Path Module

```js
import path from "path";

const filePath = path.join("data", "file.txt");
```

✔️ Avoids OS-related path issues

---

### 📊 JSON Handling

```js
// Write JSON
fs.writeFile("data.json", JSON.stringify({ name: "Ram" }), () => {});

// Read JSON
fs.readFile("data.json", "utf8", (err, data) => {
  const obj = JSON.parse(data);
  console.log(obj.name);
});
```

---

### 🔐 File Flags

```js
fs.writeFile("file.txt", "Hello", { flag: "a" }, () => {});
```

Common flags:

* `"w"` → overwrite
* `"a"` → append

---

### 📦 Streams (Advanced)

```js
const readStream = fs.createReadStream("bigfile.txt", "utf8");

readStream.on("data", (chunk) => {
  console.log(chunk);
});
```

✔️ Efficient for large files

---

## 🔹 5. Sync vs Async (Interview Table)

| Feature   | Sync     | Async        |
| --------- | -------- | ------------ |
| Execution | Blocking | Non-blocking |
| Speed     | Slower   | Faster       |
| Use Case  | Scripts  | Servers      |

---

## 🔹 6. Best Practices ✅

✔️ Always handle errors
✔️ Use async (or promises) in servers
✔️ Use `fs/promises` for clean code
✔️ Use `path` module for file paths
✔️ Avoid callback hell

---

## 🔥 7. Final Summary

* `fs` is core for backend development
* Async + Promises = real-world standard
* Streams = performance optimization

---

🚀 Next Step:
Learn how to combine:

* `fs` + `http` + routing → to build real backend apps
