const { useState, useEffect, useRef, useCallback, memo } = React;

/* AnimatedTextHighlight */
const AnimatedTextHighlight = ({ text, delay = 0 }) => {
  const [highlighted, setHighlighted] = useState({});
  const characters = text.split("");

  useEffect(() => {
    if (!text) return;
    const timeouts = [];
    characters.forEach((_, i) => {
      timeouts.push(
        setTimeout(() => {
          setHighlighted(prev => ({ ...prev, [i]: true }));
        }, delay + i * 120)
      );
    });
    return () => timeouts.forEach(clearTimeout);
  }, [text, delay]);

  const finalGradient = "linear-gradient(to right, #4ade80, #34d399, #10b981)";
  const initialGradient = "linear-gradient(to right, #F0FFF4, #F0FFF4)";

  return (
    React.createElement("span", { className: "inline-block" },
      characters.map((char, i) => {
        const isHighlighted = highlighted[i];
        const currentGradient = isHighlighted ? finalGradient : initialGradient;
        const strokeColor = isHighlighted ? "rgba(52, 211, 153, 0.7)" : "#F0FFF4";
        return (
          React.createElement("span", {
            key: i,
            className: "inline-block transition-all duration-800",
            style: {
              color: "transparent",
              WebkitTextStroke: `0.5px ${strokeColor}`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              backgroundImage: currentGradient,
              WebkitTextFillColor: "transparent",
              transition:
                "background-image 0.8s ease-out, -webkit-text-stroke 0.8s ease-out"
            }
          }, char)
        );
      })
    )
  );
};

/* FlowingParticles */
const FlowingParticles = memo(() => {
  const colors = [
    "bg-emerald-400",
    "bg-blue-400",
    "bg-purple-400",
    "bg-yellow-200",
    "bg-white",
    "bg-teal-300",
    "bg-orange-400",
    "bg-rose-400"
  ];

  const particles = Array.from({ length: 200 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: `${Math.random() * 20 + 15}s`,
    delay: `${Math.random() * -30}s`,
    direction: Math.random() > 0.5 ? "flow-particle-up" : "flow-particle-down",
    opacity: Math.random() * 0.4 + 0.1,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  return (
    React.createElement("div", { className: "absolute inset-0 pointer-events-none z-0" },
      React.createElement("style", null, `
        @keyframes flow-particle-up {
          0% { transform: translateY(110vh); opacity: 0; }
          10% { opacity: var(--p-opacity); }
          90% { opacity: var(--p-opacity); }
          100% { transform: translateY(-10vh); opacity: 0; }
        }
        @keyframes flow-particle-down {
          0% { transform: translateY(-10vh); opacity: 0; }
          10% { opacity: var(--p-opacity); }
          90% { opacity: var(--p-opacity); }
          100% { transform: translateY(110vh); opacity: 0; }
        }
      `),
      particles.map(p =>
        React.createElement("div", {
          key: p.id,
          className: `absolute rounded-full ${p.color}`,
          style: {
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            "--p-opacity": p.opacity,
            animation: `${p.direction} ${p.duration} linear infinite`,
            animationDelay: p.delay
          }
        })
      )
    )
  );
});

/* FloatingLeaves */
const FloatingLeaves = memo(() => {
  const leaves = Array.from({ length: 15 }).map(() => ({
    size: Math.random() * 10 + 14,
    left: `${Math.random() * 100}%`,
    duration: `${20 + Math.random() * 15}s`,
    delay: `${Math.random() * 10}s`,
    rotation: Math.random() * 360
  }));

  return (
    React.createElement("div", { className: "absolute inset-0 pointer-events-none z-0" },
      React.createElement("style", null, `
        @keyframes leaf-float {
          0% { transform: translateY(110vh) rotate(0deg) translateX(0); opacity: 0; }
          20% { opacity: 0.4; }
          80% { opacity: 0.4; }
          100% { transform: translateY(-10vh) rotate(360deg) translateX(20px); opacity: 0; }
        }
      `),
      leaves.map((leaf, i) =>
        React.createElement("div", {
          key: i,
          className: "absolute text-emerald-500/30",
          style: {
            left: leaf.left,
            bottom: "-50px",
            animation: `leaf-float ${leaf.duration} linear infinite`,
            animationDelay: leaf.delay,
            fontSize: `${leaf.size}px`
          }
        },
          React.createElement("i", {
            "data-lucide": "sprout",
            style: { transform: `rotate(${leaf.rotation}deg)` }
          })
        )
      )
    )
  );
});

/* FloatingPollen */
const FloatingPollen = memo(() => {
  const pollen = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 4 + 2,
    duration: `${Math.random() * 25 + 15}s`,
    delay: `${Math.random() * -30}s`,
    opacity: Math.random() * 0.5 + 0.2
  }));

  return (
    React.createElement("div", { className: "absolute inset-0 pointer-events-none z-0" },
      React.createElement("style", null, `
        @keyframes pollen-float {
          0% { transform: translateY(110vh) translateX(-15px) rotate(0deg); opacity: 0; }
          10% { opacity: var(--p-opacity); }
          50% { transform: translateY(50vh) translateX(15px) rotate(180deg); }
          90% { opacity: var(--p-opacity); }
          100% { transform: translateY(-10vh) translateX(-15px) rotate(360deg); opacity: 0; }
        }
      `),
      pollen.map(p =>
        React.createElement("div", {
          key: p.id,
          className: "absolute rounded-full bg-amber-100/40 blur-[1px]",
          style: {
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            "--p-opacity": p.opacity,
            animation: `pollen-float ${p.duration} linear infinite`,
            animationDelay: p.delay
          }
        })
      )
    )
  );
});

/* AuroraBackground */
const AuroraBackground = memo(({ mousePos, trail }) => {
  return (
    React.createElement("div", { className: "fixed inset-0 z-0 overflow-hidden bg-slate-950" },
      React.createElement("div", {
        className:
          "absolute top-0 left-0 w-[60%] h-[100%] bg-gradient-to-br from-blue-950/40 to-emerald-950/30 blur-[150px]",
        style: { animation: "aurora1 15s ease-in-out infinite alternate" }
      }),
      React.createElement("div", {
        className:
          "absolute bottom-0 right-0 w-[60%] h-[100%] bg-gradient-to-tr from-emerald-950/30 to-sky-950/20 blur-[150px]",
        style: { animation: "aurora2 20s ease-in-out infinite alternate" }
      }),
      React.createElement(FlowingParticles, null),
      React.createElement(FloatingLeaves, null),
      React.createElement(FloatingPollen, null),

      trail.map((point, index) => {
        const opacity = 0.6 * (1 - index / trail.length);
        const size = 16 * (1 - index / trail.length);
        return React.createElement("div", {
          key: index,
          className:
            "fixed pointer-events-none bg-emerald-300/50 rounded-full blur-[1px] z-10",
          style: {
            width: `${size}px`,
            height: `${size}px`,
            transform: "translate(-50%, -50%)",
            left: point.x,
            top: point.y,
            opacity,
            transition:
              "opacity 0.1s ease-out, width 0.1s ease-out, height 0.1s ease-out"
          }
        });
      }),

      React.createElement("div", {
        className:
          "fixed pointer-events-none w-4 h-4 bg-emerald-100 rounded-full blur-[2px] transition-opacity duration-75 z-10",
        style: {
          transform: "translate(-50%, -50%)",
          left: mousePos.x,
          top: mousePos.y,
          opacity: mousePos.x !== null ? 0.8 : 0
        }
      }),
      React.createElement("div", {
        className:
          "mouse-spotlight fixed pointer-events-none w-32 h-32 bg-emerald-400/30 rounded-full blur-[50px] transition-opacity duration-300",
        style: {
          transform: "translate(-50%, -50%)",
          left: mousePos.x,
          top: mousePos.y,
          opacity: mousePos.x !== null ? 1 : 0
        }
      })
    )
  );
});

/* NEW: Mascot card */
const MascotBuddy = () => {
  return (
    React.createElement(
      "div",
      {
        className:
          "hidden lg:flex flex-col items-center justify-center ml-10 mt-10 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 shadow-[0_0_40px_rgba(16,185,129,0.3)] backdrop-blur-md px-6 py-5 cursor-none transition-transform duration-500 hover:scale-105 hover:shadow-[0_0_60px_rgba(16,185,129,0.6)]",
        style: { animation: "mascot-float 4s ease-in-out infinite" }
      },
      React.createElement(
        "div",
        {
          className:
            "w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center mb-3 shadow-lg"
        },
        React.createElement("i", {
          "data-lucide": "sprout",
          className: "w-8 h-8 text-emerald-50"
        })
      ),
      React.createElement(
        "p",
        { className: "text-sm font-semibold text-emerald-100 mb-1" },
        "Sprout Buddy"
      ),
      React.createElement(
        "p",
        { className: "text-xs text-emerald-100/80" },
        "Here to hype you up, calm you down, and keep conversations growing."
      ),
      React.createElement(
        "div",
        { className: "flex items-center gap-1 mt-3 text-xs text-emerald-200/80" },
        React.createElement("span", { className: "inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }),
        React.createElement("span", null, "Live social vibes trainer")
      )
    )
  );
};

/* NEW: Rotating Globe at bottom */
const RotatingGlobe = () => {
  return (
    React.createElement(
      "div",
      { className: "w-full flex justify-center mt-16 mb-10 pointer-events-none" },
      React.createElement(
        "div",
        {
          className:
            "relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-[0_0_40px_rgba(56,189,248,0.5)] bg-sky-900/80 border border-sky-400/40"
        },
        React.createElement("div", {
          className: "absolute inset-0",
          style: {
            backgroundImage:
              "radial-gradient(circle at 30% 30%, rgba(56,189,248,0.9), transparent 60%), radial-gradient(circle at 70% 60%, rgba(16,185,129,0.9), transparent 55%)",
            filter: "blur(1px)"
          }
        }),
        React.createElement("div", {
          className: "absolute inset-0 opacity-80",
          style: {
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(15,23,42,0.4) 0px, rgba(15,23,42,0.4) 2px, transparent 2px, transparent 6px)",
            animation: "globe-spin 40s linear infinite",
            transformOrigin: "center"
          }
        }),
        React.createElement("div", {
          className:
            "absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-slate-900/80 mix-blend-soft-light pointer-events-none"
        }),
        React.createElement(
          "div",
          {
            className:
              "absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-8 rounded-full bg-slate-900/80 blur-md"
          },
          " "
        )
      )
    )
  );
};

/* TalkingAwkwardSection */
const TalkingAwkwardSection = () =>
  React.createElement(
    "section",
    { className: "py-20 text-center text-slate-400" },
    " "
  );

/* HeroSection */
const HeroSection = ({ onStart }) => {
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: null, y: null });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = useCallback(e => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newPos = { x, y };
    setMousePos(newPos);
    setTrail(prev => [newPos, ...prev.slice(0, 19)]);

    const { innerWidth, innerHeight } = window;
    const tiltX = (e.clientX - innerWidth / 2) / 60;
    const tiltY = (e.clientY - innerHeight / 2) / 60;
    setTilt({ x: tiltX, y: tiltY });
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

  return (
    React.createElement(
      "section",
      {
        ref: containerRef,
        onMouseMove: handleMouseMove,
        className:
          "relative flex items-center justify-center min-h-screen text-center text-white overflow-hidden px-6 cursor-none"
      },
      React.createElement(AuroraBackground, { mousePos, trail }),
      React.createElement(
        "div",
        {
          className: "absolute top-8 left-8 z-30 cursor-none group",
          style: {
            transform: `perspective(300px) rotateX(${tilt.y * -1}deg) rotateY(${tilt.x}deg)`,
            transition: "transform 0.1s ease-out"
          }
        },
        React.createElement(
          "div",
          {
            className:
              "flex items-center space-x-2 opacity-90 transition-all duration-300 group-hover:scale-105"
          },
          React.createElement(
            "div",
            {
              className:
                "bg-emerald-500 text-white p-2 rounded-xl shadow-lg transition-colors group-hover:bg-emerald-400",
              style: { animation: "wiggle 10s ease-in-out infinite" }
            },
            React.createElement("i", { "data-lucide": "sprout", className: "w-7 h-7" })
          ),
          React.createElement(
            "span",
            {
              className:
                "text-2xl font-extrabold transition-colors group-hover:text-emerald-300"
            },
            "sprout."
          )
        )
      ),
      React.createElement(
        "div",
        { className: "max-w-6xl mx-auto z-20 flex flex-col lg:flex-row items-center justify-center" },
        React.createElement(
          "div",
          { className: "max-w-3xl mx-auto" },
          React.createElement(
            "div",
            {
              className: `transition-all duration-1000 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`
            },
            React.createElement(
              "div",
              {
                className:
                  "inline-flex items-center px-4 py-1 mb-6 rounded-full bg-emerald-600/40 border border-emerald-400/30 backdrop-blur-sm transition-all duration-300 cursor-none hover:shadow-[0_0_25px_rgba(52,211,153,0.6)] hover:border-emerald-400/60 hover:bg-emerald-600/50"
              },
              React.createElement("i", {
                "data-lucide": "message-circle",
                className: "mr-2 text-emerald-300 w-4 h-4"
              }),
              React.createElement(
                "span",
                {
                  className:
                    "text-xs font-extrabold uppercase tracking-widest"
                },
                "Your AI Social Coach"
              )
            ),
            React.createElement(
              "h1",
              {
                className:
                  "text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6"
              },
              React.createElement(
                "span",
                {
                  className:
                    "inline-block transition-all duration-300 hover:text-emerald-400 hover:scale-105 cursor-none"
                },
                "Sprout"
              ),
              " into ",
              React.createElement("br", null),
              React.createElement(
                "span",
                { style: { color: "#F0FFF4" } },
                "better "
              ),
              React.createElement(
                "span",
                { className: "inline-block" },
                React.createElement(AnimatedTextHighlight, {
                  text: "conversations.",
                  delay: 200
                })
              )
            ),
            React.createElement(
              "p",
              {
                className:
                  "text-lg md:text-xl text-slate-300 font-medium mb-10 max-w-2xl mx-auto"
              },
              "Your AI friend that helps you talk, connect, and grow — one chat at a time."
            ),
            React.createElement(
              "div",
              { className: "flex flex-col items-center gap-4 relative" },
              React.createElement("div", {
                className:
                  "absolute inset-0 w-60 h-16 -z-10 bg-emerald-500/20 blur-3xl rounded-full",
                style: { animation: "cta-halo 3.5s ease-in-out infinite" }
              }),
              React.createElement(
                "button",
                {
                  onClick: onStart,
                  className:
                    "group relative flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-[0_0_40px_rgba(37,99,235,0.4)] hover:shadow-[0_0_60px_rgba(37,99,235,0.7)] hover:scale-105 transition-all duration-300 active:scale-95 cursor-none overflow-hidden"
                },
                React.createElement("div", {
                  className:
                    "absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out z-0"
                }),
                React.createElement(
                  "div",
                  { className: "relative flex items-center gap-2 z-10" },
                  React.createElement("i", {
                    "data-lucide": "sprout",
                    className:
                      "w-5 h-5 text-emerald-300 group-hover:rotate-12 transition-transform"
                  }),
                  "Start My Practice"
                )
              ),
              React.createElement(
                "p",
                {
                  className:
                    "text-lg mt-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 to-teal-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)] transition-all duration-300 hover:drop-shadow-[0_0_15px_rgba(52,211,153,1)] cursor-none",
                  style: { fontWeight: 900 }
                },
                "No judgment. No pressure. Just practice."
              )
            )
          )
        ),
        React.createElement(MascotBuddy, null)
      ),
      React.createElement(
        "div",
        {
          className:
            "absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 text-sm font-medium",
          style: { animation: "bounce 2s infinite" }
        },
        "↓ Scroll to Grow 🌿"
      )
    )
  );
};

/* App root */
const SproutApp = () => {
  const [showVibeModal, setShowVibeModal] = useState(false);

  return (
    React.createElement(
      "div",
      { className: "min-h-screen bg-slate-950 text-slate-200 cursor-none flex flex-col" },
      React.createElement(HeroSection, {
        onStart: () => setShowVibeModal(true)
      }),
      React.createElement(TalkingAwkwardSection, null),
      React.createElement(RotatingGlobe, null),
      showVibeModal &&
        React.createElement(
          "div",
          {
            className:
              "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-auto"
          },
          React.createElement(
            "div",
            {
              className:
                "bg-slate-900 p-8 rounded-2xl border border-emerald-500/30 text-center"
            },
            React.createElement(
              "h2",
              { className: "text-2xl font-bold mb-4 text-white" },
              "Start Practice Mode"
            ),
            React.createElement(
              "button",
              {
                onClick: () => setShowVibeModal(false),
                className:
                  "px-6 py-2 bg-emerald-600 rounded-full text-white cursor-none"
              },
              "Close"
            )
          )
        )
    )
  );
};

/* Mount */
const rootEl = document.getElementById("root");
ReactDOM.createRoot(rootEl).render(React.createElement(SproutApp));
