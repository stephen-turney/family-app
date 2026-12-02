import { useEffect, useId, useRef, useState } from 'react';
import clearedScenery from '../assets/christmas/winter-background-animation.png';
import originalArtwork from '../assets/christmas/winter-background-balanced-preview.png';
import ChristmasFlight from './ChristmasFlight.jsx';
import ChristmasFieldDeer from './ChristmasFieldDeer.jsx';
import { CHRISTMAS_FLIGHT_SKY_PATH } from '../lib/christmasFlightSky.js';
import '../christmas-scene.css';

const SNOWFLAKES = Array.from({ length: 78 }, (_, index) => ({
  x: (index * 431 + 37) % 2212 - 40,
  size: 3 + index % 4,
  duration: 16 + index % 15,
  delay: -((index * 7.31) % 30),
  opacity: .35 + (index % 5) * .12,
}));

function SnowmanBlink() {
  return (
    <g className="christmas-snowman-blink" fill="#fffdf6">
      <path d="M344 550h15v16h-15ZM376 550h15v16h-15Z" />
      <path d="M347 559h10v3h-10ZM378 559h10v3h-10Z" fill="#18232e" />
    </g>
  );
}

function ChimneySmoke() {
  return (
    <g transform="translate(1828 316)" className="christmas-chimney-smoke">
      {[0, 1, 2, 3, 4].map((index) => (
        <g className="christmas-smoke-puff" key={index} style={{ animationDelay: `${index * -2.8}s` }}>
          <path d="M-13 0v-7h-5v-12h6v-8h10v-5h13v6h9v8h5v12h-7v6Z" fill="#a8c5ef" />
          <path d="M-12-15v-7h10v-5h12v7h8v8H9v6H-3v-9Z" fill="#c5d8f3" opacity=".65" />
        </g>
      ))}
    </g>
  );
}

export default function ChristmasScene() {
  const sceneRef = useRef(null);
  const smokeMaskId = `christmas-smoke-${useId().replace(/:/g, '')}`;
  const [running, setRunning] = useState(true);

  useEffect(() => {
    let inView = true;
    const update = () => setRunning(inView && !document.hidden);
    const observer = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); })
      : null;
    if (observer && sceneRef.current) observer.observe(sceneRef.current);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return (
    <svg
      ref={sceneRef}
      className={`christmas-welcome-art christmas-scene${running ? '' : ' christmas-scene-paused'}`}
      viewBox="0 0 2172 724"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {/* Start with the approved illustration and clear the two moving sky elements. */}
      <image href={originalArtwork} xlinkHref={originalArtwork} width="2172" height="724" />
      <defs>
        <clipPath id={`${smokeMaskId}-open-sky`}><path d={CHRISTMAS_FLIGHT_SKY_PATH} clipRule="evenodd" /></clipPath>
        {/* The prepared plate is slightly cooler than the illustrated sky.
            Match its local RGB levels before blending across the moon. */}
        <filter id={`${smokeMaskId}-moon-tone`} filterUnits="userSpaceOnUse" x="820" y="155" width="430" height="162" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 -.004  0 1 0 0 -.025  0 0 1 0 -.071  0 0 0 1 0" />
        </filter>
        <filter id={`${smokeMaskId}-soften`}><feGaussianBlur stdDeviation="6" /></filter>
        <mask id={`${smokeMaskId}-moon`} maskUnits="userSpaceOnUse" x="820" y="155" width="430" height="162">
          <rect x="855" y="180" width="359" height="108" fill="white" filter={`url(#${smokeMaskId}-soften)`} />
        </mask>
        {/* Keep the old plume fully covered while softly blending the nearby
            sky; a hard rectangle exposes small color differences in the plate. */}
        <linearGradient id={`${smokeMaskId}-horizontal`} gradientUnits="userSpaceOnUse" x1="1776" y1="0" x2="1970" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".15" stopColor="#fff" />
          <stop offset=".85" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${smokeMaskId}-vertical`} gradientUnits="userSpaceOnUse" x1="0" y1="180" x2="0" y2="332">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".2" stopColor="#fff" />
          <stop offset=".86" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${smokeMaskId}-sides`} maskUnits="userSpaceOnUse" x="1776" y="180" width="194" height="152">
          <rect x="1776" y="180" width="194" height="152" fill={`url(#${smokeMaskId}-horizontal)`} />
        </mask>
        <mask id={smokeMaskId} maskUnits="userSpaceOnUse" x="1776" y="180" width="194" height="152">
          <rect x="1776" y="180" width="194" height="152" fill={`url(#${smokeMaskId}-vertical)`} mask={`url(#${smokeMaskId}-sides)`} />
        </mask>
      </defs>
      <image href={clearedScenery} xlinkHref={clearedScenery} width="2172" height="724" mask={`url(#${smokeMaskId})`} />
      <image href={clearedScenery} xlinkHref={clearedScenery} width="2172" height="724"
        mask={`url(#${smokeMaskId}-moon)`} filter={`url(#${smokeMaskId}-moon-tone)`} />
      <ChimneySmoke />
      <g clipPath={`url(#${smokeMaskId}-open-sky)`}><ChristmasFlight /></g>
      <ChristmasFieldDeer />
      <SnowmanBlink />
      <g className="christmas-snowfall" fill="#f6fbff">
        {SNOWFLAKES.map((flake, index) => (
          <g key={index} transform={`translate(${flake.x} 0)`}>
            <rect
              className="christmas-snowflake"
              width={flake.size}
              height={flake.size}
              opacity={flake.opacity}
              style={{ animationDuration: `${flake.duration}s`, animationDelay: `${flake.delay}s` }}
            />
          </g>
        ))}
      </g>
      {/* The bank grows once, then stays at a shallow, bounded depth. */}
      <g className="christmas-snow-accumulation">
        <path d="M0 709h130v-4h170v5h160v-5h180v-5h170v4h180v-7h180v5h150v-4h180v7h170v-4h180v5h122v18H0Z" fill="#f2f6ff" />
        <path d="M0 720h300v-3h360v-3h350v3h310v-3h350v4h502v6H0Z" fill="#dce9fc" />
      </g>
    </svg>
  );
}
