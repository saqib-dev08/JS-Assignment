/* Name: M. Saqib Ali Khan
   Date: 03 August, 2025
   Batch: 17 */

/*Question 01*/
var firstname="Saqib ";
var lastname="Khan";
var fullname= firstname + lastname;
alert(fullname);

/*Question 02*/
var a="5";
var b=2;
var result= a + b;
console.log(result);
/*Explanation: It's result is 52 and not 7 beacause we've wrote the value of a in quotations and Javascript consider every quotations value as string...That's why, It considered the value of a as a string and after adding it shows the result 52.*/

/*Question 03*/
var a= 10;
var b= 5;
var c= ++a + b-- + --b;
console.log(c);
/*Explanation: It's result is 19, because here the first operation is pre-increment operator which makes the value of a 11 imediately then the second operation is post-decrement operator which makes the value of b 4, not immediately but after So now the value of b is 5 but after it will be 4...So after adding it the value becomes 11+5=16, and then the third operation is pre-decrement operator which makes the value of b 4 from 3 immediately So. now the value of b is 3, then after adding these two operands our result will be 16+3=19.*/

/*Question 04*/
var a= "20";
var b= 3;
var c= +a * b;
console.log(c);

/*Question 05*/
var a= 3;
var b= 3;
var c= a / b;
console.log(c);
/*Explanation: Hence, 3 is number which is when divided by 3 it's remainder will be 1.

/*Question 06*/
var student = "Hassan ";
var score = 88;
var output= student + "got " + score + " marks in JavaScript!";
alert(output);

/*Question 07*/
var x = 5;
var y = x++ + ++x - --x;
console.log(y);
/*Explanation: The first operation is post-increment operator, so it will return the value of x 5, but after it's value will become 6, then the second operator is pre-increment operator so now the vaue of x is 7, So 5+7=12, now the third operation is pre decrement operator, So, the value of x will become 6 immediately..So, 12-6=6.*/

/*Question 08*/
/*var 1first= 1;*/
var first= 1;

/*var #second= 2;*/
var $second= 2;

/*var third num= 3;*/
var thirdnum=3;

/*var -fourth= 4;*/
var _fourth= 4;

/*var @fifth= 5;*/
var fifth= 5;

/*Question 09*/
var perfume= 2500;
var quantity= 4;
var result= perfume*quantity;
alert(result);

/*Question 10*/
var a= 2 - 4 + 3 * 5;
console.log(a)
/*Explanation: It's answer is 13 because of BODMAS rule of mathematical expressions..which means firstly divide then multiply then addition and then last subtraction..*/

/*Bonus*/
var msg = "Total: " + (5 + 5) * 2;
alert(msg);
/*Explanation: It's answer is 20 because of BODMAS rule in which it first calculate the brackets and then does Division, Multiplication, Addition and Subtraction */

