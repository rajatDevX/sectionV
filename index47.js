function orderFood(){
    return new Promise((resolve,reject)=>{
        let resturantOpen=true;
        setTimeout(()=>{
            if(resturantOpen){
                resolve("food delivered 🍕");
            }
            else{
                reject("food can not be deleivered 😞");
            }
        },2000);
    });
}
orderFood().then((message)=>{console.log(message);}).catch((error)=>{
    console.log(error);
});