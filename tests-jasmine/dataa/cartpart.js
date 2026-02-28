import {addtocart, cart,loadfromstroage, updateDeliveryOption} from '../../data/cart.js';

describe('test suite :addtocart',()=>{

    it('add an exsting product to cart',()=>{
            spyOn(localStorage,'setItem');
        spyOn(localStorage,'getItem').and.callFake(()=>{
            return JSON.stringify([{
            productId :'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity:1,
            deliveryOptionId:'1'


        }]);
        });

        loadfromstroage();

                addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(2);

           });
    it('add a new product to cart',()=>{
             spyOn(localStorage,'setItem');


        spyOn(localStorage,'getItem').and.callFake(()=>{
            return JSON.stringify([]);
        });

        loadfromstroage();
        

        addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);

    });
}); 