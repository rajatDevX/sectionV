const promise=new Promise((resolve,reject)=>{
    let success=true;
    if(success){
       resolve("data mil gya");
    }
    else{
        reject("data nhi mila");

    }
})

promise.then(result=>{console.log(result);}).catch(error=>{console.log(error);});