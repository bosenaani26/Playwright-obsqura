let num1=[10,20,30,40]
//string literal declaration
console.log(num1)
let num2=Array(1,2,3,4)
//using array constructor
console.log(num2)
//using array constructor with new keyword
let num3 =new Array(20,40,50,60)
console.log(num3)
//array with empty spaces
let num4=Array(5)
console.log(num4)
/*num4[0]=50
num4[1]=500
num4[2]=5000
num4[3]=50000
num4[4]=500000*/
console.log(num4)
//push used to insert the data at the end of the array
num4.push(10)
console.log(num4)
//string array
let flowers=[]
flowers.push("rose")
flowers.push("lily")
flowers.push("Hibiscus")
flowers.push("Camelia")
console.log(flowers)
//filter function
let numbers1 =[120,140,150,160]
let filtered =numbers1.filter(n => n>130)
console.log(filtered)
//ascending order
let numberascarray =[19,12,17,14,11]
numberascarray.sort((a,b) => a-b)
console.log(numberascarray)
//Descending order order
let numberdescarray =[19,12,17,14,11]
numberdescarray.sort((a,b) => b-a)
console.log(numberdescarray)

//ascending string 
let stringarray =['mango','orange','banana']
stringarray.sort()
console.log(stringarray)
//Descending string 
stringarray.sort().reverse()
console.log(stringarray)

