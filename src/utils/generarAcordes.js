
import configuracion from "./configAcordes";

const generarAcordes = (escala = ["C", "D", "E", "F", "G", "A", "B"], numNotas = 5, grados = [1, 4, 5, 6], octava = 4) => {

    function elegirOpcion(opciones) {
        const random = Math.random();
        return opciones.find(opcion => random < opcion.probabilidad);
    }

    function generar(resultado, estructura) {
        if (estructura === undefined) return;

        // Si es un array de probabilidades, elige una opción
        if (Array.isArray(estructura)) {
            const opcion = elegirOpcion(estructura);
            if (!opcion) return;
            generar(resultado, opcion.acciones);
            return;
        }

        // Añade las notas directamente
        if (estructura.notas) {
            resultado.push(...estructura.notas);
        }

        // Continúa generando a partir de las probabilidades
        if (estructura.probabilidades) {
            generar(resultado, estructura.probabilidades);
        }
    }

    function generarNumsDeUnAcorde(grado) {
        let arrayGenerado = [1];

        if (configuracion[numNotas]) {
            generar(arrayGenerado, configuracion[numNotas]);
        }

        let arrayConGrado = arrayGenerado.map((x) => x + (grado - 1));
        // console.log(arrayConGrado);
        return arrayConGrado;
    }
    
    function generarArrayAcordesConNums(){
        let arrayDeAcordesConNums = [];
        grados.forEach((grado) => {
            let notasEnNum = generarNumsDeUnAcorde(grado);
            arrayDeAcordesConNums.push(notasEnNum);
            
        })

        return arrayDeAcordesConNums;
    }

    function convertirNumsANotas(){
        let arrayConNums = generarArrayAcordesConNums();
        let arrayFinal = []
        arrayConNums.forEach((arrayDeUnAcordeEnNums) => {
            let arrayDeUnAcordeEnNotas = [];
            arrayDeUnAcordeEnNums.forEach((numNota) => {
                let nota;
                numNota = numNota - 1;
                if (numNota < 7){
                    nota = `${escala[numNota]}${octava}`
                    
                } else if (numNota < 14){
                    nota = `${escala[numNota-7]}${octava+1}`
                } else {
                    nota = `${escala[numNota-14]}${octava+2}`
                }
                arrayDeUnAcordeEnNotas.push(nota)
            })
            arrayFinal.push(arrayDeUnAcordeEnNotas)
        })
        return arrayFinal;
    }

    return convertirNumsANotas();
};

export default generarAcordes;
