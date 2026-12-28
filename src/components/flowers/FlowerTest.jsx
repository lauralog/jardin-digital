import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import './FlowerTest.scss';

gsap.registerPlugin(useGSAP);

// LEAVES ANIMATIONS
// Punto donde cada hoja se une al tallo, en coordenadas del viewBox (mismo orden que en el SVG)
const LEAF_ORIGINS = ['189 244', '189 244', '189 380', '189 380'];

// Las hojas izquierdas y derechas giran en sentido contrario, para que suban y bajen a la vez
const leafRotation = (degrees) => (index) => (index % 2 === 0 ? degrees : -degrees);

// Se llaman dentro de useGSAP, así que '.hoja' respeta el scope sin necesitar contextSafe
const leavesAnimations = () => {
  // Se balancean unos grados arriba y abajo, en bucle, sobre su unión con el tallo
  const animateRotateLeaves = () => {
    gsap
      .timeline({
        defaults: { ease: 'sine.inOut', svgOrigin: (index) => LEAF_ORIGINS[index] },
      })
      .to('.hoja', { rotation: leafRotation(5), duration: 1 })
      .to('.hoja', { rotation: leafRotation(-5), duration: 2, repeat: -1, yoyo: true });
  };

  return { animateRotateLeaves };
};

// FLOWERS ANIMATIONS
// Se llaman desde eventos (hover), así que necesitan contextSafe para respetar el scope
const flowersAnimations = (contextSafe) => {
  // Todas las flores laten a la vez entre scale 1.5 y 1, en bucle
  const animateScaleFlowers = contextSafe(() => {
    gsap
      .timeline({ defaults: { duration: 1, ease: 'sine.inOut', transformOrigin: '50% 50%' } })
      // Crecen desde el tamaño que tengan ahora; overwrite cancela la animación anterior
      .to('.flor', { scale: 1.5, overwrite: true })
      // Bucle infinito; yoyo hace que vuelva hacia atrás en vez de saltar al inicio
      .to('.flor', { scale: 1, repeat: -1, yoyo: true });
  });

  // Se para el bucle y vuelven suavemente a su tamaño normal
  const resetScaleFlowers = contextSafe(() => {
    gsap.to('.flor', { scale: 1, duration: 0.4, ease: 'sine.out', overwrite: true });
  });

  return { animateScaleFlowers, resetScaleFlowers };
};

const FlowerTest = () => {
  const container = useRef(null);

  const { animateRotateLeaves } = leavesAnimations();

  // Animaciones que están siempre activas, desde que aparece el componente
  const { contextSafe } = useGSAP(
    () => {
      animateRotateLeaves();
    },
    { scope: container },
  );

  const { animateScaleFlowers, resetScaleFlowers } = flowersAnimations(contextSafe);

  // HOVER HANDLERS
  // Aquí se llaman todas las animaciones que empiezan al entrar el ratón
  const handleMouseEnter = () => {
    animateScaleFlowers();
  };
  const handleMouseLeave = () => {
    resetScaleFlowers();
  };

  return (
    <svg
      ref={container}
      className="flowerTest"
      viewBox="0 0 378 400"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <g id="hojas" fill="#627D28" stroke="#284609" strokeWidth="4">
        <g className="hoja" id="hoja-1">
          <path stroke="none" d="M189 244 Q99 206 54 180 A36 36 0 1 1 98 123 Q130 154 189 244Z" />
          <path d="M48 129 186 241" />
        </g>

        <g className="hoja" id="hoja-2">
          <path
            stroke="none"
            d="M189 244 Q248 154 280 123 A36 36 0 1 1 324 180 Q279 206 189 244Z"
          />
          <path d="M330 129 192 241" />
        </g>

        <g className="hoja" id="hoja-3">
          <path stroke="none" d="M189 380 Q99 322 57 280 A38 38 0 1 1 113 229 Q136 260 189 380Z" />
          <path d="M59 226 186 376" />
        </g>

        <g className="hoja" id="hoja-4">
          <path
            stroke="none"
            d="M189 380 Q242 260 265 229 A38 38 0 1 1 321 280 Q279 322 189 380Z"
          />
          <path d="M319 226 192 376" />
        </g>
      </g>

      <g stroke="#ADB344" strokeWidth="14">
        <path id="tallo" d="M188.5 398V198" />

        <g id="ramas" strokeLinecap="round">
          <path className="rama" id="rama-1" d="M188.5 206 108 65" />
          <path className="rama" id="rama-2" d="M188.5 206 149 65" />
          <path className="rama" id="rama-3" d="M188.5 206 188.5 65" />
          <path className="rama" id="rama-4" d="M188.5 206 228 65" />
          <path className="rama" id="rama-5" d="M188.5 206 269 65" />
        </g>
      </g>

      <g id="flores" fill="#EBDCCE">
        <circle className="flor" id="flor-1" cx="108" cy="51" r="22.5" />
        <circle className="flor" id="flor-2" cx="149" cy="51" r="22.5" />
        <circle className="flor" id="flor-3" cx="188.5" cy="51" r="22.5" />
        <circle className="flor" id="flor-4" cx="228" cy="51" r="22.5" />
        <circle className="flor" id="flor-5" cx="269" cy="51" r="22.5" />
      </g>
    </svg>
  );
};

export default FlowerTest;
