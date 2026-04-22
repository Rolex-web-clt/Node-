/* 
* fs: file system module of node js , used for file operations
* like : create,Read ,update,delete
* synchronous : blocking operation 
* asynchronous : non-blocking operation
*/

import fs from "fs";
// 1. Synchronous method

//  Read file 
/* const result = fs.readFileSync("modules/data/data.txt","utf-8");
console.log(result); */

/* const image = fs.readFileSync("modules/age.jpg","base64");
console.log(image);
 */

// Write file 
/* const result= fs.writeFileSync("modules/data/data.txt","Additional content.");
console.log(result); */

// Write file 
/*  const result = fs.writeFileSync("modules/data/data.json",JSON.stringify({hello:"world"}));
 console.log(result); */

//  update file
/* const result = fs.appendFileSync("modules/data/data.txt","This is newly appended.");
 console.log(result); */

//  Delete file
/* const result = fs.rmSync("modules/data/data.json");
console.log(result);
 */
// create folder
/* const result = fs.mkdirSync("data.txt");
console.log(result); */

//  2. Asynchronous method
//  Read file

/* console.log("File before");
fs.readFile("modules/data/data.txt","utf-8",(error,data)=>{
    if(error){
        console.log(error);
    }else{
        console.log(data);
    }
});
 
console.log("File after"); */

// Write File 
/* fs.writeFile("modules/data/data.txt","Here Is the number of technologia",(err)=>{
    if(err){
        console.log("error:",err);
    } else {
        console.log("File written sucessfully");
    }
}); */

/* fs.writeFile("modules/data/data.json",JSON.stringify({name:"Ram"}),()=>{
    console.log("File written successful.");
});
 */

// update file
/* fs.appendFile("modules/data/data.json",JSON.stringify({age:"20"}),()=>{
    console.log("File written successfully.");
})
  */
// Delete file
/* fs.rm("modules/data/data.json");  */