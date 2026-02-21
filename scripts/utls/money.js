export function formatCurrency(priceCensts){
   return ( Math.round (priceCensts)/100).toFixed(2);
}

export default formatCurrency;