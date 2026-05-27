const http=require("http");
const handler=(req,res)=>{
    if(req.url==="/"){
        res.end("this is my home page");
}
else if(req.url==="/about"){
    res.end("This is my about page");
}
else if(req.url==="/contact"){
    res.end("This is my contact page");
}
else{
    res.end("404 error page not found");
}
}
const server=http.createServer(handler);

server.listen(8000,()=>{
    console.log(`server is running on address http://localhost:8000`);
});