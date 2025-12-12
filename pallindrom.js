let s = "ShahS";
let i = 0, j = s.length-1;

while(i<j){
    if(s[i] !== s[j]){
        console.log("Not a pallandrom")
        break;
    }
    i++;
    j--;
}

if(i === j){
    console.log("Palandrom")
}