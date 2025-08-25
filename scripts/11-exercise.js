let Array = [1,2,3]
let secArray = [];

addOne(Array);

function addOne (){

for(let i=0; i<=Array.length-1; i=i+1){
  secArray.push(Array[i]-1);
}
}

console.log(secArray);



