/* const url = "https://example.com:3000/home/about?user=anil&age=21";

const pra = new URL(url);
console.log(pra);
console.log(pra.hostname);
console.log(pra.hostname);
console.log(pra.search); */

/* const urlString = "https://www.google.com/search?q=nodejs";
const hostname = new URL(urlString);
console.log(hostname.hostname);
 */
/* 
const urlString = "https://shop.com/product?id=101&name=phone&price=50000";
const p = new URL(urlString);
console.log(p.search); */

/* const myUrl = new URL("https://example.com:4000/user/profile?name=ram&city=kathmandu");

console.log(myUrl.pathname);

const params = new URLSearchParams(myUrl.search);
params.get("name");
params.get("city");

console.log(params); */


/* const myUrl = new URL("https://site.com/products?category=mobile");
const params = new URLSearchParams(myUrl.search);
params.set("category","laptop");

console.log(params);
 */


const myUrl = new URL('https://example.com:5000');
myUrl.pathname='blog/post';
myUrl.searchParams.set("id","10");
myUrl.searchParams.set("title","nodejs");
console.log(myUrl.href);
 
/* 
const urlString = "https://admin:1234@mysite.com:8080/dashboard";
 
const pra = new URL(urlString);
console.log(pra.protocol);
console.log(pra.username);
console.log(pra.password);
console.log(pra.hostname);
console.log(pra.port);
console.log(pra.pathname); */

const urlString = new URL("http://localhost:3000/about");
/* console.log(urlString.pathname); */
if(urlString.pathname ==="/about"){
    console.log("About Page");
}else{
    console.log("404 Not Found");
}


const myUrl = new URL("https://store.com/items?type=electronics&price=low");

const type = myUrl.searchParams.get("type");

if (type === "electronics") {
    console.log("Show electronic items");
}

