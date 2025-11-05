import readline from 'readline-sync'

const numeros: Set<number> = new Set<number>([]);


while(numeros.size < 10){
    const continueNumero = Number(readline.questionInt(`Digite um numero ${numeros.size + 1}/10: `));
    numeros.add(continueNumero)

}

console.log("\nDados listados: ")
console.log([...numeros].sort((a, b) => a - b).join("\n"))