let valores = [8, 1, 7, 4, 2, 9]

//console.log(valores)
/*
console.log(valores[0])
console.log(valores[1])
console.log(valores[2])
console.log(valores[3])
console.log(valores[4])
console.log(valores[5])

for(let pos = 0; pos < valores.length; pos++) {
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)


for(let pos in valores) {// para cada posição em num
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}
*/

let num = [8, 1, 7, 4, 2, 9]
let pos = num.indexOf(5)// o comando busca o valor e informa sua posição dentro do vetor

if (pos ==-1) {// -1 significa que o valor não foi encontrado no vetor
    console.log('O valor não foi encontrado!')
} else{
    console.log(`O valor 4 está na posição ${pos}`)
}


