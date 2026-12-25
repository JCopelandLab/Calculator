// making an object that contains all basic mathmetical operators name: mathOps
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
            return a * b + 0;
        })
    },
    "division": function(...nums){
    let dividends = [...nums];
    return dividends.reduce((a, b)=>{
        return a / b;
    })
}
};



//Do not edit below this line
module.exports = mathOps;