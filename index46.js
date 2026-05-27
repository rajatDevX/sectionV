const myPromise=new Promise((resolve,reject)=>{
    let success=true;
    setTimeout(()=>{
        if(success){
            resolve("work completed");
        }
        else{
            reject("work can not be done");
        }
    },1000);
});

myPromise.then(result=>console.log(result)).catch(error=>{
    console.log(error)
});