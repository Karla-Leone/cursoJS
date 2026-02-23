var agora = new Date()
var diaSem = agora.getDay()
/* 
= 0 = Domingo
1 = Segunda
2 = Terça
3 = Quarta
4 = Quinta
5 = Sexta
6 = Sábado
*/

console.log(diaSem)

switch(diaSem) {
    case 0: 
        console.log('Domingo')

    case 1: 
        console.log('Segunda-feira')

    case 2: 
        console.log('Terça-feira')

    case 3: 
        console.log('Quarta-feira')

    case 4: 
        console.log('Quinta-feira')

    case 5: 
        console.log('Sexta-feira')

    case 6: 
        console.log('Sábado')
 
    default:
        console.log('ERRO!!! Dia inválido.')
}