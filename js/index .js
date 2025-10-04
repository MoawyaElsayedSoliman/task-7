// ====================( 1 )==========================

/*
var num = +window.prompt("Enter Your Number")
console.log(num);
*/

// ====================( 2 )==========================

/*
var num = +window.prompt("Enter Your Number")
if(num % 3 == 0 && num % 4 == 0){
    console.log("Yes");

}
else{
    console.log("No");
    
}
*/

// ====================( 3 )==========================

/*
var num1 = +window.prompt("Enter Your Number 1")
var num2 = +window.prompt("Enter Your Number 2")
if(num1 > num2 ){
    console.log(num1);
}
else if{
    console.log(num2); 
}
else{
    console.log(" num1 = num2 ")
    }
*/

// ====================( 4 )==========================

/*
var num = +window.prompt("Enter Your Number 1")
if( num >= 0 ){
    console.log("positive");
}
else{
    console.log("negative");
}
*/

// ====================( 5 )==========================

/*
var num1 = +window.prompt("Enter Your Number 1")
var num2 = +window.prompt("Enter Your Number 2")
var num3 = +window.prompt("Enter Your Number 3")
if( num1 > num2 && num2 > num3){
    console.log("max element=" num1);
    console.log("min element=" num3);
}
else if(num1 > num2 && num1 < num3){
    console.log("max element=" num1);
    console.log("min element=" num2);
}
else if(num1 < num2 && num2 < num3){
    console.log("max element=" num3);
    console.log("min element=" num1);
}
else if(num1 < num2 && num2 > num3){
    console.log("max element=" num1);
    console.log("min element=" num2);
}
*/

// ====================( 6 )==========================

/*
var num = +window.prompt("Enter Your Number")
if( num % 2 ==0 ){
    console.log("even");
}
else{
    console.log("odd");
    
}
*/

// ====================( 7 )==========================

/*
var char = window.prompt("Enter Your Character")
if(char == "a" || char == "e" || char == "i" || char ==  "o" || char ==  "u" ){
    console.log("vowel");
}
else{
    console.log("consonant");
    
}
*/

// ====================( 8 )=================

/*
var num = +window.prompt("Enter Your Number: ");
for(var i = 1 ; i <= num ; i++){
    console.log(i);
}
*/

// ====================( 9 )===========================

/*
var num = +window.prompt("Enter Your Number: ");
for(var i = 1 ; i <= 12 ; i++ ){
    console.log(num * i);
}
*/

// ====================( 10 )===========================

/*
var num = +window.prompt("Enter Your Number: ");

for (var i = 1 ; i <= num ; i++) {

  if (i % 2 == 0) {
    console.log(i);
  }
}
  */
// ====================( 11 )==========================

/*
var num = +window.prompt("Enter Your Number")
var power = +window.prompt("Enter Your Power Number")
console.log( num ** power);
*/

// ====================( 12 )==========================

/*
var num1 = +window.prompt("Enter Your mark one")
var num2 = +window.prompt("Enter Your mark two")
var num3 = +window.prompt("Enter Your mark three")
var num4 = +window.prompt("Enter Your mark four")
var num5 = +window.prompt("Enter Your mark five")
var sum = num1 + num2 + num3 + num4 + num5 ;
console.log( "Total Marks = " + sum );
var average = sum / 5 ;
console.log("Average = " + average);
var total_marks = 5 * 100 ;
var percentage = (sum / total_marks) * 100 ;
console.log("Percentage = " + percentage + "%");
*/

// ====================( 13 )==========================
/*

var num = +window.prompt("Enter the month number form 1 to 12");
if( num == 1 || num == 3 || num == 5 || num == 7 || num == 8 || num == 10 || num == 12 ){
    console.log(" 31 days ");
    
}
else if ( num == 4 || num == 6 || num == 9 || num == 11){
    console.log(" 30 days ");
    
}
else if ( num == 2 ){
    console.log(" 28 days ");
    

}
else{
    console.log("invalid month number");
    
}
*/

// ====================( 14 )==========================

/*
var num1 = +window.prompt("Enter Your mark physics")
var num2 = +window.prompt("Enter Your mark Chemistry")
var num3 = +window.prompt("Enter Your mark Biology")
var num4 = +window.prompt("Enter Your mark mathematics")
var num5 = +window.prompt("Enter Your mark compuer")
var sum = num1 + num2 + num3 + num4 + num5 ;
console.log( "Total Marks = " + sum );
var average = sum / 5 ;
var total_Marks = 5 * 100 ;
var percentage = (sum /total_Marks) * 100 ;
if( percentage >= 90 ){
    console.log("Grad A");
}
else if( percentage >= 80 ){
    console.log("Grad B");
}
else if( percentage >= 70 ){
    console.log("Grad C");
}
else if( percentage >= 90 ){
    console.log("Grad A");
}
else if( percentage >= 60 ){
    console.log("Grad D");
}
else if( percentage >= 40 ){
    console.log("Grad E");
}
else {
    console.log("Grad F");
}
*/

// ====================( 15 ) (switch)======================

/*
var num = +window.prompt("Enter the month number form 1 to 12");
switch(num){
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log(" 31 days ");
    break;

    case 4:
    case 6:
    case 9:
    case 11:
        console.log(" 30 days ");

    case 2:
        console.log("28 days ");  

    default:
        console.log("Invalid month number");
}

*/

// ====================( 16 ) (switch)======================

/*
var ch = window.prompt(" Enter an alphabet: ");
switch(ch){
    case "a" :
    case "e" :
    case "i" :
    case "o" :
    case "u" :
        console.log(" it char is vowel ");
        break ;
    default :
        console.log("it char is consonant");
}
*/

// ====================( 17 ) (switch)======================

/*
var num1 = +window.prompt(" Enter Your Number ");
var num2 = +window.prompt(" Enter Your Number ");
switch(true){
    case (num1 > num2) :
        console.log( "Maximum is: " + num1);
    break ;

    case (num1 < num2):
        console.log("Maximum is: " + num2);
    break ;
    
    default:
        console.log("Both numbers are equal");
}
*/

// ====================( 18 ) (switch)======================

/*
    var num = +window.prompt(" Enter Your Number ");
    switch(num % 2){
        
        case 0 :
            console.log(" even number ");
        break ;

        case 1 :
        case -1 :
            console.log(" odd number ");

        break ;
    }
*/

// ====================( 19 ) (switch)======================

/*
var num = +window.prompt(" Enter Your Number ");
switch(true){
    case (num > 0) :
        console.log(" positive number");
    break ;

    case num < 0 :
        console.log(" negative number");
    break ;

    default :
        console.log(" zero ");

    }
*/

// ====================( 20 ) (switch)======================

/*
var num1 = +window.prompt(" Enter Your first Number :");
var operator = window.prompt(" Enter operator ( + , - , * , / ) :");
var num2 = +window.prompt(" Enter Your scound Number :");

switch(operator){
    case "+":
        console.log( num1 + num2 );
        break ;
    case "-":
        console.log( num1 - num2 );
        break ;

    case "*":
        console.log( num1 * num2 );
        break ;
    
    case "/":
        if(num2 == 0 ){
            console.log("Error: Division by zero not allowed!");
        }
        else {
            console.log( num1 / num2); 
        }    
        break ;
        
        default:
        console.log("Invalid operator");
}
*/
