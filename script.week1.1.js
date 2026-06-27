//Async Function Implementation.
const result=(marks)=>{
    return new Promise((resolve, reject) => {
        if(marks>50){
            resolve("Zahid Jan Is Passed")
        }else {
            reject("Zahid Jan Failed")
        }
    })
}
async function checkResult(marks) {
    const response = await result(56);
    await result(56);
    console.log(response);
    
}
checkResult();
//Async Function another Example.
let userLogin = (Email, Password) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Email === "mzahidjan@gmail.com" && Password === 1926) {
                resolve("User is Authentic");
            } else {
                reject("Invalid Login");
            }
        }, 3000);
    });
};

async function loginAccess(Email, Password) {
    try {
        let result = await userLogin(Email, Password);
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}
loginAccess("mzahidjan@gmail.com", 1926);