
// Examples of strings in JavaScript
let singleQuoteString = 'Hello, World!';
let doubleQuoteString = "Hello, World!";
let templateLiteralString = `Hello, World!`;

// Strings can include letters, numbers, symbols, and spaces
let mixedString = "123abc!@#";

//string ki index hoti hai
let str = "shubhi";
console.log(str[0]); // s
console.log(str.length); // 6 // spaces are also counted.
console.log(str[str.length-1]); // i

// Strings are immutable, meaning they cannot be changed directly
let str2 = "Hello"; 
str2[0] = "h"; // This will not change the string

//string methods
//1. trim //to remove spaces from start and end
let st = "   hello shubhi   "
st = st.trim();
console.log(st); // "hello shubhi" this gives new string. OG string is not changed as strings are immutable

//2. same with toUpperCase and toLowerCase gives new string.

//slice
let name = "shubhi";
// let slicedName = name.slice(0,3); // "shu" includes index 0, 1, 2 ,last waali ni.
// let slicedName = name.slice(1,3); // "hu" includes index 1, 2
// let slicedName = name.slice(1); // "hubhi" includes index 1 to end
// let slicedName = name.slice(-1); // "i" includes last index only
let slicedName = name.slice(-3,-1); // "bh" includes index -3, -2 (negative indexing starts from end)
// let slicedName = name.slice(-3); // "bhi" includes index -3 to end
console.log(slicedName);

