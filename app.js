// chapter 21 to 25

// question 6


//  var name1=prompt("Enter first name")
//  var name2=prompt("Enter last name")

//  var fullName = name1 + " " + name2; 
//  console.log(fullName.toUpperCase());


// question 7

// var City = "Hyderabad"

// console.log(City.replace("Hyderabad", "Islamabad"));

// question 8

// var message = "Ali and Sami are bestfriends. They play cricket and football together:"

// console.log(message.replaceAll("and" , "&"));


// question 9

// var number ="472";

// console.log(typeof number);

// console.log( "Number:"  +number );

// question 10

// var userinput = prompt("Enter any words u want to capital them");

// console.log(userinput.toUpperCase(balouch));


// question 11
// var userinput = prompt("Enter title case names")

// var titlecase = userinput.charAt(0).toUpperCase() + userinput.slice(1).toLowerCase();

// console.log("userinput :" + userinput +"\n");

// console.log("titlecase :" + titlecase +"\n");

// question 12

// var number = 35.36;

// var result = number.toString().replace("." ,"")
//  console.log(result);
 

// question 13

// var username = prompt("Enter your name");
// var matchfound= false;

// for(var i = 0; i < username.length; i++){
//     var charCode = username.charCodeAt(i);

//     if (charCode === 33 || charCode === 44 || charCode ===46 || charCode=== 64) {
//         matchfound = true;
//         break;
//     }
// }
// if (matchfound) {
//     alert("Please enter a valid  username without [@ , . !]");
    
// }

// else{
//     alert("Username is valid :"+ username);
// }

// // question 14
// var items = ["cake ", "apple pie", "cookie", "chips", "patties"];

// var userinput = prompt("Enter item to search ")

// var searchitem = userinput.toLowerCase();
// var matchfound = false;

// for (var i = 0; i < items.length; i++){
//     if (items[i].toLowerCase()=== searchitem) {
//         matchfound= true;
//         break;
        
//     }
// }
// if (matchfound) {
//     alert(userinput + ""+ "   is availbe at index" + items.indexOf(items.find(x => x.toLowerCase() === searchitem)) + "in our bakery.");

    
// }else{
//     alert("we are sorry ,"+ userinput + "is not available in our bakery.")
// }

// question 15
// var password = prompt("Enter your password:");
// var hasAlphabet = /[a-zA-Z]/.test(password);  
// var hasNumber = /[0-9]/.test(password);       
// var startsWithNumber = /^[0-9]/.test(password);
// var isValidLength = password.length >= 6;   

// if (!hasAlphabet || !hasNumber || startsWithNumber || !isValidLength) {
//     alert("Invalid password!\nPassword must:\n1. Contain alphabets and numbers\n2. Not start with a number\n3. Be at least 6 characters long");
// } else {
//     alert("Valid password: " + password);
// }

// question 16

// var university = "university Of karachi "

// var letters = university.split("")

// for(var i = 0; i < letters.length;i++){
//     console.log(letters[i]);
    
// }


// question 17

// var word = "Pakistan"

// var findindex= word.indexOf("n");
// console.log( word [findindex]);

// question 18 

// var text = "The quik brown fox jumps over the lazy dog."

// var word = "the";
// var count = (text.toLowerCase().match(new RegExp("\\b" + word + "\\b", "g"))|| []).length;
        

// chapter 26 to 30
// question 1

// var number = prompt("Enter positive integer");

// var roundnumber = Math.round(number);
//  var floornumber = Math.floor(number);
//  var ceilnumber = Math.ceil(number);

// console.log("Number: " + number);
// console.log("Round: " +  roundnumber);
// console.log("Floor: " + floornumber);
// console.log("Ceil: " + ceilnumber);


// question 2

// var number = prompt("Enter negative floating point ");

// var roundnumber = Math.round(number);
//  var floornumber = Math.floor(number);
//  var ceilnumber = Math.ceil(number);

// console.log("Number: " + number);
// console.log("Round: " +  roundnumber);
// console.log("Floor: " + floornumber);
// console.log("Ceil: " + ceilnumber);

// question 3

// for(var i = -4; i <= 4; i++){
//     console.log("Number :" + i+ "| Absolute :" +Math.abs(i));
    
// }

// question 4

// var random = Math.ceil(Math.random() *6);
// console.log(random);

// question 5

// var Headuser = prompt("Enter head username");
// var tailuser = prompt("Enter tail username");

// var toss = Math.round(Math.random());

// if (toss === 1){
//     console.log(Headuser , "Win the game");
    
// } else{
//     console.log(tailuser ,"Win the game" );
    
// }

// question 6

// var random = Math.round(Math.random()*100)

// console.log(random);

// question 7

// var userinput = prompt("Enter your weight(e.g , 50, 50kg , 50.2kgs, 50.2kg ) ")

// var weight = parseFloat(userinput);

// console.log("The weoght of user is " + weight + ""+ "  kilograms");


// question 8

// var secretNumber = Math.floor(Math.random()* 10)+1;

// var userinput = prompt("enter number between 1 to 10");

// if (parseInt(userinput)=== secretNumber) {
//     alert("Congratulation! this is secret number "+secretNumber)

    
// }else{
//   alert("not a secretNumber" +secretNumber)  
// }
