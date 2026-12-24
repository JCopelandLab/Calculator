// making an object that contains all basic mathmetical operators name: mathOps
// caveats :



const mathOps = {
    "addition": function(...nums){
        let addends = [...nums];
        return addends.reduce((a, b)=>{
            return a + b;
        });
    },
    "subtraction": function(...nums){
        let minuends = [...nums];
        return minuends.reduce((a, b)=>{
            return a - b;
        })
    },
    "multiplication": function(...nums){
        let factors = [...nums];
        return factors.reduce((a, b)=>{
            return a * b;
        })
    },
    "division": function(...nums){
    let dividends = [...nums];
    return dividends.reduce((a, b)=>{
        return a / b;
    })
}
};

console.log(mathOps["addition"](2, 2));
console.log(mathOps["subtraction"](-1, -2));
console.log(mathOps["subtraction"](2,2,2,-2,-2));
console.log(mathOps["multiplication"](2,8,2));
console.log(mathOps["division"](8,2,2));


//Do not edit below this line
module.exports = mathOps;