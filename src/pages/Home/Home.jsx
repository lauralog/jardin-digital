import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import * as Tone from 'tone';

import FlowerTest from '@/components/flowers/FlowerTest';

gsap.registerPlugin(useGSAP);

// Sintetizador sencillo conectado a los altavoces
const synth = new Tone.Synth().toDestination();

function Home() {
  const container = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.from('.home-title', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    },
    { scope: container },
  );

  const handleClick = contextSafe(async () => {
    gsap.to('.flor', { rotation: '+=360', duration: 1 });
    // El navegador solo deja arrancar el audio tras un clic del usuario
    await Tone.start();
    synth.triggerAttackRelease('C6', '8n');
  });

  return (
    <section ref={container}>
      <h1 className="home-title">Jardín digital</h1>
      <p>React, Vite, Sass, Tailwind y GSAP funcionando.</p>
      <button type="button" onClick={handleClick} className="cursor-pointer">
        <span className="flor inline-block text-[80px]">🌸</span>
      </button>

      <FlowerTest></FlowerTest>
    </section>
  );
}

export default Home;
