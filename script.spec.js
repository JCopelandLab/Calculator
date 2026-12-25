const mathOps = require('./script.js');

//addition
describe('addition', ()=>{
    test('adds positive integers',()=>{
        expect(mathOps["addition"](10, 4)).toBe(14);
    });
    test('adds 0 and 0',()=>{
        expect(mathOps["addition"](0, 0)).toBe(0);
    });
    test('adds negatives',()=>{
        expect(mathOps["addition"](-5, 10)).toBe(5);
    });
});

//subtraction
describe('subtraction', ()=>{
    test('subtracts 0 and 0',()=>{
        expect(mathOps["subtraction"](0,0)).toBe(0);
    });
    test('subtracts negatives from 0',()=>{
        expect(mathOps["subtraction"](-1,0)).toBe(-1);
    });
    test('subtracts negative from negative',()=>{
        expect(mathOps["subtraction"](-1,-2)).toBe(1);
    });
});

//multiplication
describe('multiplication', ()=>{
    test('multiplies 0 and 0',()=>{
        expect(mathOps["multiplication"](0,0)).toBe(0);
    });
    test('multiplies negatives and returns correct sign',()=>{
        expect(mathOps["multiplication"](-10, -10)).toBe(100);
    });
    test('multiples positives',()=>{
        expect(mathOps["multiplication"](2, 5)).toBe(10);
    });
    test('multiplies any number by 0 and returns 0',()=>{
        expect(mathOps["multiplication"](-10,0)).toBe(0);
    });
});

//division
describe('division', ()=>{
    test('cannot divide 0 by 0',()=>{
        expect(mathOps["division"](0, 0)).toBe(NaN);
    });
    test('divides positive integers',()=>{
        expect(mathOps["division"](2,2)).toBe(1);
    });
    test('divides negative integers',()=>{
        expect(mathOps["division"](-4, 2)).toBe(-2);
    });
});