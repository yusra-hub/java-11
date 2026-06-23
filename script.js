//ASIIC
var word = prompt("enter character")
var code = word.charCodeAt(0)
if (code >= 48 && code <= 57){
    document.write("it is a number")
}
else if(code >= 65 && code <= 90){
     document.write("it is a uppercase")
}
else if (code >= 97 && code <= 122){
     document.write("it is a lowercase" + "<br>")
}
// integers
var num1 = +prompt("enter a first integers")
var num2 = +prompt("enter second integers")
if (num1 > num2){
    document.write("it is a large number :" + num1 + "<br>")
}
else if (num1 < num2){
    document.write("it is a large number  : " + num2 + "<br>")
}
else if (num1 == num2){
     document.write("it is a equal : " + num2  + "<br>")
}
// check numbers
var num3 = +prompt("enter a number")
if (num3 > 0 ){
    document.write("the number is positive" + "<br>")
}
else if (num3 < 0 ){
       document.write("the number is negative" + "<br>")
}
else if (num3 == 0 ){
       document.write("the number is zero" + "<br>")
}
// check vowels
var vowels = prompt("enter a single alphabet")
if (vowels.length === 1){
    if (vowels === "a" || vowels === "e" || vowels === "i" || vowels ==="o" ||  vowels ==="u" ){
        document.write("true its a vowel"  + "<br>")
    }
    else{
        document.write("false, its not a vowel"  + "<br>")
    }
}
//taking password from user
var pass = "strawberry123"
var input = prompt("enter your password")
if (!pass){
    document.write("please enter password"  + "<br>")
}
else if (input === pass){
    document.write("Correct! The password you entered matches the original password"  + "<br>")
}
else {
    document.write("incorrect password"  + "<br>")
}
//fixing if else condition
var greeting;
var hours = 13
if (hours < 18){
    greeting = "Good day"
}
else {
    greeting = "Good evening"
} 
document.write(greeting  + "<br>");
// taking time as input
var time = +prompt("enter time in 24 hours like 1900 = 7pm")
if (time >= 0 && time <= 1200){
    document.write("good morning")
}
else if (time >= 1200 && time <= 1700){
      document.write("good afternoon")

}
else if (time >= 1700 && time <= 2100){
     document.write("good evening")

}
else if (time >= 2100 && time <= 2359 ){
     document.write("good night")

}