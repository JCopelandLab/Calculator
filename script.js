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
    },
    "multiplication": function(...nums){
        let factors = [...nums];
    },
    "division": function(...nums){
    let dividends = [...nums];
}
};

console.log(mathOps["addition"](1, 2, 3, 100, -6));