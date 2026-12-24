const mathOps = require('./script.js');

//addition
describe('addition', ()=>{
    test('adds positive integers',()=>{
        expect(mathOps["addition"](10, 4)).toBe(14);
    });
    test.skip('adds 0 and 0',()=>{
        expect(mathOps['addition'](0, 0).toBe(0));
    });
    test.skip('adds negatives',()=>{
        expect(mathOps['addition'](-5, 10).toBe(5));
    });
});

//subtraction
describe('subtraction', ()=>{
    test.skip('subtracts 0 and 0',()=>{
        expect(mathOps["subtraction"](0,0).toBe(0));
    });
    test.skip('subtracts negatives from 0',()=>{
        expect(mathOps["subtraction"](-1,0).toBe(-1));
    });
    test.skip('subtracts negative from negative',()=>{
        expect(mathOps["subtraction"](-1,-2).toBe(1));
    });
});

//multiplication
describe('multiplication', ()=>{
    test.skip('multiplies 0 and 0',()=>{
        expect(mathOps["multiplication"](0,0).toBe(0));
    });
    test.skip('multiplies any number by 0 and returns 0',()=>{
        expect(mathOps["multiplication"](-10,0).toBe(0));
    });
    test.skip('multiples positives',()=>{
        expect(mathOps["multiplication"](2, 5).toBe(10));
    });
});

//division
describe('division', ()=>{
    test.skip('divides 0 and 0',()=>{
        expect(mathOps["division"](0, 0).toBe(0));
    });
    test.skip('divides positive integers',()=>{
        expect(mathOps["divison"](2,2).toBe(1));
    });
    test.skip('divides negative integers',()=>{
        expect(mathOps["division"](-4, 2).toBe(-2));
    });
});