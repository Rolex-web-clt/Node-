import { response } from "express";
import http from "http";

const server = http.createServer((request, response)=>{
    response.end("Hey Everyone You are now in my world Haa Haa Haa Haaa");
});
server.listen(4000);