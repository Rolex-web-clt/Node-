// const { error } = require("console");
// const fs =require("fs");


import fs from "fs";

import { sum as mySum } from "./utils.js";
const Sum= mySum(34,34);
console.log(Sum);


import { greet } from "./utils.js";
const greeting = greet();
console.log(greeting);

import square from "./utils.js";
const mulit = square(34,34);
console.log(mulit);


console.log("start");

// const name="Anil";
// console.log(name);
  
// fs.readFile("data.txt", "utf-8",(error,data)=>{
//     if(error){
//         console.log("Error");
//         return;
//     }
//     console.log(data);
// });

console.log("End");