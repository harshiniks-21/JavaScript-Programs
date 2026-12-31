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
//gnimmargorP avaJ
let t2=s1.split("").reverse().join("");
console.log(t2);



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
//*2.4]Read one sentence and reverse the characters inside every word, keeping the words themselves in their original order.
// * This is not the same as reversing the order of the words: the first word stays first, it is only spelled backwards.
let sentence="Automation Testing Rocks";
let m=sentence.split(" ");
for (let i = 0; i < m.length; i++) {
    m[i] = m[i].split("").reverse().join("");
}
// m[0]=m[0].split("").reverse().join("");
// m[1]=m[1].split("").reverse().join("");
// m[2]=m[2].split("").reverse().join("");
let z1=m.join(" ");
console.log(z1);



//*3]Reverse a number.
let num=1234
let num1=num.toString().split("").reverse().join("");
console.log(num1);
//*4]Check the number is even or Odd.
function check(a){
    if(a%2==0){
        console.log(`${a} is an Even number`)
    }
    else{
        console.log(`${a} is not an Even number`)
    }
}
check(6);

//*5]Check the given number is prime or not.
let no=5;
let count=0;
for(let i=no;i>=1;i--)
    {
        if (no%i==0)
            {
                count++
            }
            
    }
if(count===2)
    {
        console.log(`${no} is a prime number`)
    }
else
    {
        console.log(`${no} is not a prime number`)
    }


//*6]Largest number among Three numbers.
let a=100;
let b=500;
let c=10;
let d=Math.max(a,b,c);
console.log(d);

//*6.1]Without Using Built-in function find the largest number.
let a1=100;
let b1=500;
let c1=10237983984;
if(a1>b1 && a1>c1)
    {
        console.log(`${a1} is greatest`)
    }
    if(b1>c1 && b1>a1)
    {
        console.log(`${b1} is greatest`)
    }
    if(c1>a1 && c1>b1)
    {
        console.log(`${c1} is greatest`)
    }

    //*7]Find a factorial of a number.
   let fact=1;
   let number=5;
   for(let i=number;i>=1;i--)
    {
        fact=fact*i;
   }
   console.log(fact);

    //*8]Check whether a string is a palindrome.
   let string1="KANAKA";
   let rev1="";
   for(let i=string1.length-1;i>=0;i--)
   {
    rev1=rev1+string1.charAt(i);
   }
   if(rev1===string1){
    console.log(`${string1} is a Palidrome`);
   }
   else{
        console.log(`${string1} is not a Palidrome`);
   }
   console.log(rev1)

   //*9]Reverse a number without converting it into a string.
   let given_num=12345;
   let reversed_num=0
   while(given_num!=0){
    let no=given_num%10;
    reversed_num=reversed_num*10+no;
    given_num=Math.floor(given_num / 10);
   }
   console.log(reversed_num);

//*10]Count vowels and consonants in a string.
   let str="Harshini"
   let vowel=0;
   let consonent=0;
   const lowercase=str.toLowerCase();
   const Vowellist="aeiou";
   for(let char of lowercase)
    {
        if(char>="a" && char<="z")
            {
                if(Vowellist.includes(char))
                {
                    vowel++;
                }
                else{
                    consonent++;
                }
        }
   }
   console.log(vowel);
   console.log(consonent);

   //*11]Check the number is even or odd.
   function even(a){
        if(a%2==0){
            console.log(`${a} is an Even Number`);
        }
        else{
            console.log(`${a} is not an Even Number`);
        }
   }
   even(5);
   even(6);
   //*12]Remove Duplicate Character from a String.
     let strring = "programming";

     let resultt = [...new Set(strring)].join("");

      console.log(resultt);
   //?o/p=>progamin
   //*13].Count the occurrence of each character in a string
   let occ_String="HARSHINI"
   let occ_count={}
   for(let  char of occ_String){
    if(occ_count[char]){
            occ_count[char]++;
    }
    else{
             occ_count[char]=1;
    }
   }
   console.log(occ_count);

   //* 14].Find duplicate characters in a string.
   let dup="programming";
   let dup_count={};

   for( let char of dup){
        if(dup_count[char]){
            dup_count[char]++;   
        }
        else
        {
            dup_count[char]=1;
        }
    }
        for(let charr in dup_count){
            if(dup_count[charr]>1){
                    console.log(charr);

            }
        }
        //*15].Check whether two strings are anagrams.
        let str01="listen"
        let str02="silent"
        let res01=str01.split("").sort().join("");
        let res02=str02.split("").sort().join("");
        if(res01===res02){
            console.log('Both the strings are Anagram')
        }
        
