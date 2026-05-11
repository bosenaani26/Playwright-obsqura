console.log("non parameterized function")
function sampleFunction()
{//non parameterized function
console.log("sample test function")
}
sampleFunction()
console.log("Parameterized function")
function addition(a,b)
{//parameterized function
console.log(a+b)
}
addition(5,3)

console.log("non parameterized addition function")
function add()
{//non parameterized addition function
    let a=10
    let b=20
    let sum = a+b
console.log(sum)
}
add()

function testfunction(a,b)
{//parameterized function
return a+b
}
let sum1 =testfunction(5,3)
console.log("Return type")
console.log(sum1)


function product(c,d)
{//parameterized function
console.log(c*d)
}
product(2,sum1)

const msg =()=>{
    //anonmyous function - non parameter
   console.log("Welcome anonmyous function") 
}
msg();

let addsum=(a,b)=>a+b
 //anonmyous function -parameter
  console.log("Welcome anonmyous function with parameter")  
  console.log(addsum(20,30))  


