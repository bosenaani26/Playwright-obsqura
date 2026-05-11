class Animal{
    constructor(name) {
        this.name = name;
    }
   sound() {
        console.log(this.name + "  " +"makes a sound")
    }
}

class Dog extends Animal{
    constructor(name,breed)
    {
        super(name) // calls parents constructor
        this.breed =breed
    }
    breedtype()
    {
        console.log(this.name + "  "+"named"+ "  "+this.breed)
    }
}
let dog =new Dog("Bella","Beagle")
dog.sound()
dog.breedtype()