const http=require("http");
const url=require("url");

const server=http.createServer((req,res)=>{
    const q=url.parse(req.url,true).query;
    const sum=Number(q.a)+Number(q.b);
    res.end("sum: "+sum);
})

server.listen(8000,()=>{
    console.log(`server is running at address http://localhost:8000`);
})