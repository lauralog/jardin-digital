//GENERALES
import { useRef, useContext, useEffect } from 'react';
import { AppContext } from '@/context/AppContext';

//VISUALES
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP);

//MÚSICA
import * as Tone from 'tone';
import bomboAudio from "@/assets/audio/bombo.wav";
import cajaAudio from "@/assets/audio/caja.wav";
import charlesAudio from "@/assets/audio/charles.wav";

const PATRONES_FIJOS_BOMBO = [
    //1  -  y  -  2  -  y  -  3  -  y  -  4  -  y  -  
    [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];
const PROBABILIDAD_MAXIMA_BOMBO = 0.3;

const PATRONES_FIJOS_CAJA = [
    //1  -  y  -  2  -  y  -  3  -  y  -  4  -  y  -  
    [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0]
];

// const PATRONES_FIJOS_CHARLES = [
//     //1  -  y  -  2  -  y  -  3  -  y  -  4  -  y  -  
//     [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
//     [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
//     [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0]
// ];

const generarPatronBombo = (spice, patronFijo) => {
    const nuevoPatron = [...patronFijo];
    const probabilidad = spice / 100 * PROBABILIDAD_MAXIMA_BOMBO

    for (let i = 0; i < PATRONES_FIJOS_BOMBO[0].length; i++) {
        if (patronFijo[i] !== 1 && Math.random() < probabilidad) {
            nuevoPatron[i] = 2;
        }
    }
    return nuevoPatron;
};

const CactusBateria = () => {


    //****************************************************************************************************
    //********************************************   MÚSICA   ********************************************
    //****************************************************************************************************


    const {
        //bpm, //dejo aquí bpm aunque de momento no se use porque afectará al viento
        // ruedaArmonica, //dejo aquí rueda armonica aunque de momento no se use porque afectará al largo del tallo
        propsInstrumentos,
        setPropsInstrumentos
    } = useContext(AppContext);

    const configBateriaRef = useRef(propsInstrumentos.bateria);
    useEffect(() => {
        configBateriaRef.current = propsInstrumentos.bateria;
    }, [propsInstrumentos.bateria]);

    const bomboRef = useRef(null);
    const bomboRandomRef = useRef(null);
    const cajaRef = useRef(null);
    const charlesRef = useRef(null);

    const loopRef = useRef(null);
    const pasoRef = useRef(0);

    const patronBomboRef = useRef(
        [...PATRONES_FIJOS_BOMBO[0]]
    );


    const cambiarPatronBombo = () => {
        setPropsInstrumentos(props => ({
            ...props,
            bateria: {
                ...props.bateria,
                bombo: {
                    ...props.bateria.bombo,
                    patron: props.bateria.bombo.patron === "4" ? "2" : "4"
                }
            }
        }));

    };

    const cambiarPatronCaja = () => {
        const siguientePatron = [
            "normal",
            "contras",
            "halftime"
        ];
        setPropsInstrumentos(prev => ({
            ...prev,
            bateria: {
                ...prev.bateria,
                caja: {
                    ...prev.bateria.caja,
                    numNotas: siguientePatron[
                        // cambia al siguiente patrón en el array, uso un módulo para que pueda dar la vuelta
                        (siguientePatron.indexOf(prev.bateria.caja.numNotas) + 1) % siguientePatron.length
                    ]
                }
            }
        }));
    };

    // este useEffect es el que se encarga de montar y desmontar la batera
    useEffect(() => {
        const lowpassBombo = new Tone.Filter({
            frequency: 600,
            type: "lowpass",
            rolloff: -24,
            Q: 1
        }).toDestination();
        const bombo = new Tone.Player(bomboAudio).connect(lowpassBombo)
        const bomboRandom = new Tone.Player(bomboAudio).connect(lowpassBombo)

        const caja = new Tone.Player(cajaAudio).toDestination();
        const charles = new Tone.Player(charlesAudio).toDestination();

        bombo.retrigger = true;
        bomboRandom.retrigger = true;
        caja.retrigger = true;
        charles.retrigger = true;

        bombo.volume.value = -10;
        bombo.fadeOut = 0.02;
        bomboRandom.volume.value = -30;
        bomboRandom.fadeOut = 0.02;
        caja.volume.value = -10;
        charles.volume.value = -10;

        bomboRef.current = bombo;
        bomboRandomRef.current = bomboRandom;
        cajaRef.current = caja;
        charlesRef.current = charles;

        patronBomboRef.current = generarPatronBombo(
            configBateriaRef.current.bombo.spice,
            PATRONES_FIJOS_BOMBO[
            configBateriaRef.current.bombo.patron === "4" ? 0 : 1
            ]
        );


        pasoRef.current = 0;


        const loop = new Tone.Loop((time) => {
            const paso = pasoRef.current;

            //vvv LOGICA BOMBO vvv
            //generación de un nuevo patrón aleatorio al principio de cada compás
            if (paso === 0) {

                const indicePatron =
                    configBateriaRef.current.bombo.patron === "4" ? 0 : 1;

                patronBomboRef.current = generarPatronBombo(
                    configBateriaRef.current.bombo.spice,
                    PATRONES_FIJOS_BOMBO[indicePatron]
                );
            }
            if (patronBomboRef.current[paso] === 1) {
                if (paso === 0) {
                    bomboRef.current.volume.value = -6;
                }
                bomboRef.current.volume.value = -12;
                bomboRef.current?.start(time, 0, 0.12);

            } else if (patronBomboRef.current[paso] === 2) {
                bomboRandomRef.current.volume.value = -18;
                bomboRandomRef.current?.start(time, 0, 0.12);
            }


            //vvv LOGICA CAJA vvv
            let patronCaja;

            switch (configBateriaRef.current.caja.numNotas) {
                case "normal":
                    // Segundo y cuarto pulso
                    patronCaja = PATRONES_FIJOS_CAJA[0];
                    break;

                case "halftime":
                    // Solo tercer pulso
                    patronCaja = PATRONES_FIJOS_CAJA[1];
                    break;


                case "contras":
                    // Contratiempos de todos los pulsos
                    patronCaja = PATRONES_FIJOS_CAJA[2];
                    break;

                default:
                    patronCaja = PATRONES_FIJOS_CAJA[0];
            }

            if (patronCaja[paso] === 1) {
                cajaRef.current.volume.value = -12;
                cajaRef.current?.start(time, 0, 0.12);
            }

            pasoRef.current = (paso + 1) % PATRONES_FIJOS_BOMBO[0].length;
        }, '16n');

        loopRef.current = loop;
        loop.start(0);

        return () => {

            loop.dispose();
            lowpassBombo.dispose();
            bombo.dispose();
            bomboRandom.dispose();
            caja.dispose();
            charles.dispose();

            loopRef.current = null;
            bomboRef.current = null;
            bomboRandomRef.current = null;
            cajaRef.current = null;
            charlesRef.current = null;
            pasoRef.current = 0;

        };
    }, []);

    const start = async () => {
        await Tone.start();
        await Tone.loaded();
    };

    //****************************************************************************************************
    //*********************************************   GSAP   *********************************************
    //****************************************************************************************************


    const container = useRef(null);
    // Los selectores de GSAP solo buscan dentro de este botón
    useGSAP(() => { }, { scope: container });

    const handleClick = async () => {
        gsap.to(container.current.querySelector('.flor'), {
            rotation: '+=360',
            duration: 1
        });

        await start();
    };

    return (
        <div className='flex gap-4'>
            <button ref={container} type="button" onClick={handleClick} className="cursor-pointer">
                <span className="flor inline-block text-[80px]">🌵</span>
            </button>

            <button onClick={start}>
                Play Bateria
            </button>

            <button onClick={stop}>
                Stop Bateria
            </button>

            <button onClick={cambiarPatronBombo}>
                Cambiar patrón bombo
            </button>

            <button onClick={cambiarPatronCaja}>
                Cambiar patrón caja
            </button>
        </div>
    );
};




export default CactusBateria;

