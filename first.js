function greet(name,city){
    console.log(`Hello world!!! ${name} here and I am from ${city}`);
}
console.log("start")
setTimeout(greet,3000,"raj","agra");
// setInterval(greet,3000,"vinay","Mathura");
console.log("end");