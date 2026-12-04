import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese un número entero positivo: ", (entrada) => {
    const numeroInicial = Number(entrada);

    if (!Number.isInteger(numeroInicial) || numeroInicial <= 0) {
        console.log("Debe ingresar un número entero positivo mayor que cero.");
        rl.close();
        return;
    }

    let numeroActual = numeroInicial;
    let sumaDigitos = 0;

    // El bucle while se ejecuta mientras queden dígitos por procesar (numeroActual > 0)
    while (numeroActual > 0) {
        const ultimoDigito = numeroActual % 10; // Obtiene el dígito de las unidades
        sumaDigitos += ultimoDigito;            // Acumula el dígito en la suma total
        numeroActual = Math.floor(numeroActual / 10); // Elimina el último dígito
    }

    console.log(`La suma de los dígitos de ${numeroInicial} es: ${sumaDigitos}`);
    rl.close();
});
