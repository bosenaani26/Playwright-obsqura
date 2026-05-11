class TypescritSample
{
    name:string
    constructor(name:string)
    {
        this.name=name
    }
    greet():string{
        return "hello"+this.name
    }
}
const obj = new TypescritSample("Welcome")
const result =obj.greet()
console.log(result)