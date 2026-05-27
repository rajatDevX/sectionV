const obj={
    name:"rajat",
    age:24,
    greet:function(){
        console.log("hello world");
    }
}

const obj1=JSON.stringify(obj);
console.log(obj1);
const obj2=JSON.parse(obj1);
console.log(obj2);