//GENERALES
import { useRef, useContext, useEffect, useState } from 'react';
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

const CactusBateria = () => {


    //****************************************************************************************************
    //********************************************   MÚSICA   ********************************************
    //****************************************************************************************************

    //dejo aquí rueda armonica aunque de momento no se use musicalmente porque afectará al largo del tallo
    const { bpm, ruedaArmonica, propsInstrumentos, setPropsInstrumentos } = useContext(AppContext);
    const [patronBombo, setPatronBombo] = useState([1, 0, 0, 0, 1, 0, 0, 0]);

    const bomboRef = useRef(null);
    const cajaRef = useRef(null);
    const charlesRef = useRef(null);
    const loopRef = useRef(null);

    // este useEffect es el que se encarga de montar y desmontar el sintetizador
    useEffect(() => {

        const bombo = new Tone.Player(bomboAudio).toDestination();
        const caja = new Tone.Player(cajaAudio).toDestination();
        const charles = new Tone.Player(charlesAudio).toDestination();
        // play as soon as the buffer is loaded

        bombo.volume.value = -10;
        caja.volume.value = -10;
        charles.volume.value = -10;

        bomboRef.current = bombo;
        cajaRef.current = caja;
        charlesRef.current = charles;
        
        let cancelled = false;

        Tone.loaded().then(() => {
            if (!cancelled) {
                console.log("Samples cargados correctamente");
            }
        });

        return () => {
            cancelled = true;

            bombo.dispose();
            caja.dispose();
            charles.dispose();

            bomboRef.current = null;
            cajaRef.current = null;
            charlesRef.current = null;
        };
    }, []);


    // este otro useEffect lo actualiza si cambia el BPM 
    useEffect(() => {

        Tone.Transport.bpm.value = bpm;
        let currentStep = 0;
        const loop = new Tone.Loop((time) => {

            if (patronBombo[currentStep]) {
                bomboRef.current?.start(time);
            }

            currentStep = (currentStep + 1) % patronBombo.length;

        }, "8n");

        loopRef.current = loop;

        loop.start(0);

        return () => {
            loop.dispose();
            loopRef.current = null;
        };

    }, [bpm, patronBombo]);

    const start = async () => {
        await Tone.start();

        loopRef.current?.start(0);
    };

    const stop = () => {
        loopRef.current?.stop();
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
                Play Pad
            </button>

            <button onClick={stop}>
                Stop Pad
            </button>
        </div>
    );
};




export default CactusBateria;

