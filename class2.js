class Person
{
    age =25
    //getter method
    get location(){
       return "India"
    }
    constructor(firstname, lastname)
    {
     this.firstname = firstname
     this.lastname =lastname
    }
    fullname()
    {
        console.log(this.firstname + "  "+ this.lastname)
    }
}
let person = new Person()
console.log(person.age)
console.log(person.location)
person = new Person("Bosena","Ani")
person.fullname()
person = new Person("Bosena","Kani")
person.fullname()