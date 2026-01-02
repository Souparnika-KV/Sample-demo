// console.log("Hello World");
// console.warn("Alert");
// console.error("Error");
// document.writeln("Welcome to Java Script");

const pi=3.14
console.log(typeof(pi));
console.log(pi);
// pi=7; error
var myName
myName="Sou"
console.log(myName);
console.log(typeof(myName));
var myName="Adil"//reassign and redeclare
console.log(myName);
let prof="Professor"
console.log(prof);
prof="trainer"//reassign
console.log(prof);
// let prof="" error in redeclare

console.log(100%5)
console.log(2**5)//exponent

let a=5
a+=3//a=a+3
console.log(a)

let flag1 = true
let flag2 = false

console.log(flag1 && flag2) //and
console.log(flag1 || flag2) //or
console.log(!flag1)//not
console.log(!flag2)
console.log(flag1 == flag2) //just value matching
console.log(flag1 === flag2)//value and type matching

let c=10
let d="10"
console.log(c==d)
console.log(c===d)

console.log((flag1!=flag2)||(2==3))
let x=10
let y=20
if(x>y)
{
    console.log(`${x} is greater than ${y}`)
}
else if(y>x)
{
    console.log(`${y} is greater than ${x}`)
}

let time=new Date().getHours()
console.log(time)
if(time < 12)
{
    console.log("Good Morning")
}
else if(time=>12 && time <= 16)
{
    console.log("Good Afternoon")
}
else if(time > 16 && time <= 20)
{
    console.log("Good Evening")
}

// let sum =0
// for(let i=0;i<=10;i++)
// {
//     if(i%2==0)
//     {
//         sum+=i
//     }
// }
// console.log(sum)

//Objects : reference type
let student={
    name:"Hari",
    age:"22",
    hobby:"Singing"
}
console.log(student)
console.log(student.name)

let seasons=['winter','summer','autumn']
console.log(seasons)
console.log(seasons.length)
//console.log(seasons[1])
for(let i=0;i<3;i++)
{
    console.log(seasons[i])
}

function Sum(n)
{
   let sum =0
   for(let i=0;i<=n;i++)
  {
    if(i%2==0)
    {
        sum+=i
    }
  }
   return(sum)
}
const output=Sum(20)
console.log(output)


function Eligible(age)
{
    if(age>18)
    {
        return "Person is eligible to vote"
    }
    else
        {

         return "Person is not eligible to vote ."
    }
}
const out = Eligible(21)
console.log(out)

//array of objects
const employees=[
    { name: "Adil", age:21},
    { name: "Rasheedhikka", age:55},
    { name: "Aaaadil", age:21}
]

//forEach
employees.forEach(display)

function display(val)
{
    console.log(val)
}//similar to combination of lambda and map in python

// let numbers =[10,20,30,40,50]
// numbers.forEach(displays)
// function displays=(val)=>
// {
//     console.log(val+5)
// }

// numbers.forEach((i) => console.log(i+6));
//i
const add=(a,b) =>  a+b
console.log(add(5,10))
//evensum
const sum=(n) => { let sum =0
   for(let i=0;i<=n;i++)
  {
    if(i%2==0)
    {
        sum+=i
    }
  }
   return(sum)}
   console.log(sum(10))
   let numbers =[10,20,30,40,50]
// numbers.forEach(displays)
const displays=(val)=>
{
    console.log(val+5)
}
document.getElementById("demo").innerHTML="hello world"
numbers.forEach(displays)
const str = document.getElementsByClassName("intro");
console.log(str);
document.getElementById("demo").innerText='The first paragraph with class = "intro" is : ' + str[0].innerText;

const str1 = document.querySelector("#demo1")
str1.textContent = "Hello Rit"
function displayDate() {
    document.getElementById("demo").innerHTML=Date();
}