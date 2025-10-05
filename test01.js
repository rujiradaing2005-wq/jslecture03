// ใช้งานโมดูลแบบ CommonJS
const { display } = require('./dti-woo.js')
const sau01 = require('./dti-wow.js')
require('./dti-woo.js')

console.log(sau01.data1)
console.log(sau01.data2)

sau01.data1 = 'Eiei'
console.log(sau01.data1)

sau01.sum(10, 20) // argument

console.log('--------------')

display()
console.log(total(10, 20))
