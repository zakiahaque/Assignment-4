// who will get max number will get the strawberry

//simple way
let n1=75;
let n2=99;

function getMax (n1,n2){
    if (n1>n2){
        return n1;
    }
    else{
        return n2;
    }
}
const max1 = getMax(75,99);
console.log(max1);


//for 3 

const jim = 256 ;
const tim = 560 ;
const kim = 260 ;

if (jim > tim && jim > kim){
    console.log('jim boss')
}
else if(tim > jim && tim > kim){
     
    console.log("tim boss");
}
else{
     console.log("kim boss");
}


//for lots of people

const max = Math.max(12,56,89,90,110)
console.log('get the max: ',max);