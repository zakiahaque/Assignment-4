// const numbers = [45,65,23,98,19]

// for(const number of numbers){
//     console.log(number);
// }

const products = [
    {id: 1, name: 'walton phone',price:19000},
    {id: 2, name: 'xiomi phone',price:17000},
    {id: 3, name: 'mac book ',price:190000},
    {id: 4, name: 'vevo ',price:25000},
    {id: 5, name: 'oppo Phone',price:37000},
];


function matchedProduct(products,search){
    let matched= [];
    for (const product of products) {
        if(product.name.toLowerCase().includes(search.toLowerCase())){
            matched.push(product);
        }

    }
    return matched;
}

const result = matchedProduct(products,'phone');
console.log(result);