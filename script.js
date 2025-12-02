// ejercicio 3
const ex3=()=> {
    function dividir (a,b) {
        if (b===0) {
            throw new Error ("No se puede dividir entre cero");
        }
        return a/b;
    }
    try {
        dividir(8,0);
    } catch (e) {
        console.log(e.message);
    }
}
// ejercicio 4  
const ex4 = () => {
    try {
        const texto = "{nombre: ´David´}";
        let obj = JSON.parse(texto);        
        console.log("Nombre: ", obj.name.toUpperCase());
        console.log("Procesamiento exitoso: ", obj);
    } catch (e) {
        console.log(e.name + ": JSON inválido");
        console.log("Mensaje:", e.message);
    }
}
// ejercicio 5
const ex5=()=> {
    try {
        console.log("Esto es un error generado");
    } catch (e) {
        console.log("falló");
    } finally {
        console.log("Siempre se ejecuta");
    }
}
// ejercicio 6
const ex6=()=> {
    function ValidarEdad (edad){
        if (edad<0) {
            throw new Error("Edad invalida");
        }
        console.log("Edad invalida:",edad);
    }
    try {
        ValidarEdad(-5);
    } catch (e) {
        console.log("Error",e.message);
    }
}
// ejercicio 7
const ex7=()=> {
    try {
        let x = null;
        x.nombre;
    } catch(e) {
        if ( e instanceof TypeError) {
            console.log("Ocurrió un TypeError");
            console.log("Mensaje:",e.message);
        } else {
            console.log("Ocurrió otro tipo de error");
            console.log("Nombre:",e.name);
        }
    }
}
// ejercicio 8
const ex8=()=> {
    function nivel2() {
        try {
            console.log(x);
        } catch (e) {
            console.log("Nivel 2 atrapó el error:",e.message);
            throw e;
        }
    }
    function nivel1() {
        try {
            nivel2();
        } catch (e) {
            console.log("Nivel 1 recibió el error:",e.message);
            throw e;
        }
    }
    try {
        nivel1();
    } catch (e) {
        console.log("ERROR FINAL capturado en el nivel superior:",e.message);
    }
}
// ejercicio 9
const ex9=()=> {
    function cargarMensaje(callback) {
        setTimeout(() => {
            callback("Mensaje cargado");
        }, 1000); 
    }
    cargarMensaje((mensaje) => {
        console.log(mensaje); 
    });
}
// ejercicio 10
const ex10=()=> {
    function cargarUsuario(callback) {
        const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
        setTimeout(() => {
            const usuario = {
                id: 1,
                nombre: "Juancito"
            };
            callback(usuario);
        }, tiempo);
    }
    cargarUsuario((user) => {
        console.log(`Usuario cargado: ${user.nombre} (ID: ${user.id})`);
    });
}
// ejercicio 11  
const ex11 = () => {
    function dividirAsync(a, b, callback) {
        setTimeout(() => {
            if (b === 0) {
                callback(new Error("No se puede dividir entre cero"), null);
            } else {
                callback(null, a / b);
            }
        }, 1500);
    }
    dividirAsync(10, 2, (err, resultado) => {
        if (err) {
            console.log("Error:", err.message);
        } else {
            console.log("Resultado:", resultado);
        }
    });
}
// ejercicio 12 
const ex12 = () => {
    function procesarLista(numeros, callbackFinal) {
        let procesados = 0;
        numeros.forEach((num) => {
            const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;
            setTimeout(() => {
                console.log(`Procesando ${num}...`);
                procesados++;
                if (procesados === numeros.length) {
                    callbackFinal("Proceso completado");
                }
            }, tiempo);
        });
    }
    procesarLista([1, 2, 3, 4], (mensaje) => {
        console.log(mensaje);
    });
}
// ejercicio 13
const ex13 = () => {
    function cargarMensaje() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve("Mensaje cargado");
            }, 1000);
        });
    }
    cargarMensaje().then(msg => console.log(msg));
}
// ejercicio 14
const ex14 = () => {
    function cargarUsuario() {
        return new Promise(resolve => {
            const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
            setTimeout(() => {
                const usuario = {
                    id: 1,
                    nombre: "Juancito"
                };
                resolve(usuario);
            }, tiempo);
        });
    }
    cargarUsuario().then(usuario => {
        console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
    });
}
// ejercicio 15 
const ex15=()=> {
    function dividirAsync(a, b) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (b === 0) {
                    reject(new Error("No se puede dividir entre cero"));
                } else {
                    resolve(a / b);
                }
            }, 1500); 
        });
    }
    dividirAsync(10, 2)
    .then(resultado => {
        console.log("Resultado:", resultado);
    })
    .catch(err => {
        console.log("Error:", err.message);
    });
}
// ejercicio 16
const ex16 = () => {
    function procesarLista(numeros) {
        const promesas = numeros.map(num => {
            return new Promise(resolve => {
                const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;

                setTimeout(() => {
                    console.log(`Procesando ${num}...`);
                    resolve();
                }, tiempo);
            });
        });
        return Promise.all(promesas).then(() => "Proceso completado");
    }
    procesarLista([3, 6, 9, 2]).then(mensaje => {
        console.log(mensaje);
    });
}
// ejercicio 17
const ex17 = () => {
    function cargarMensaje() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve("Mensaje cargado");
            }, 1000);
        });
    }
    async function ejecutar() {
        const mensaje = await cargarMensaje();
        console.log(mensaje);
    }
    ejecutar(); 
}
// ejercicio 18
const ex18 = () => {
    function cargarUsuario() {
        return new Promise(resolve => {
            const tiempo = Math.floor(Math.random() * (1500 - 800 + 1)) + 800;
            setTimeout(() => {
                resolve({ id: 1, nombre: "Juancito" });
            }, tiempo);
        });
    }
    async function ejecutar() {
        const usuario = await cargarUsuario();
        console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
    }
    ejecutar(); 
}
// ejercicio 19
const ex19 = () => {
    function dividirAsync(a, b) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (b === 0) {
                    reject(new Error("No se puede dividir entre cero"));
                } else {
                    resolve(a / b);
                }
            }, 1500);
        });
    }
    async function ejecutar() {
        try {
            const resultado = await dividirAsync(10, 2);
            console.log("Resultado:", resultado);
        } catch (e) {
            console.log("Error:", e.message);
        }
        try {
            const resultado2 = await dividirAsync(10, 0);
            console.log("Resultado:", resultado2);
        } catch (e) {
            console.log("Error:", e.message);
        }
    }
    ejecutar();
}
// ejercicio 20
const ex20 = () => {
    function procesarLista(numeros) {
        const promesas = numeros.map(num => {
            return new Promise(resolve => {
                const tiempo = Math.floor(Math.random() * (1500 - 500 + 1)) + 500;

                setTimeout(() => {
                    console.log(`Procesando ${num}...`);
                    resolve();
                }, tiempo);
            });
        });
        return Promise.all(promesas).then(() => "Proceso completado");
    }
    async function ejecutar() {
        const mensaje = await procesarLista([2, 5, 8, 10]);
        console.log(mensaje);
    }
    ejecutar(); 
}

