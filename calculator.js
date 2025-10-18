function add(n1,n2){
    return n1 + n2 ;
}
function sub(n1,n2){
    return n1 - n2 ;
}
function mul (n1,n2){
    return n1 * n2 ;
}
function div(n1,n2){
    return n1 / n2 ;
}

function calculator( a, b, operation){
    if(operation === 'add'){
        const result = add(a,b);
        return result;
    }
    else if(operation === 'sub'){
        const result = sub(a,b);
        return result;
    }
    else if(operation === 'mul'){
        const result = mul(a,b);
        return result;
    }
    else if(operation === 'div'){
        const result = div(a,b);
        return result;
    }

    else{
        return 'operation is not allowed'
    }
}
const result =calculator(5,7,'add')
console.log(result)