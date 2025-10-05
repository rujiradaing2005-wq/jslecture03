// สร้างโมดูลแบบ CommonJS
let info1 = 'Hi'

const info2 = 'Hello'

function showHey() {
    console.log('Hey')
}

const total1 = (n1, n2) => {
    return n1 + n2
}

module.exports.info1 = info1
module.exports.info2 = info2
module.exports.display = displayHey
module.exports.total = total