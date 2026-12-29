const acordes = (tonica = 1, numNotas = 3, grado = 1, octava = 4) => {

    function elegirOpcion(opciones) {
        //genera número random
        const random = Math.random();
        //lo busca en un array de probabilidades
        return opciones.find(opcion => random < opcion.probabilidad);
    }

    function generar(resultado, estructura) {
        if (Array.isArray(estructura)) {
            const opcion = elegirOpcion(estructura);

            if (!opcion) return;

            generar(resultado, opcion.acciones);
            return;
        }

        if (estructura === undefined) return;

        if (estructura.notas) {
            resultado.push(...estructura.notas);
        }

        if (estructura.probabilidades) {
            generar(resultado, estructura.probabilidades);
        }

        if (estructura.secuencia) {
            estructura.secuencia.forEach(paso => {
                generar(resultado, paso);
            });
        }
    }

    const configuracion = {
        3: [
            {
                probabilidad: 0.125,
                acciones: {
                    notas: [2, 5]
                }
            },
            {
                probabilidad: 0.875,
                acciones: {
                    secuencia: [
                        { notas: [3] },
                        {
                            probabilidades: [
                                { probabilidad: 0.1, acciones: { notas: [4] } },
                                { probabilidad: 0.45, acciones: { notas: [5] } },
                                { probabilidad: 0.55, acciones: { notas: [6] } },
                                { probabilidad: 0.9, acciones: { notas: [7] } },
                                { probabilidad: 1, acciones: { notas: [9] } }
                            ]
                        }
                    ]
                }
            },
            {
                probabilidad: 1,
                acciones: {
                    notas: [4, 5]
                }
            }
        ],

        4: [
            {
                probabilidad: 0.125,
                acciones: {
                    secuencia: [
                        { notas: [2] },
                        {
                            probabilidades: [
                                {
                                    probabilidad: 0.3, acciones: {
                                        secuencia: [
                                            { notas: [3] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 0.25, acciones: { notas: [5] } },
                                                    { probabilidad: 0.4, acciones: { notas: [6] } },
                                                    { probabilidad: 0.8, acciones: { notas: [7] } },
                                                    { probabilidad: 1, acciones: { notas: [8] } }
                                                ]
                                            }
                                        ]

                                    }
                                },
                                {
                                    probabilidad: 0.5, acciones: {
                                        secuencia: [
                                            { notas: [4] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 0.2, acciones: { notas: [5] } },
                                                    { probabilidad: 0.6, acciones: { notas: [7] } },
                                                    { probabilidad: 1, acciones: { notas: [8] } }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.9, acciones: {
                                        secuencia: [
                                            { notas: [5] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 0.2, acciones: { notas: [6] } },
                                                    { probabilidad: 0.6, acciones: { notas: [7] } },
                                                    { probabilidad: 1, acciones: { notas: [8] } }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 1, acciones: {
                                        secuencia: [
                                            { notas: [6] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 1, acciones: { notas: [7] } },
                                                    { probabilidad: 1, acciones: { notas: [8] } }
                                                ]
                                            }
                                        ]
                                    }
                                }
                            ]
                        }
                    ]
                }
            },
            {
                probabilidad: 0.875,
                acciones: {
                    secuencia: [
                        { notas: [3] },
                        {
                            probabilidades: [
                                {
                                    probabilidad: 0.1, acciones: {
                                        secuencia: [
                                            { notas: [4] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 0.15, acciones: { notas: [5] } },
                                                    { probabilidad: 0.3, acciones: { notas: [6] } },
                                                    { probabilidad: 0.65, acciones: { notas: [7] } },
                                                    { probabilidad: 0.85, acciones: { notas: [8] } },
                                                    { probabilidad: 0.95, acciones: { notas: [9] } },
                                                    { probabilidad: 1, acciones: { notas: [11] } }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.5, acciones: {
                                        secuencia: [
                                            { notas: [5] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 0.15, acciones: { notas: [6] } },
                                                    { probabilidad: 0.65, acciones: { notas: [7] } },
                                                    { probabilidad: 0.7, acciones: { notas: [8] } },
                                                    { probabilidad: 0.85, acciones: { notas: [9] } },
                                                    { probabilidad: 0.9325, acciones: { notas: [11] } },
                                                    { probabilidad: 1, acciones: { notas: [13] } },
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.6, acciones: {
                                        secuencia: [
                                            { notas: [6] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 0.5, acciones: { notas: [7] } },
                                                    { probabilidad: 0.7, acciones: { notas: [8] } },
                                                    { probabilidad: 0.85, acciones: { notas: [9] } },
                                                    { probabilidad: 0.9325, acciones: { notas: [11] } },
                                                    { probabilidad: 1, acciones: { notas: [13] } }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { secuencia: [
                                            { notas: [7] },
                                            {
                                                probabilidades: [
                                                    { probabilidad: 0.25, acciones: { notas: [8] } },
                                                    { probabilidad: 0.75, acciones: { notas: [9] } },
                                                    { probabilidad: 0.825, acciones: { notas: [11] } },
                                                    { probabilidad: 1, acciones: { notas: [13] } }
                                                ]
                                            }
                                        ] } }
                            ]
                        }
                    ]
                }
            },
            {
                probabilidad: 1,
                acciones: {
                    secuencia: [
                        { notas: [4] },
                        {
                            probabilidades: [
                                { probabilidad: 0.6, acciones: { notas: [5] } },
                                { probabilidad: 1, acciones: { notas: [7] } }
                            ]
                        }
                    ]
                }
            },

        ]
    };

    function generarNotas(numNotas) {
        const arrayGenerado = [tonica];

        if (configuracion[numNotas]) {
            generar(arrayGenerado, configuracion[numNotas]);
        }

        if (numNotas === 4 || numNotas === 5) {
            console.log(numNotas, arrayGenerado);
        }
        console.log(arrayGenerado);
        return arrayGenerado;
    }

    generarNotas(numNotas);

}



export default acordes;