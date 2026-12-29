import { LoginForm } from "../components/login-form";
import { useEffect, useRef, useState } from "react";
import { useThemeStore } from "../store/themeStore";

export default function LoginPage() {
  const { theme } = useThemeStore();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const mousePosRef = useRef({ x: -100, y: -100 });
  const rafIdRef = useRef<number | null>(null);
  const lastTrailTimeRef = useRef(0);
  const [trails, setTrails] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [clickEffects, setClickEffects] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [hoverEffects, setHoverEffects] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    const updateCursorTransform = () => {
      if (cursorRef.current) {
        const { x, y } = mousePosRef.current;
        cursorRef.current.style.transform = `translate3d(${x - 10}px, ${y - 10}px, 0)`;
      }
      rafIdRef.current = null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(updateCursorTransform);
      }

      const now = performance.now();
      if (now - lastTrailTimeRef.current >= 45) {
        lastTrailTimeRef.current = now;
        setTrails(prev => [...prev.slice(-5), { x: e.clientX, y: e.clientY, id: now }]);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const newEffect = { x: e.clientX, y: e.clientY, id: Date.now() };
      setClickEffects(prev => [...prev, newEffect]);
      
      // Create ripple effects
      for (let i = 0; i < 2; i++) {
        setTimeout(() => {
          const ripple = { 
            x: e.clientX + (Math.random() - 0.5) * 15, 
            y: e.clientY + (Math.random() - 0.5) * 15, 
            id: Date.now() + i 
          };
          setHoverEffects(prev => [...prev, ripple]);
        }, i * 80);
      }
      
      setTimeout(() => {
        setClickEffects(prev => prev.filter(effect => effect.id !== newEffect.id));
      }, 600);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    const hoverCleanup = setInterval(() => {
      setHoverEffects(prev => prev.filter(effect => Date.now() - effect.id < 800));
    }, 100);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      clearInterval(hoverCleanup);
    };
  }, []);

  return (
    <div className={`min-h-screen relative overflow-hidden ${theme === 'dark' ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950' : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50'}`}>
      {/* Liquid Glass Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary Liquid Glass Blob */}
        <div className={`liquid-glass-blob liquid-glass-primary ${theme === 'dark' ? 'dark' : ''}`}></div>
        
        {/* Secondary Flowing Glass Elements */}
        <div className={`liquid-glass-blob liquid-glass-secondary ${theme === 'dark' ? 'dark' : ''}`}></div>
        
        {/* Tertiary Glass Morphs */}
        <div className={`liquid-glass-blob liquid-glass-tertiary ${theme === 'dark' ? 'dark' : ''}`}></div>
        
        {/* Ambient Glass Orbs */}
        <div className={`liquid-glass-orb liquid-glass-orb-1 ${theme === 'dark' ? 'dark' : ''}`}></div>
        <div className={`liquid-glass-orb liquid-glass-orb-2 ${theme === 'dark' ? 'dark' : ''}`}></div>
        <div className={`liquid-glass-orb liquid-glass-orb-3 ${theme === 'dark' ? 'dark' : ''}`}></div>
        
        {/* Flowing Glass Streams */}
        <div className={`liquid-glass-stream liquid-glass-stream-1 ${theme === 'dark' ? 'dark' : ''}`}></div>
        <div className={`liquid-glass-stream liquid-glass-stream-2 ${theme === 'dark' ? 'dark' : ''}`}></div>
        
        {/* Glass Particle System */}
        <div className="glass-particles">
          {Array.from({ length: 12 }).map((_, i) => (
            <div 
              key={i} 
              className={`glass-particle glass-particle-${i + 1} ${theme === 'dark' ? 'dark' : ''}`}
              style={{ animationDelay: `${i * 0.8}s` }}
            ></div>
          ))}
        </div>
        
        {/* Dynamic Glass Waves */}
        <div className={`glass-wave glass-wave-1 ${theme === 'dark' ? 'dark' : ''}`}></div>
        <div className={`glass-wave glass-wave-2 ${theme === 'dark' ? 'dark' : ''}`}></div>
        <div className={`glass-wave glass-wave-3 ${theme === 'dark' ? 'dark' : ''}`}></div>
      </div>

      {/* Enhanced Cursor with Glass Effect (GPU-accelerated via rAF, no React state lag) */}
      <div
        ref={cursorRef}
        className="cursor-liquid-glass"
        style={{
          left: 0,
          top: 0,
          transform: `translate3d(-100px, -100px, 0)`,
          transition: "none",
          willChange: "transform",
        }}
      />

      {/* Liquid Glass Cursor Trails */}
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="cursor-trail-liquid"
          style={{
            left: trail.x - (2 + index * 0.3),
            top: trail.y - (2 + index * 0.3),
            opacity: (index + 1) / trails.length * 0.6,
            transform: `scale(${0.4 + (index + 1) / trails.length * 0.6})`
          }}
        />
      ))}

      {/* Enhanced Glass Click Effects */}
      {clickEffects.map((effect) => (
        <div
          key={effect.id}
          className="cursor-click-glass"
          style={{
            left: effect.x - 12,
            top: effect.y - 12
          }}
        />
      ))}

      {/* Glass Ripple Effects */}
      {hoverEffects.map((effect) => (
        <div
          key={effect.id}
          className="glass-ripple-effect"
          style={{
            left: effect.x - 6,
            top: effect.y - 6
          }}
        />
      ))}
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <LoginForm />
      </div>
    </div>
  );
}
