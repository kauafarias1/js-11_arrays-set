import readline from 'readline-sync'

const numeros: Set<Number> = new Set<Number>([2,5,1,3,4,9,7,8,10,6]);
console.log(numeros)


while(true){
    const verificarNumero = readline.questionInt("Digite o numero para verificar ou -1 para finalizar: ")

if(numeros.has(verificarNumero)){
    console.log(`o numero ${verificarNumero} foi encontrado!`)
} else {
    console.log(`o numero ${verificarNumero} não foi encontrado!`)
} if(verificarNumero < 0){
    console.log("Finalizado.")
        break;
    }
}


