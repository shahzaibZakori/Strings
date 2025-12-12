// finding the frequency of elements in a string

// let string = "ShahzaibZakori";
// let frequencyArray = new Array(128).fill(0);
// let charOrder = []; // Track order of first appearance


// for(let i = 0; i<string.length; i++){
//     let c = string.charCodeAt(i);
//     if(frequencyArray[c] === 0){
//         charOrder.push(c); // Only add when first encountered
//     }
//     frequencyArray[c]++
// }


// for(let i = 0; i<charOrder.length; i++){
//     let charCode = charOrder[i];
//     console.log(String.fromCharCode(charCode)+" appears "+ frequencyArray[charCode])
// }

//Solution 2

function calcFreq(string){
    let map = {};
    for(ch of string){
        map[ch] = (map[ch] || 0) + 1;
        }
        return map;
}

console.log(calcFreq("12435438-271@1234(mafl."))

