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

const ArpegioGrupo = () => {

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
      propsInstrumentos.arpegio.numNotas,
      ruedaArmonica,
      propsInstrumentos.arpegio.octava
    );
  }, [
    escala,
    propsInstrumentos.arpegio.numNotas,
    ruedaArmonica,
    propsInstrumentos.arpegio.octava
  ]);

  // este useEffect es el que se encarga de montar y desmontar el sintetizador
  useEffect(() => {
    const synth = new Tone.PolySynth(
      Tone.Synth,
      {
        oscillator: {
          type: "square",
        },
        envelope: {
          attack: 0,
          decay: 1,
          sustain: 0.2,
          release: 3,
        },
      }
    );

    const lowpass = new Tone.Filter({
      frequency: 1700,
      type: "lowpass",
      rolloff: -24,
      Q: 1
    });

    const delay = new Tone.FeedbackDelay({
      delayTime: "8n.",  
      feedback: 0.3,
      wet: .5    
    }).toDestination();

    synth.connect(lowpass);
    lowpass.connect(delay);
    delay.toDestination();

    synth.volume.value = -20;

    synthRef.current = synth;

    return () => {
      synth.dispose();
      lowpass.dispose();
      delay.dispose
      synthRef.current = null;
    };
  }, []);


  // este otro useEffect lo actualiza si cambia el BPM, los acordes, la duración de la nota
  useEffect(() => {
    if (!synthRef.current || chords.length === 0) return;

    Tone.Transport.bpm.value = bpm;

    let chordIndex = 0;

    const loop = new Tone.Loop((time) => {
      const chord = chords[chordIndex];
      let duracionNota = propsInstrumentos.arpegio.velocidad;

      for (let i = 0; i < (Tone.Time("1m").toSeconds() / Tone.Time(`${duracionNota}n`).toSeconds()); i++) {
        let nota = "";
        if (chord.length > 0) {
          nota = chord[i % chord.length];
        }

        synthRef.current?.triggerAttackRelease(
          nota,
          `${duracionNota}n`,
          time + i * Tone.Time(`${duracionNota}n`).toSeconds()
        );
      }

      chordIndex = (chordIndex + 1) % chords.length;

    }, "1m");

    loopRef.current = loop;

    loop.start(0);

    return () => {
      loop.dispose();
      loopRef.current = null;
    };

  }, [bpm, chords, propsInstrumentos.arpegio.velocidad]);

  const start = async () => {
    await Tone.start();

    loopRef.current?.start(0);
  };

  const stop = () => {
    loopRef.current?.stop();
  };

  const cambiarNumNotas = () => {
    if (propsInstrumentos.arpegio.numNotas == 3) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          numNotas: 4
        }
      })
    } else if (propsInstrumentos.arpegio.numNotas == 4) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          numNotas: 5
        }
      })
    } else {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          numNotas: 3
        }
      })
    }
  };

  const cambiarOctava = () => {
    if (propsInstrumentos.arpegio.octava == 3) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          octava: 4
        }
      })
    } else if (propsInstrumentos.arpegio.octava == 4) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          octava: 5
        }
      })
    } else {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          octava: 3
        }
      })
    }
  };

  const cambiarVelocidad = () => {
    if (propsInstrumentos.arpegio.velocidad == 8) {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          velocidad: 16
        }
      })
    } else {
      setPropsInstrumentos({
        ...propsInstrumentos,
        arpegio: {
          ...propsInstrumentos.arpegio,
          velocidad: 8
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
        <span className="flor inline-block text-[80px]">🪻</span>
      </button>

      <button onClick={start}>
        Play Arpegio
      </button>

      <button onClick={stop}>
        Stop Arpegio
      </button>
      <button onClick={cambiarNumNotas}>
        Cambiar número de notas
      </button>
      <button onClick={cambiarOctava}>
        Cambiar octava
      </button>
      <button onClick={cambiarVelocidad}>
        Cambiar velocidad
      </button>
    </div>
  );
};




export default ArpegioGrupo;
