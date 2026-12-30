//GENERALES
import { useRef } from 'react';

//COMPONENTES
import FollajePad from '@/components/flowers/FollajePad';
import ArpegioGrupo from '@/components/flowers/ArpegioGrupo';
// import CactusBateria from '@/components/flowers/CactusBateria';
import FlowerTest from '@/components/flowers/FlowerTest';
import Button from '@/components/ui/Button/Button';

//VISUALES
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP);

//MUSICA
import * as Tone from 'tone';


function Home() {
  const container = useRef(null);


  function startStop() {
    if (Tone.Transport.state !== "started") {
      Tone.Transport.start();
    } else {
      Tone.Transport.pause();
    }
  }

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
      <Button variant="primary" style="solid" className="bg-frigio-accent" onClick={()=>{startStop()}}>
        Botón que laura había hecho de prueba y ahora sirve para empezar la música
      </Button>
      <FollajePad />
      <ArpegioGrupo />
      {/* <CactusBateria /> */}

      <FlowerTest></FlowerTest>
    </section>
  );
}

export default Home;
