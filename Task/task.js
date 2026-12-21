//*1]Addition of two number's.
function add(a,b){
    return a+b;
}
console.log(add(2,3))

//*2]reverse a string with using inbuilt methods.
let s="String";
let t=s.split("").reverse().join("");
console.log(t);

//*2.1]reverse a string which contains multiple strings.
let s1="Java Programming";
let t1=s1.split(" ").reverse().join(" ");
console.log(t1);

//*2.2]Reverse a string without using inbuilt methods.
let string="Harshini"
let rev="";
for (let i=string.length-1;i>=0;i--){
    rev=rev+string.charAt(i);
}
console.log(rev);

//*2.3]Reverse a Word in a Sentence with using inbuilt methods.
let z="My name is Harshini";
let word=z.split(" ");
console.log(word);
word[1]=word[1].split("").reverse().join("");
console.log(word[1]);
result=word.join(" ");
console.log(result);
