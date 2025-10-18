// alert("what is your name")
// alert("daim")
// var numb1 = +prompt("Enter Number 1")
// if(isNaN(numb1)){
//     alert("Please enter number 1")
// }
// else {
//     var numb2 = +prompt("enter number 2")

//     if(isNaN(numb2)){
//         alert("please enter only number")

//     }
//     else{
//        var operator = prompt("enter operator")
//        if(operator=="+"){
//         console.log("sum of "+ numb1 + "and"  + numb2+ "IS equal "+ (numb1+numb2))

//        }
//        else  if(operator=="-"){
//         console.log("sum of "+ numb1 + "and"  + numb2+  " IS equal "+ (numb1-numb2))

//        }
//        else{
//         console.log("please enter correct operATOR")
//        }
//     }


// }
// var num1=+prompt("Enter first number")
// var num2=+prompt("Enter second number")
// var operator=prompt("Enter opertaor")

// var char =prompt("Enter one Character")
// if(char.length > 1){
//     alert("Please enter only one character")
// }
// else if(char==""){
//     alert("It must be one character")
// } else{
//     var asciicode = char.charCodeAt(0);
//     if(asciicode >=65 &&  asciicode <=90){
//         document.writeln("User enter  "  + char + "its value is "+asciicode)
//         document.writeln("<br/> capital letter")
//     } 
//     else if(asciicode<=97 && asciicode>=122){
//         document.writeln("user enter " + char + "its vaue is "+asciicode)
//         document.writeln("<br/>small letter")
//     }
//     else if(asciicode>=48 && asciicode<=57){
//         document.writeln("user enter" + char + "its value is "+ asciicode)
//         document.writeln("<br/>Number letter")
//     }
//     else{
//         document.writeln("<h1>user enter " + char + "its value is </h1>"+ asciicode)
//         document.writeln("<br/><h1>special letter</h1>")
//     }

// }


// var studentName=[];
// var std1= +prompt("Enter student 1")
// // studentName.unshift(std1)
// var std2= +prompt("enter student 2")
// // studentName.unshift(std2)
// var std3= +prompt("Enter student 3")
// // studentName.unshift(std3)
// var std4= +prompt("Enter student 4")
// // studentName.unshift(std4)
// var std5= +prompt("Enter student 5")
// studentName.push(std1,std2,std3,std4,std5)
// // console.log(studentName)

// var userInput=+prompt("Enter Index number for check data")
// if(userInput>studentName.length){
//     alert("Out of range from student data")
// }else{
//     document.writeln("Student name of"+userInput+ "data is "+studentName[userInput])
// }

// var array = [1, 2, 3, 4, 5, 6]

// var userInput = +prompt("Enter your number")
// if (userInput > array.length) {
//     alert("Give right value")
// } 
//     else {
//     // console.log(array)
//     var r1 = array.pop()
//     console.log(array)
//     console.log(r1)

//     var r2 = array.pop()
//     console.log(array)
//     console.log(r2)

//     var r3 = array.pop()
//     console.log(array)
//     console.log(r3)

//     var r4 = array.pop()
//     console.log(array)
//     console.log(r4)

// }
// var arr =prompt("")
// var arr =prompt("")
// var arr =prompt("")
// var arr =prompt("")
// for(var i=0;i<10;i=i+2  ){
//     document.writeln("index of:"+ i +"value of i is" +(arr) +"<br/>")
// }
var course =["WMA","CCO","CCNA","UI/UX"]
var student=[300,500,400,200]
var presence=[25,60,40,30]
for(var i=0;i<course.length;i++){
    document.writeln(`
        <h3 class="text-center">Course/Student/Presence</h3>
        <table class="table text-center table-primary">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Course</th>
      <th scope="col">Students</th>
      <th scope="col">Presence</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>${course[i]}</td>
      <td>${student[i]}</td>
      <td>${presence[i]}</td>
    </tr>
    
  </tbody>
</table>
         `)
}