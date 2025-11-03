//use strict 
"use strict";
// firstName = "shubhi";
// firstname = "bhatnagar";
console.log(firstName); //this will print "shubhi"; and undefined if variable is not declared or declared below
//to make js not declare variables globally, 
// we can use "use strict" at the top of the file. so that it throws reference error.

//after use strict
var firstName = "shubhi";
// firstname = "bhatnagar"; //i will get my mistake here
//correct code
// firstName ="bhatnagar"
console.log(firstName);//bhatnagar

//var vs let 
// var lastName = "bhatnagar";
// var lastName = "bhatnagar2"; //this will not throw any error

//but for let this will say "Identifier 'lastName' has already been declared"
let lastName = "bhatnagar";
// let lastName = "bhatnagar2"; //this will throw error
console.log(lastName); //bhatnagar

