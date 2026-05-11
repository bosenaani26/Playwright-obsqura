const student ={
name : "Bosena",
rollno : 26 ,
detail : function(){
    console.log("Student details")
}
}
student.detail()
console.log(student.name+"  "+student.rollno)


const employee ={
empname : "aparna",
empid : 26 ,
empdetail : function(){
console.log("Employee Name: "+this.empname)
}
}
employee.empdetail()
//Direct function creation
const employee2 ={
    ename :"binesh",
    details1(){
console.log("Employee Name: "+this.ename)
    }
}
employee2.details1()