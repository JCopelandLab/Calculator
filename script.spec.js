const mathOps = require('script.js');

//addition
describe('addition', ()=>{
    test('adds numbers',()=>{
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
    test.skip('subtracts 0 and 0',()=>{});
    test.skip('',()=>{});
    test.skip('',()=>{});
});

//multiplication
describe('multiplication', ()=>{
    test.skip('multiplies 0 and 0',()=>{});
    test.skip('',()=>{});
    test.skip('',()=>{});
});

//division
describe('division', ()=>{
    test.skip('divides 0 and 0',()=>{});
    test.skip('',()=>{});
    test.skip('',()=>{});
});