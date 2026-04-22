Yes, new URL() is a built-in (predefined) constructor in Node.js.

Key Details:
It's the WHATWG URL API implementation (same as in modern browsers).
Available globally since Node.js v10 (no need to require('url') for the constructor).
You can also import it explicitly: import { URL } from 'node:url';


// Create a URL object
const myURL = new URL('https://example.com/path?query=123#hash');

console.log(myURL.href);        // https://example.com/path?query=123#hash
console.log(myURL.protocol);    // https:
console.log(myURL.hostname);    // example.com
console.log(myURL.pathname);    // /path
console.log(myURL.search);      // ?query=123
console.log(myURL.hash);        // #hash

// With base URL (for relative URLs)
const relative = new URL('/about', 'https://example.com');
console.log(relative.href);     // https://example.com/about

// Modify search params easily
myURL.searchParams.append('sort', 'desc');
console.log(myURL.searchParams.get('sort')); // desc






What does "parse" mean here?
Parsing a URL means breaking down a URL string into its individual components (parts) so you can easily read or use them.

For example, take this URL:

https://example.com:8080/path/to/page?sort=desc&limit=10#section1
When you parse it, you get these separate pieces:

Part	Value
protocol	https:
hostname	example.com
port	8080
pathname	/path/to/page
search	?sort=desc&limit=10
hash	#section1
query parameters	sort = desc, limit = 10
Two Main Ways in Node.js
Modern Way (Recommended) → new URL()

This parses the URL and returns a URL object.
Easier and more powerful.


const url = new URL("https://example.com/path?sort=desc");

console.log(url.hostname);     // "example.com"
console.log(url.pathname);     // "/path"
console.log(url.searchParams.get("sort")); // "desc"



Old Way → url.parse() (Legacy)

This was the traditional way before new URL() existed.
It returns a plain object with all the parts.
const url = require('url');
const parsed = url.parse("https://example.com/path?sort=desc");

console.log(parsed.hostname);   // "example.com"
console.log(parsed.pathname);   // "/path"
console.log(parsed.query);      // "sort=desc"



Summary:
Parse = Break down the URL string into usable parts.
new URL() is the modern and better way to parse URLs in Node.js.
url.parse() is the old way (still works but not recommended).
Would you like me to show you more practical 