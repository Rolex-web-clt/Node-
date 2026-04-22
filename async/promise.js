// promise-> Async programming , promise is a future value
// pending ->fulfilled ,rejected 

/* 
import { error } from "console"; */
import fs from "fs/promises";

/* fs.readFile("modules/data/data.txt","utf-8").then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(error);
})
.finally(() => {
    console.log("Finally");
}) */
fs.readFile("modules/data/file1.txt","utf-8")
.then((data1)=>{
   return fs.readFile("modules/data/file2.txt","utf-8");
})
.then((data2)=>{
  return fs.readFile("modules/data/file3.txt","utf-8");
})
.then((data3)=>{
console.log(data3);
})
.catch((error)=>{
    console.log(error);
})
.finally(()=>{
    console.log("Finally ");
})