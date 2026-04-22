/* const fs = require('fs');
fs.writeFile("hey.txt" , "Hello,Buddy kaiso hoo", function(err){
    if(err){
        console.log("Error");
    }else{
        console.log("done");
    }

}) */

/*     const fs =require('fs');
    fs.appendFile("hey.txt","Naa buddy i am bad today my gutt health is fuckup", function(err){
        if(err){
            console.log("error");
        }else{
            console.log("done");
        }
    }) */

/*     const fs = require('fs');
        fs.rename("hey.txt","hello.txt",function(err){
            if(err){
                console.log("Error");
            }else{
                console.log("Done");
            }
        }) */

//copy File
/* 
       const fs = require('fs');
       fs.copyFile("hello.txt","./modules/copycat/copy.txt",function(err){
        if(err)console.log("error");
        else console.log("done");
       })      */

//unlink file or remove file

/* const fs = require("fs");
fs.unlink("hello.txt", function (err) {
  if (err) console.log("Error");
  else console.log("Removed");
});
 */

//remove folder

/* 
const fs =require('fs');
fs.rmdir("./modules/copycat",{recursive:true},function(err){
    if(err) console.log("error");
    else console.log("done");
}) */

 //   
const fs =require('fs');
fs.rm("./modules/copy",{recursive:true},function(err){
    if(err) console.log("error");
    else console.log("done");
})
 
