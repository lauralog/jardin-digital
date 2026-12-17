import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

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

  const handleClick = contextSafe(() => {
    gsap.to('.flor', { rotation: '+=360', duration: 1 });
  });

  return (
    <section ref={container}>
      <h1 className="home-title">Jardín digital</h1>
      <p>React, Vite, Sass, Tailwind y GSAP funcionando.</p>
      <button type="button" onClick={handleClick} className="cursor-pointer">
        <span className="flor inline-block text-[80px]">🌸</span>
      </button>
    </section>
  );
}

export default Home;
