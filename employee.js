let employee ={
    firstname:"Bosena",
    lastname :"Ani",
    age: 30,
    fullname1: function()
    {
        return this.firstname + " " +this.lastname
    }
}
console.log("Firstname: "+employee.firstname)
console.log("lastname: "+employee.lastname)
console.log(employee.fullname1())


//bracket notation
console.log("Lastname: ",employee["lastname"])


//Adding new property
employee.gender ="Female"
console.log("Gender is ",employee.gender)

delete employee.gender
console.log("Gender is ",employee.gender)


for(let key in employee)
{
    if(typeof employee[key]==="function"){
        console.log(key +":",employee[key]())
    }
    else
    {
       console.log(key +":",employee[key])  
    }
}
