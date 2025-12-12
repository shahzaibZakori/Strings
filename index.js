let s = "Shahzaib";

//length
console.log(s.length); // -> string property

//slice(start - end) (can be either positive or negative[from opposite side])
console.log(s.slice(0, 4)); //Shah 
console.log(s.slice(-4, s.length)); //zaib

// substring 
console.log(s.substring(0, 4)); //Shah
console.log(s.substring(-4, s.length)) // Shahzaib -> because dont know from where the user want the substring 
console.log(s.substring(4)) //zaib -> you can only give the starting 


// toUppercase
console.log(s.toUpperCase());

// concat
console.log(s.concat(" Zakori"));




