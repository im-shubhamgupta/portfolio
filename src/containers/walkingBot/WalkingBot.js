import React, {useEffect, useRef, useState} from "react";
import "./WalkingBot.scss";

const BOT_WIDTH = 64;
const SPEED = 45; // px per second
const EDGE_GAP = 16;
const RIGHT_RESERVED = 90; // keep clear of the scroll-to-top button

const LINKS = [
  {label: "Experience", href: "#experience"},
  {label: "Projects", href: "#projects"},
  {label: "Contact", href: "#contact"}
];

/**
 * A small decorative robot that walks back and forth along the bottom of
 * the page. Clicking it opens a speech bubble with quick section links.
 * It stops walking while hovered, while the bubble is open, and for
 * visitors who prefer reduced motion. Renders nothing configurable; no props.
 */
export default function WalkingBot() {
  const botRef = useRef(null);
  const state = useRef({x: EDGE_GAP, dir: 1, paused: false});
  const [facingLeft, setFacingLeft] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showHello, setShowHello] = useState(false);
  const [bubbleOnLeft, setBubbleOnLeft] = useState(false);

  const isWalking = !isOpen && !isHovered;
  state.current.paused = !isWalking;

  // Move the bot with requestAnimationFrame (pauses automatically in hidden tabs)
  useEffect(() => {
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      state.current.paused = true;
      return;
    }

    let frameId;
    let last = performance.now();
    const step = now => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const s = state.current;
      if (!s.paused) {
        const maxX = window.innerWidth - BOT_WIDTH - RIGHT_RESERVED;
        s.x += s.dir * SPEED * dt;
        if (s.x >= maxX) {
          s.x = maxX;
          s.dir = -1;
          setFacingLeft(true);
        } else if (s.x <= EDGE_GAP) {
          s.x = EDGE_GAP;
          s.dir = 1;
          setFacingLeft(false);
        }
        if (botRef.current) {
          botRef.current.style.transform = `translateX(${s.x}px)`;
        }
      }
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Short greeting shortly after the page loads
  useEffect(() => {
    const showTimer = setTimeout(() => {
      placeBubble();
      setShowHello(true);
    }, 2500);
    const hideTimer = setTimeout(() => setShowHello(false), 7500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Close the bubble on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = e => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // Open the bubble towards the middle of the screen so it never overflows
  const placeBubble = () =>
    setBubbleOnLeft(state.current.x > window.innerWidth / 2);

  const toggle = () => {
    placeBubble();
    setShowHello(false);
    setIsOpen(open => !open);
  };

  return (
    <div
      ref={botRef}
      className={`walking-bot${isWalking ? " is-walking" : ""}${
        isOpen ? " is-open" : ""
      }`}
      style={{transform: `translateX(${EDGE_GAP}px)`}}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {(isOpen || showHello) && (
        <div
          className={`walking-bot-bubble${bubbleOnLeft ? " on-left" : ""}`}
          role="dialog"
          aria-label="Bot"
        >
          <p className="walking-bot-text">
            {isOpen
              ? "Hi there! 👋 Where would you like to go?"
              : "Hi there! 👋"}
          </p>
          {isOpen && (
            <div className="walking-bot-links">
              {LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className="walking-bot-button"
        onClick={toggle}
        aria-label={isOpen ? "Close bot menu" : "Open bot menu"}
        aria-expanded={isOpen}
      >
        <svg
          className={`walking-bot-svg${facingLeft ? " facing-left" : ""}`}
          viewBox="0 0 64 80"
          width={BOT_WIDTH}
          height="80"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="botBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>

          {/* shadow */}
          <ellipse className="bot-shadow" cx="32" cy="77" rx="16" ry="2.5" />

          {/* legs */}
          <g className="bot-leg bot-leg-left">
            <rect x="22" y="56" width="6" height="14" rx="3" fill="#334155" />
            <rect x="20" y="68" width="10" height="5" rx="2.5" fill="#1e293b" />
          </g>
          <g className="bot-leg bot-leg-right">
            <rect x="36" y="56" width="6" height="14" rx="3" fill="#334155" />
            <rect x="34" y="68" width="10" height="5" rx="2.5" fill="#1e293b" />
          </g>

          <g className="bot-upper">
            {/* arms */}
            <rect
              className="bot-arm bot-arm-left"
              x="10"
              y="40"
              width="6"
              height="14"
              rx="3"
              fill="#475569"
            />
            <rect
              className="bot-arm bot-arm-right"
              x="48"
              y="40"
              width="6"
              height="14"
              rx="3"
              fill="#475569"
            />

            {/* body */}
            <rect
              x="16"
              y="37"
              width="32"
              height="22"
              rx="8"
              fill="url(#botBody)"
            />
            <circle
              className="bot-heart"
              cx="32"
              cy="48"
              r="3"
              fill="#f8fafc"
            />

            {/* antenna */}
            <line
              x1="32"
              y1="10"
              x2="32"
              y2="4"
              stroke="#475569"
              strokeWidth="2"
            />
            <circle className="bot-antenna" cx="32" cy="4" r="3" />

            {/* head */}
            <rect
              x="12"
              y="10"
              width="40"
              height="28"
              rx="12"
              fill="url(#botBody)"
            />
            <rect x="17" y="16" width="30" height="16" rx="8" fill="#0f172a" />
            <g className="bot-eyes">
              <ellipse cx="25" cy="24" rx="3" ry="3.5" fill="#5eead4" />
              <ellipse cx="39" cy="24" rx="3" ry="3.5" fill="#5eead4" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
