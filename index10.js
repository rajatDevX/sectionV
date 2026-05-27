const http=require("http");
const fs=require("fs");


const server=http.createServer((req,res)=>{
    if (req.url==="/favicon.ico"){
        res.writeHead(204);
        res.end();
        return;
    }
    const log=`${Date.now()} : ${req.url} New request received\n`;
    fs.appendFile("file7.txt",log,(err)=>{
       if(err){
        console.log(err);
       }
       console.log("file has been written successfully");
    })
    switch(req.url){
        case "/":
            res.end("<h1>this is a home  page</h1");
            break;
        case "/about":
            res.end("this is an about page");
            break;
        default:
            res.end("404 error not found");
            break;
    }
})

server.listen(8000,()=>{
    console.log(`server is running at address http://localhost:8000`);
});