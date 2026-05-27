const http=require("http");

const server=http.createServer((req,res)=>{
    res.end("Hello world this is my first server");
})

server.listen(8000,()=>{
    console.log(`server is running on address http://localhost:8000`);
});