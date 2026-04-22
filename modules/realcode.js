const fs =require('fs');

fs.readFile('./student.json','utf-8',(err,data)=>{
    if(err){
        console.log("Error:",err);
        return;
    }
    const student =JSON.parse(data);
    const passedStudents= students.filter(student =>student.marks >=40)
    console.log("passed students:");
    console.log(passedStudents);
});