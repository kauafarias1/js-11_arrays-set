import readline from 'readline-sync'

const cores: Array<string> = new Array<string>();


while(cores.length < 5){
    const cor = readline.question("Digite a cor para adicionar: ")
    cores.push(cor)
}

console.log(`cores ordenadas: \n${cores.sort().join("\n")}`)
