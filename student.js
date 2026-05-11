class Student
{
constructor(name,age)
{
    this.name=name
    this.age=age
}
detail1()
{
    console.log("student name is"+this.name)
}
detail2()
{
    console.log("student age is"+this.age)
}
}
const student1 = new Student("kani",50)
student1.detail1()
student1.detail2()
const student2 = new Student("Ani",55)
student2.detail1()
student2.detail2()