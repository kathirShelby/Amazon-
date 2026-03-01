import formatCurrency from "../scripts/utls/money.js"

console.log('testing the amount of product formatecurrency');

console.log('converting cents into dollers')

if (formatCurrency(2095)==='20.95'){
    console.log('passed')
}else{
    console.log('failed')

}
console.log('testing 0 is working ')

if(formatCurrency(0)==='0.00'){
    console.log('passed')
}else{
    console.log('failes')
}

console.log('testing round up the nearest value ')
if(formatCurrency(2000.5)==='20.01'){
    console.log('passed')
}else{
    console.log('failed')
}

if(formatCurrency(2000.4)==='20.00'){
    console.log('passed')
}else{
    console.log('failed')
}