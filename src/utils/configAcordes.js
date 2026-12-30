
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
                notas: [3],
                probabilidades: [
                    { probabilidad: 0.1, acciones: { notas: [4] } },
                    { probabilidad: 0.45, acciones: { notas: [5] } },
                    { probabilidad: 0.55, acciones: { notas: [6] } },
                    { probabilidad: 0.9, acciones: { notas: [7] } },
                    { probabilidad: 1, acciones: { notas: [9] } }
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
                notas: [2],
                probabilidades: [
                    {
                        probabilidad: 0.3,
                        acciones: {
                            notas: [3],
                            probabilidades: [
                                { probabilidad: 0.25, acciones: { notas: [5] } },
                                { probabilidad: 0.4, acciones: { notas: [6] } },
                                { probabilidad: 0.8, acciones: { notas: [7] } },
                                { probabilidad: 1, acciones: { notas: [8] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.5,
                        acciones: {
                            notas: [4],
                            probabilidades: [
                                { probabilidad: 0.2, acciones: { notas: [5] } },
                                { probabilidad: 0.6, acciones: { notas: [7] } },
                                { probabilidad: 1, acciones: { notas: [8] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.9,
                        acciones: {
                            notas: [5],
                            probabilidades: [
                                { probabilidad: 0.2, acciones: { notas: [6] } },
                                { probabilidad: 0.6, acciones: { notas: [7] } },
                                { probabilidad: 1, acciones: { notas: [8] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 1,
                        acciones: {
                            notas: [6],
                            probabilidades: [
                                { probabilidad: 1, acciones: { notas: [7] } },
                                { probabilidad: 1, acciones: { notas: [8] } }
                            ]
                        }
                    }
                ]
            }
        },
        {
            probabilidad: 0.875,
            acciones: {
                notas: [3],
                probabilidades: [
                    {
                        probabilidad: 0.1,
                        acciones: {
                            notas: [4],
                            probabilidades: [
                                { probabilidad: 0.15, acciones: { notas: [5] } },
                                { probabilidad: 0.3, acciones: { notas: [6] } },
                                { probabilidad: 0.65, acciones: { notas: [7] } },
                                { probabilidad: 0.85, acciones: { notas: [8] } },
                                { probabilidad: 0.95, acciones: { notas: [9] } },
                                { probabilidad: 1, acciones: { notas: [11] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.5,
                        acciones: {
                            notas: [5],
                            probabilidades: [
                                { probabilidad: 0.15, acciones: { notas: [6] } },
                                { probabilidad: 0.65, acciones: { notas: [7] } },
                                { probabilidad: 0.7, acciones: { notas: [8] } },
                                { probabilidad: 0.85, acciones: { notas: [9] } },
                                { probabilidad: 0.9325, acciones: { notas: [11] } },
                                { probabilidad: 1, acciones: { notas: [13] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.6,
                        acciones: {
                            notas: [6],
                            probabilidades: [
                                { probabilidad: 0.5, acciones: { notas: [7] } },
                                { probabilidad: 0.7, acciones: { notas: [8] } },
                                { probabilidad: 0.85, acciones: { notas: [9] } },
                                { probabilidad: 0.9325, acciones: { notas: [11] } },
                                { probabilidad: 1, acciones: { notas: [13] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 1,
                        acciones: {
                            notas: [7],
                            probabilidades: [
                                { probabilidad: 0.25, acciones: { notas: [8] } },
                                { probabilidad: 0.75, acciones: { notas: [9] } },
                                { probabilidad: 0.825, acciones: { notas: [11] } },
                                { probabilidad: 1, acciones: { notas: [13] } }
                            ]
                        }
                    }
                ]
            }
        },
        {
            probabilidad: 1,
            acciones: {
                notas: [4],
                probabilidades: [
                    {
                        probabilidad: 0.6,
                        acciones: {
                            notas: [5],
                            probabilidades: [
                                { probabilidad: 0.15, acciones: { notas: [6] } },
                                { probabilidad: 0.65, acciones: { notas: [7] } },
                                { probabilidad: 0.72, acciones: { notas: [8] } },
                                { probabilidad: 0.79, acciones: { notas: [9] } },
                                { probabilidad: 0.94, acciones: { notas: [10] } },
                                { probabilidad: 0.97, acciones: { notas: [11] } },
                                { probabilidad: 1, acciones: { notas: [13] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 1,
                        acciones: {
                            notas: [7, 10]
                        }
                    }
                ]
            }
        }
    ],

    5: [
        {
            probabilidad: 0.125,
            acciones: {
                notas: [2],
                probabilidades: [
                    {
                        probabilidad: 0.2,
                        acciones: {
                            notas: [3],
                            probabilidades: [
                                {
                                    probabilidad: 0.35,
                                    acciones: {
                                        notas: [5],
                                        probabilidades: [
                                            { probabilidad: 0.65, acciones: { notas: [7] } },
                                            { probabilidad: 0.825, acciones: { notas: [8] } },
                                            { probabilidad: 0.925, acciones: { notas: [9] } },
                                            { probabilidad: 0.975, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.7,
                                    acciones: {
                                        notas: [7],
                                        probabilidades: [
                                            { probabilidad: 0.4, acciones: { notas: [8] } },
                                            { probabilidad: 0.7, acciones: { notas: [9] } },
                                            { probabilidad: 0.85, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.95, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.25, acciones: { notas: [9] } },
                                            { probabilidad: 0.625, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 1, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.65, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.5, acciones: {
                            notas: [4],
                            probabilidades: [
                                {
                                    probabilidad: 0.35, acciones: {
                                        notas: [5],
                                        probabilidades: [
                                            { probabilidad: 0.5, acciones: { notas: [7] } },
                                            { probabilidad: 0.675, acciones: { notas: [8] } },
                                            { probabilidad: 0.775, acciones: { notas: [9] } },
                                            { probabilidad: 0.925, acciones: { notas: [10] } },
                                            { probabilidad: 0.975, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.7, acciones: {
                                        notas: [7],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [8] } },
                                            { probabilidad: 0.5, acciones: { notas: [9] } },
                                            { probabilidad: 0.8, acciones: { notas: [10] } },
                                            { probabilidad: 0.925, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.95, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.28, acciones: { notas: [9] } },
                                            { probabilidad: 0.76, acciones: { notas: [10] } },
                                            { probabilidad: 0.92, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 1, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.6, acciones: { notas: [10] } },
                                            { probabilidad: 0.85, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.8, acciones: {
                            notas: [5],
                            probabilidades: [
                                {
                                    probabilidad: 0.14, acciones: {
                                        notas: [6],
                                        probabilidades: [
                                            { probabilidad: 0.35, acciones: { notas: [8] } },
                                            { probabilidad: 0.5, acciones: { notas: [9] } },
                                            { probabilidad: 0.85, acciones: { notas: [10] } },
                                            { probabilidad: 0.925, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.43, acciones: {
                                        notas: [7],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [8] } },
                                            { probabilidad: 0.5, acciones: { notas: [9] } },
                                            { probabilidad: 0.75, acciones: { notas: [10] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.67, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.2, acciones: { notas: [9] } },
                                            { probabilidad: 0.5, acciones: { notas: [10] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.76, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.6, acciones: { notas: [10] } },
                                            { probabilidad: 0.8, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.95, acciones: {
                                        notas: [10],
                                        probabilidades: [
                                            { probabilidad: 0.5, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { notas: [11, 13] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 1, acciones: {
                            notas: [7],
                            probabilidades: [
                                {
                                    probabilidad: 0.5, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.1, acciones: { notas: [9] } },
                                            { probabilidad: 0.4, acciones: { notas: [10] } },
                                            { probabilidad: 0.6, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.675, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.5, acciones: { notas: [10] } },
                                            { probabilidad: 0.75, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.925, acciones: {
                                        notas: [10],
                                        probabilidades: [
                                            { probabilidad: 0.25, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { notas: [11, 13] } }
                            ]
                        }
                    }
                ]
            }
        },
        {
            probabilidad: 0.875,
            acciones: {
                notas: [3],
                probabilidades: [
                    {
                        probabilidad: 0.25, acciones: {
                            notas: [4],
                            probabilidades: [
                                {
                                    probabilidad: 0.1, acciones: {
                                        notas: [5],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [7] } },
                                            { probabilidad: 0.5, acciones: { notas: [8] } },
                                            { probabilidad: 0.75, acciones: { notas: [9] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.3, acciones: {
                                        notas: [6],
                                        probabilidades: [
                                            { probabilidad: 0.25, acciones: { notas: [7] } },
                                            { probabilidad: 0.55, acciones: { notas: [8] } },
                                            { probabilidad: 0.75, acciones: { notas: [9] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.7, acciones: {
                                        notas: [7],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [8] } },
                                            { probabilidad: 0.7, acciones: { notas: [9] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 1, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [9] } },
                                            { probabilidad: 0.8, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.65, acciones: {
                            notas: [5],
                            probabilidades: [
                                {
                                    probabilidad: 0.2, acciones: {
                                        notas: [6],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [7] } },
                                            { probabilidad: 0.5, acciones: { notas: [8] } },
                                            { probabilidad: 0.75, acciones: { notas: [9] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.6, acciones: {
                                        notas: [7],
                                        probabilidades: [
                                            { probabilidad: 0.2, acciones: { notas: [8] } },
                                            { probabilidad: 0.6, acciones: { notas: [9] } },
                                            { probabilidad: 0.85, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.7, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.26, acciones: { notas: [9] } },
                                            { probabilidad: 0.63, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.9, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.65, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { notas: [11, 13] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 0.75, acciones: {
                            notas: [6],
                            probabilidades: [
                                {
                                    probabilidad: 0.2, acciones: {
                                        notas: [7],
                                        probabilidades: [
                                            { probabilidad: 0.1, acciones: { notas: [8] } },
                                            { probabilidad: 0.5, acciones: { notas: [9] } },
                                            { probabilidad: 0.8, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.6, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [9] } },
                                            { probabilidad: 0.7, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.9, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.6, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { notas: [11, 13] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 1, acciones: {
                            notas: [7],
                            probabilidades: [
                                {
                                    probabilidad: 0.15, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.15, acciones: { notas: [9] } },
                                            { probabilidad: 0.65, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.65, acciones: {
                                        notas: [5],
                                        probabilidades: [
                                            { probabilidad: 0.5, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { notas: [11, 13] } }
                            ]
                        }
                    }
                ]
            }
        },
        {
            probabilidad: 1,
            acciones: {
                notas: [4],
                probabilidades: [
                    {
                        probabilidad: 0.3, acciones: {
                            notas: [5],
                            probabilidades: [
                                {
                                    probabilidad: 0.05, acciones: {
                                        notas: [6],
                                        probabilidades: [
                                            { probabilidad: 0.1, acciones: { notas: [7] } },
                                            { probabilidad: 0.35, acciones: { notas: [8] } },
                                            { probabilidad: 0.525, acciones: { notas: [9] } },
                                            { probabilidad: 0.825, acciones: { notas: [10] } },
                                            { probabilidad: 0.95, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.3, acciones: {
                                        notas: [7],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [8] } },
                                            { probabilidad: 0.5, acciones: { notas: [9] } },
                                            { probabilidad: 0.75, acciones: { notas: [10] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.55, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [9] } },
                                            { probabilidad: 0.7, acciones: { notas: [10] } },
                                            { probabilidad: 0.9, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.7, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.3, acciones: { notas: [10] } },
                                            { probabilidad: 0.7, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.9, acciones: {
                                        notas: [10],
                                        probabilidades: [
                                            { probabilidad: 0.5, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { notas: [11, 13] } }
                            ]
                        }
                    },
                    {
                        probabilidad: 1, acciones: {
                            notas: [7],
                            probabilidades: [
                                {
                                    probabilidad: 0.125, acciones: {
                                        notas: [8],
                                        probabilidades: [
                                            { probabilidad: 0.1, acciones: { notas: [9] } },
                                            { probabilidad: 0.5, acciones: { notas: [10] } },
                                            { probabilidad: 0.8, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.625, acciones: {
                                        notas: [9],
                                        probabilidades: [
                                            { probabilidad: 0.25, acciones: { notas: [10] } },
                                            { probabilidad: 0.75, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                {
                                    probabilidad: 0.75, acciones: {
                                        notas: [10],
                                        probabilidades: [
                                            { probabilidad: 0.4, acciones: { notas: [11] } },
                                            { probabilidad: 1, acciones: { notas: [13] } }
                                        ]
                                    }
                                },
                                { probabilidad: 1, acciones: { notas: [11, 13] } }
                            ]
                        }
                    }
                ]
            }
        }
    ]

};

export default configuracion;
