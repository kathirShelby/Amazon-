import { renderOrderSummary } from "./checkout/orderSummery.js";
import { renderPaymentSummary } from "./checkout/payment.js";
import { loadProducts,loadProductFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

//import '../data/cart-class.js';
//import '../data/backend-pratice.js';

  async function loadPage (){

      try {
           // throw 'erro1';
            
      await loadProductFetch();

     const value = await new Promise((resolve,reject)=>{
      //throw 'erroe2';
                 
      loadCart(()=>{
            //reject('error3');
                 resolve('value3');
           });
         });  

      } catch(error){
            console.log ('unexpected error try again');

      }     
        renderOrderSummary();
        renderPaymentSummary();     
}
loadPage()


/*

Promise.all([
 
      loadProductFetch(),
     new Promise((resolve)=>{
                 loadCart(()=>{
                 resolve();
           });
         })     
      ]).then((values)=>{
            console.log(values); 
        renderOrderSummary();
        renderPaymentSummary();

      });

      */

/*
new Promise((resolve)=>{
       
      loadProducts(()=>{
      resolve('value1');
      });

}).then((value)=>{

        console.log(value);


        return new Promise((resolve)=>{
                 loadCart(()=>{
                 resolve();
                 });
         });

      }).then(()=>{
        renderOrderSummary();
        renderPaymentSummary();
        
      })
        */

/*

loadProducts(()=>{
        loadCart(()=>{
       renderOrderSummary();
        renderPaymentSummary();
        });
       

        });
        */

