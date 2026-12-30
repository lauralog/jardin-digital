const generarEscala = (tonica = 0, modo = 0,) => {

    const DOCE_NOTAS = [
        `C`,
        `C#`,
        `D`,
        `D#`,
        `E`,
        `F`,
        `F#`,
        `G`,
        `G#`,
        `A`,
        `A#`,
        `B`
    ]

    const INTERVALOS = [2, 2, 1, 2, 2, 2, 1]


    let escala = []


    for (let i = 0; i < INTERVALOS.length; i++) {
        let siguienteNota = tonica;
        for (let j = 0; j < i; j++) {
            let nuevaJota = j + modo;
            if (nuevaJota < INTERVALOS.length) {
                siguienteNota = siguienteNota + INTERVALOS[nuevaJota]
            } else {
                nuevaJota = nuevaJota - INTERVALOS.length;
                siguienteNota = siguienteNota + INTERVALOS[nuevaJota]
            }
        }
        if (siguienteNota < DOCE_NOTAS.length) {
            escala.push(DOCE_NOTAS[siguienteNota])
        } else {
            siguienteNota = siguienteNota - DOCE_NOTAS.length
            escala.push(DOCE_NOTAS[siguienteNota]+ "^")
        }
    }

    return(escala)
}

export default generarEscala;