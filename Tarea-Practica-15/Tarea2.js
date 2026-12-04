import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let saldo = 500.00;
let opcion = 0;

const mostrarMenu = () => {

    do {
        console.log("\n=== CAJERO AUTOMÁTICO ===");
        console.log("1. Consultar saldo");
        console.log("2. Retirar dinero");
        console.log("3. Salir");

        rl.question("Seleccione una opción (1-3): ", (respuesta) => {
            opcion = Number(respuesta);

            switch (opcion) {
                case 1:
                    console.log(`Saldo actual: $${saldo.toFixed(2)}`);
                    break;

                case 2:
                    rl.question("Ingrese el monto a retirar: $", (montoTexto) => {
                        const monto = Number(montoTexto);

                        if (Number.isNaN(monto) || monto <= 0) {
                            console.log("Ingrese un monto válido mayor que cero.");
                        } else if (monto > saldo) {
                            console.log("Fondos insuficientes. No puede retirar más de su saldo disponible.");
                        } else {
                            saldo -= monto;
                            console.log(`Retiro exitoso. Nuevo saldo: $${saldo.toFixed(2)}`);
                        }

                        if (opcion !== 3) {
                            mostrarMenu();
                        } else {
                            rl.close();
                        }
                    });
                    return;

                case 3:
                    console.log("Gracias por usar el cajero automático. ¡Hasta pronto!");  
                    rl.close();
                    return;

                default:
                    console.log("Opción no válida. Elija 1, 2 o 3.");
                    break;
            }

            if (opcion !== 3) {
                mostrarMenu();
            }
        });
      return;
    } while (opcion !== 3);
};

mostrarMenu();