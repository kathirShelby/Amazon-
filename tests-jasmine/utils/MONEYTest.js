  import {formatCurrency} from '../../scripts/utls/money.js';

  describe('test the formatecurrency',()=>{
    it('converst cents into doller',()=>{
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it ('works with 0',()=>{
        expect (formatCurrency(0)).toEqual('0.00');
    }); 
    it('rounds up to nearst cent',()=>{
        expect(formatCurrency(2000.5)).toEqual('20.01');
    });
  });




