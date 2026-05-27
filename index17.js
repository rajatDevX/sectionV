const http=require("http");
const url=require("url");
const server=http.createServer((req,res)=>{
    const parsedUrl=url.parse(req.url,true);
    res.end("Name: "+parsedUrl.query.name);
})

server.listen(8000,()=>{
    console.log(`server is running at address http://localhost:8000`);
});