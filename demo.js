 let name="Ami";
 let age=21;
 let isStudent=true;

 console.log(name);
 console.log(age);
 

 function Name( name){
   return "hello ,"+  name +"!!";

 }
 console.log (Name("Ami"));
 console.log(Name("Urvashi"));
console.log( Name( "Varshil"));



 function greet(naam) {
  return "Hello, " + naam + "!";
}

console.log (greet("Priya"));  // "Hello, Priya!"
 console.log(greet("Riya"));   // "Hello, Riya!"


 
let Age =21;

console.log("---Voting Eligibilty Checking  Machine---")
if (Age>=18){
    console.log("Your are Eligible for voting!!!!! ");
}
else {
    console.log("Sorry!!,You are not Elligible for voting Try Next Year!");
}


function change(){
  let val= document.getElementById("placeholder").value;
  document.getElementById("Title").innerText=val;
}