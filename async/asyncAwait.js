import fs from "fs/promises";
const readMultipleData = async ()=> {
    try{
        const data1 = await fs.readFile("modules/data/file1.txt","utf-8");
        const data2 = await fs.readFile("modules/data/file2.txt","utf-8");
        const data3 = await fs.readFile("modules/data/file3.txt","utf-8");  

         console.log(data1);
         console.log(data2);
         console.log(data3);
    }
    catch(error){
        console.log(error);
    }
};

readMultipleData();