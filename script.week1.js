//Here I used Simple /General Function and Apllied setTimeOut Function For Asychronus Programming.
function print(){
    console.log("Apna College");
}
setTimeout(print,5000);

//Here I applied setTimeOut Function Inside an Arrow Function .
const show=()=>{
    setTimeout(()=>{
        console.log("Apna College")
    },7000);
}
show();
//Here I'm Using CallBack Function in which a functionn is passed an argument in another function for a task.
function addition(a,b){
    return a+b;
}
const cal=()=>{
    console.log(a,b,addition);
}
//Here I learned about the Callback Hell Problem,When Multiple functions passed as arguments.
const getData=(DataId,getNextData)=>{
    console.log(DataId,"Data");
    if(getNextData){
        getNextData()
    }
}
getData("Cloud", () => {
    setTimeout(() => {
        getData("User");
    }, 3000);
});
//Promises in Js objects related to APIs specially For Fetching Data States.
let promise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Access successfully");
    } else {
        reject("User Not Found");
    }
});
promise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
//AnOther Prcatice Quetion.
function userData() {
    let promise = new Promise((resolve, reject) => {
        let DataFound = true;

        if (DataFound) {
            resolve({ name: "Zahid", age: 21 });
        } else {
            reject("User Data Is Not Available");
        }
    });

    promise.then((res) => {
        console.log("Success");
        console.log(res);
    });

    promise.catch((err) => {
        console.log(err);
    });
}

userData();