const http=require("http")

const server=http.createServer((req,res)=>{

    console.log("url "+req.url);
    console.log("method "+req.method);
    console.log(req.headers);
    switch(req.url){
        case "/home":
            res.end("this is my home page");
            break;
        case "/login":
            res.end("this is my login page");
            break;
        default:
            res.statusCode=404;
            res.end("page not found error");
            break;
    }
})
server.listen(3000,()=>{console.log("server is running on port 3000")});