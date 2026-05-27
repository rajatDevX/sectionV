const http=require("http");
const fs=require("fs");
const server=http.createServer((req,res)=>{
    if(req.body==="POST" && req.url==="/submit-details"){
        const body=[];
        req.on("data",(chunk)=>{
            body.push(chunk);
            console.log("chunk received: "+chunk.toString());
        });
        req.on("end",()=>{
            const parsedBody=Buffer.concat(body).toString
            console.log("Final data: "+parsedBody);
            fs.writeFileSync("user-details.txt",parsedBody);
            res.statusCode=302;
            res.setHeader("Location","/");
            return res.end();
        });
    }
    else{
        res.setHeader("content-type","text/html");
        res.write("<h1> hello world </h1>");
        res.end();
    }
});
server.listen(3001);