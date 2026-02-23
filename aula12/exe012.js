//var horas = 8
var agora = new Date()
var horas = agora.getHours()
console.log(`Agora são ${horas} horas.`)
if (horas > 12 ) {
    console.log('Boa tarde!')
} else if (horas >= 18) {
    console.log('Boa noite!')
} else {
    console.log('Bom dia!!!')
}