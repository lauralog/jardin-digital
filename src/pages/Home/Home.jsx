import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import FlorEmoji from '@/components/flowers/FlorEmoji';
import FlowerTest from '@/components/flowers/FlowerTest';
import Button from '@/components/ui/Button/Button';

gsap.registerPlugin(useGSAP);

function Home() {
  const container = useRef(null);

  // Animación del texto de título
  useGSAP(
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

  return (
    <section ref={container}>
      <h1 className="home-title">Jardín digital</h1>
      <p>React, Vite, Sass, Tailwind y GSAP funcionando.</p>
      <Button variant="primary" style="solid" className="bg-frigio-accent">
        Botón de prueba no hace nada para probar tb las variables de color con tw
      </Button>
      <FlorEmoji />

      <FlowerTest></FlowerTest>
    </section>
  );
}

export default Home;
