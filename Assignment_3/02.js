// Q1) Create an array of states in india.
// Remove all the names starting with vowels from the list. Use array.filter.

console.log("____1____");

let states = ["Bihar","West Bengal","Karnatka","Andhra Pradesh","Madhya Pradesh", "Uttar Pradesh", "Odisha", "Kerala", "Tamil Nadu", "Rajasthan", "Assam", "Maharashtra","Delhi","Haryana","Assam"];

let result = states.filter(state => !["A","E","I","O","U"].includes(state[0].toUpperCase()));

console.log(result);



// Q2) let str = 'I love my India'
// output expected = 'India my love I'
// Write code for this.

console.log("____2____");

let str = "Man Iron";
let output = str.split(" ").reverse().join(" ");
console.log(output)



// Q3) let string = 'INDIA'
// output = 'INDONESIA'
// Use array.splice

console.log("____3____");

let string = ["I","N","D","I","A"];
string.splice(2, 3, "D", "O", "N", "E", "S", "I", "A");
console.log(string.join(""));



// Q4) Take any string with minimum 20 characters. Count number of consonant and vowel in the string.

console.log("____4____");

function countVowelsAndConsonants(str) {
    str = str.toLowerCase();
    let vowels = "aeiou";
    let vowelCount = 0;
    let consonantCount = 0;

    for (let char of str) {
        if (/[a-z]/.test(char)) {
            if (vowels.includes(char)) {
                vowelCount++;
            } else {
                consonantCount++;
            }
        }
    }
    return { vowelCount, consonantCount };
}

let myString = "Let's learn Java as a backend";
let result2 = countVowelsAndConsonants(myString);

console.log("String:", myString);
console.log("Vowels:", result2.vowelCount);
console.log("Consonants:", result2.consonantCount);


// Q5) Write a function to replace wrong word with correct word in any sentance.
// Like this - correctfn(string, wrong, correct)
// Use string.replace in function.

console.log("____5____");

function correctfn(string, wrong, correct) {
    return string.replace(wrong,correct)
}

let wrongString = "Hello wrld";
let result3 = correctfn(wrongString, "wrld", "world!!!");

console.log(result3);






// Q6) inputArr = [1,2,3,9,10,7,5,4,3]
// answer = [9, 10, 7]
// User array.filter and return numbers greater than 5.

console.log("____6____");

inputArr = [1,2,3,9,10,7,5,4,3]

let ans = inputArr.filter(num => num >5)
console.log(ans);



// Q7)
// const students = [
// { name: "Ram", scores: [80, 70, 60] },
// { name: "Mohan", scores: [80, 70, 90] },
// { name: "Sai", scores: [60, 70, 80] },
// { name: "Hemang", scores: [90, 90, 80, 80] },
// ];
// Output = [
// { name: "Ram", average: 70 },
// { name: "Mohan", average: 80 },
// { name: "Sai", average: 70 },
// { name: "Hemang", average: 85 },
// ];
// Use array.map and array.reduce.

console.log("____7____");

const students = [
    { name: "Ram", scores: [80, 70, 60] },
    { name: "Mohan", scores: [80, 70, 90] },
    { name: "Sai", scores: [60, 70, 80] },
    { name: "Hemang", scores: [90, 90, 80, 80] },
    ];

    const Output = students.map(({name, scores}) => {
        let average = scores.reduce((a,b) => a+b ,0) / scores.length;
        return {name, average};
    }) 

    console.log(Output);





// Q8) Write a function to find repeated sum of digits until there is only a single digit in the number.
// Example - 456 - 4+5+6 = 15 - 1+5 = 6.

console.log("____8____");

function sumOfDigit(num) {
    let sum =0;
    while(num >0) {
        sum = sum+ num %10;
        num = Math.floor (num/10);
    }
    return sum;
}

console.log(sumOfDigit(23));



// Q9) Write a function to count the number of words in a paragraph.

console.log("____9____");

function count(paragraph) {
    return paragraph.trim().split(/\s+/).length;
}
let para = "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc."
console.log(count(para));

// Q10) Write a function to reverse a string.
// Input - Hello
// Outpur - olleH

console.log("____10____");

function reverse(str) {
    let revstr="";
    for(let i = str.length-1; i >= 0; i--) {
        revstr = revstr + str[i];
    }
    return revstr;
}
console.log(reverse("Hello"));



// Q11)
// Input

// [
//     student1: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     },
//     student2: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     },
//     student3: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     }
// ]
    
// Output: -
// [
//     student1: {
//         average: 44
//     },
//     student2: {
//         average: 44
//     },
//     student3: {
//         average: 44
//     }
// ]
// Write code to find average as mentioned above. Use array and object methods.

console.log("____11____");

let input = {
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }
};

let output2 = Object.entries(input).map(([key, subjects]) => {
    let scores = Object.values(subjects);
    let avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    return { [key]: { average: avg } };
});

console.log(output2);