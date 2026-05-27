const http=require("http");
const url=require("url");
const server=http.createServer((req,res)=>{
    const parsedURL=url.parse(req.url,true);
   console.log("id "+parsedURL.query.id);
   console.log("name "+parsedURL.query.name);
   res.end("data received successfully");
});
server.listen(8000,()=>{
    console.log(`server is running on port http://localhost:8000`);
})
// http://localhost:8000/data?id=101&name=rajat