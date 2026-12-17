// making an object that contains all my mathmatical operators name: function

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
    },
    "division": function(...nums){
    let dividends = [...nums];
}
};

console.log(mathOps["addition"](2, 2));
console.log(mathOps["subtraction"](2,2,2,-2));