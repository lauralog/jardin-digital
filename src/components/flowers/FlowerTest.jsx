import './flowerTest.scss';

const FlowerTest = () => {
  return (
    <svg className="flowerTest" viewBox="0 0 378 400">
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
