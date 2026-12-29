import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import * as Tone from 'tone';
import acordes from '@/utils/acordes';

gsap.registerPlugin(useGSAP);

// Sintetizador sencillo conectado a los altavoces
const synth = new Tone.Synth().toDestination();

const FlorEmoji = () => {
  const container = useRef(null);

  // Los selectores de GSAP solo buscan dentro de este botón
  const { contextSafe } = useGSAP({ scope: container });

  const handleClick = contextSafe(async () => {
    gsap.to('.flor', { rotation: '+=360', duration: 1 });
    // El navegador solo deja arrancar el audio tras un clic del usuario
    await Tone.start();
    synth.triggerAttackRelease('C6', '8n');
    acordes();
  });

  return (
    <button ref={container} type="button" onClick={handleClick} className="cursor-pointer">
      <span className="flor inline-block text-[80px]">🌸</span>
    </button>
  );
};

export default FlorEmoji;
