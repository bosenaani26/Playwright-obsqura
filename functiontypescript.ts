function greet():void
    {
    console.log("hello bosena")
    }
greet()

function addition(a:number,b:number):void{
   console.log(a+b)
}
addition(2,3)

function substraction(x:number,y:number):number{
   return x-y
}
console.log(substraction(10,3))

function throwerror(message:string):never
{
    throw new Error(message)
}
throwerror("something went wrong")

