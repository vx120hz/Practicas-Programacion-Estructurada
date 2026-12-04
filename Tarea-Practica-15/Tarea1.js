import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const contrasenaCorrecta = "admin123";
const maxIntentos = 3;
let intentos = 0;
let accesoConcedido = false;

const solicitarContrasena = () => {

    while (intentos < maxIntentos && !accesoConcedido) {
        rl.question(`Intento ${intentos + 1} de ${maxIntentos} - Ingrese la contraseña: `, (entrada) => {
            intentos++;

            if (entrada === contrasenaCorrecta) {
                accesoConcedido = true;
                console.log("Acceso concedido");
                rl.close();
                return;
            }

            console.log("Contraseña incorrecta.");

           
            if (intentos >= maxIntentos) {
                console.log("Cuenta bloqueada");
                rl.close();
                return;
            }


            solicitarContrasena();
        });

        
        return;
    }
};

solicitarContrasena();