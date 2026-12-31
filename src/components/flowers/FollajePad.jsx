//GENERALES
import { useRef, useContext, useEffect, useMemo } from 'react';
import { AppContext } from '@/context/AppContext';

//VISUALES
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP);

//MÚSICA
import * as Tone from 'tone';
import generarAcordes from '@/utils/generarAcordes';

const FollajePad = () => {

  //****************************************************************************************************
  //********************************************   MÚSICA   ********************************************
  //****************************************************************************************************

  const { bpm, escala, ruedaArmonica, propsInstrumentos, setPropsInstrumentos } = useContext(AppContext);
  const synthRef = useRef(null);
  const loopRef = useRef(null);

  //chords se vuelve a generar si cambia alguno de esos parámetros, se genera usando la función "acordes"
  const chords = useMemo(() => {
    return generarAcordes(
      escala,
      propsInstrumentos.pad.numNotas,
      ruedaArmonica,
      propsInstrumentos.pad.octava
    );
  }, [
    escala,
    propsInstrumentos.pad.numNotas,
    ruedaArmonica,
    propsInstrumentos.pad.octava
  ]);

  // este useEffect es el que se encarga de montar y desmontar el sintetizador
  useEffect(() => {
    const synthPad = new Tone.PolySynth(
      Tone.Synth,
      {
        oscillator: {
          type: "triangle",
        },
        envelope: {
          attack: 1.5,
          decay: 1.5,
          sustain: 0.8,
          release: 10,
        },
      }
    ).toDestination();
    synthPad.volume.value = -25;

    const chorus = new Tone.Chorus({
      frequency: .3,
      delayTime: 3.5,
      depth: 0.7,
      wet: 0.5,
      type: "sine",
      spread: 180
    }).start();

    synthPad.connect(chorus);
    chorus.toDestination();


    synthRef.current = synthPad;

    return () => {
      synthPad.dispose();
      chorus.dispose();
      synthRef.current = null;
    };
  }, []);


  // este otro useEffect lo actualiza si cambia el BPM o los acordes
  useEffect(() => {
    if (!synthRef.current || chords.length === 0) return;
    Tone.Transport.bpm.value = bpm;

    let chordIndex = 0;

    const loop = new Tone.Loop((time) => {
      const chord = chords[chordIndex];

      synthRef.current?.triggerAttackRelease(
        chord,
        "2n",
        time
      );

      chordIndex = (chordIndex + 1) % chords.length;

    }, "1m");

    loopRef.current = loop;

    loop.start(0);

    return () => {
      loop.dispose();
      loopRef.current = null;
    };

  }, [bpm, chords]);

  const start = async () => {
    await Tone.start();

    loopRef.current?.start(0);
  };

  const stop = () => {
    loopRef.current?.stop();
  };

  const cambiarNumNotas = () => {
    if (propsInstrumentos.pad.numNotas == 3) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        pad: {
          ...propsInstrumentos.pad,
          numNotas: 4
        }
      })
    } else if (propsInstrumentos.pad.numNotas == 4) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        pad: {
          ...propsInstrumentos.pad,
          numNotas: 5
        }
      })
    } else {
      setPropsInstrumentos({
        ...propsInstrumentos,
        pad: {
          ...propsInstrumentos.pad,
          numNotas: 3
        }
      })
    }
  };

  const cambiarOctava = () => {
    if (propsInstrumentos.pad.octava == 3) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        pad: {
          ...propsInstrumentos.pad,
          octava: 4
        }
      })
    } else if (propsInstrumentos.pad.octava == 4) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        pad: {
          ...propsInstrumentos.pad,
          octava: 5
        }
      })
    } else {
      setPropsInstrumentos({
        ...propsInstrumentos,
        pad: {
          ...propsInstrumentos.pad,
          octava: 3
        }
      })
    }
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
        <span className="flor inline-block text-[80px]">🌿</span>
      </button>

      <button onClick={start}>
        Play Pad
      </button>

      <button onClick={stop}>
        Stop Pad
      </button>
      <button onClick={cambiarNumNotas}>
        Cambiar número de notas
      </button>
      <button onClick={cambiarOctava}>
        Cambiar octava
      </button>
    </div>
  );
};




export default FollajePad;
