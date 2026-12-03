import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const ScrollFade = ({ children, className = '', y = 18, delay = 0 }) => {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -32px 0px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
};
export const SectionLabel = ({ text, number, className = "" }) => (
  <div className={`chapter-label ${className}`}>
    {number && <span className="text-espresso-muted font-mono text-[10px]">[{number}]</span>}
    <span className="text-bronze font-mono font-bold tracking-cyber text-[10px] md:text-xs">
     {text}
    </span>
  </div>
);  
export const StitchBadge = ({ children, variant = "default", className = "" }) => {
  const styles = {
    default: "bg-sand-card border-sand-border text-espresso-body hover:border-sand-border-dark font-medium shadow-sm",
    cyan: "bg-sand-badge border-sand-border-dark text-espresso-dark font-bold hover:bg-sand-badge/80 shadow-sm",
    violet: "bg-sand-medium border-sand-border text-espresso-dark hover:bg-sand-medium/80 font-semibold",
    green: "bg-emerald-100/80 border-emerald-300 text-emerald-800 font-semibold",
    dashed: "bg-sand-card border-dashed border-sand-border-dark text-espresso-body hover:border-bronze shadow-sm",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-widest border transition-all duration-300 ${styles[variant] || styles.default} ${className}`}>
      {children}
    </span>
  );
};
export const Divider = () => (
  <div className="section-container !py-0">
    <div className="divider-line" />
  </div>
);
export const CustomCursor = () => {
  const dotRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return undefined;

    let x = -100;
    let y = -100;
    let pointer = false;
    let visible = false;
    let rafId = 0;

    const renderCursor = () => {
      rafId = 0;
      const dot = dotRef.current;
      const circle = circleRef.current;
      if (!dot || !circle) return;

      const opacity = visible ? '1' : '0';
      const scale = pointer ? 1.5 : 1;
      const circleScale = pointer ? 1.6 : 1;

      dot.style.opacity = opacity;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;

      circle.style.opacity = opacity;
      circle.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${circleScale})`;
      circle.style.borderColor = pointer ? '#A75D2B' : 'rgba(167, 93, 43, 0.4)';
      circle.style.backgroundColor = pointer ? 'rgba(167, 93, 43, 0.08)' : 'transparent';
    };

    const scheduleRender = () => {
      if (!rafId) rafId = window.requestAnimationFrame(renderCursor);
    };

    const handleMouseMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      visible = true;
      const target = e.target;
      pointer = Boolean(
        target?.closest?.('a, button, [role="button"], input, textarea, select, label[for]')
      );
      scheduleRender();
    };

    const handleMouseLeave = () => {
      visible = false;
      scheduleRender();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none">
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ left: 0, top: 0, opacity: 0 }}
      />
      <div
        ref={circleRef}
        className="cursor-circle"
        style={{ left: 0, top: 0, opacity: 0 }}
      />
    </div>
  );
};
export const BrowserMockup = ({ children, title = "SYS_RENDER_VIEW", className = "" }) => (
  <div className={`browser-mockup flex flex-col ${className}`}>
    <div className="browser-header">
      <div className="flex items-center gap-2">
        <span className="ml-3 font-mono text-xs text-espresso-muted uppercase tracking-widest hidden sm:inline font-semibold">
          {title}
        </span>
      </div>
    </div>
    <div className="flex-1 relative w-full h-full min-h-0 overflow-hidden">
      {children}
    </div>
  </div>
);
