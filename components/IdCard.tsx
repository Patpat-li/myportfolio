"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import ProfilePhoto from "@/components/ProfilePhoto";

const programmingLanguages = ["JavaScript", "TypeScript", "Python"];
const technologiesAndTools = [
  "React",
  "Next.js",
  "Node.js",
  "SQL",
  "Git",
  "Tailwind CSS",
];
const emailAddress = "cheronlisondra@gmail.com";
const githubProfile = "https://github.com/Patpat-li";

export default function IdCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasSwung, setHasSwung] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [copyNotice, setCopyNotice] = useState("");
  const hangerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const activePointerId = useRef<number | null>(null);
  const copyNoticeTimer = useRef<number | null>(null);

  const flipCard = useCallback(() => {
    setIsFlipped((flipped) => !flipped);
  }, []);

  const resetTilt = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--glare-x", "50%");
    card.style.setProperty("--glare-y", "35%");
  }, []);

  const showCopyNotice = useCallback((message: string) => {
    if (copyNoticeTimer.current !== null) {
      window.clearTimeout(copyNoticeTimer.current);
    }

    setCopyNotice(message);
    copyNoticeTimer.current = window.setTimeout(() => {
      setCopyNotice("");
      copyNoticeTimer.current = null;
    }, 1800);
  }, []);

  const copyToClipboard = useCallback(
    async (value: string) => {
      if (!navigator.clipboard?.writeText) {
        showCopyNotice("COPY UNAVAILABLE");
        return;
      }

      try {
        await navigator.clipboard.writeText(value);
        showCopyNotice("COPIED!");
      } catch {
        showCopyNotice("COPY FAILED — USE THE LINK");
      }
    },
    [showCopyNotice],
  );

  useEffect(
    () => () => {
      if (copyNoticeTimer.current !== null) {
        window.clearTimeout(copyNoticeTimer.current);
      }
    },
    [],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || hasSwung) return;

    const hanger = hangerRef.current;
    if (!hanger) return;

    if (!("IntersectionObserver" in window)) {
      setHasSwung(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasSwung(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(hanger);
    return () => observer.disconnect();
  }, [hasSwung, prefersReducedMotion]);

  useEffect(() => {
    const aboutSection = hangerRef.current?.closest("#about");
    if (!aboutSection || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          setIsShaking(true);
        } else {
          setIsShaking(false);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(aboutSection);
    return () => observer.disconnect();
  }, []);

  const updateTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" && activePointerId.current !== event.pointerId) {
      return;
    }

    const card = cardRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const tiltX = (0.5 - y) * 24;
    const tiltY = (x - 0.5) * 24;

    card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    card.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    activePointerId.current = event.pointerId;
    updateTilt(event);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (activePointerId.current === event.pointerId) {
      activePointerId.current = null;
    }
    resetTilt();
  };

  const handleCardClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("a, button")) return;
    flipCard();
  };

  return (
    <div className="id-card-wrap">
      <div
        ref={hangerRef}
        className={`id-card-hanger${hasSwung ? " is-swinging" : ""}`}
      >
        <div className="id-card-lanyard" aria-hidden="true">
          <span />
        </div>

        <div className={`id-card-shake-wrap${isShaking ? " is-shaking" : ""}`}>
          <div className="id-card-stage">
            <div
              ref={cardRef}
              className={`id-card${isFlipped ? " is-flipped" : ""}`}
              onClick={handleCardClick}
              onPointerDown={handlePointerDown}
              onPointerMove={updateTilt}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={() => {
                activePointerId.current = null;
                resetTilt();
              }}
            >
              <div className="id-card-inner">
              <section
                className="id-card-face id-card-front"
                aria-label="Developer ID card front"
                aria-hidden={isFlipped}
                inert={isFlipped}
              >
                <div className="id-card-header">
                  <span className="id-card-title">DEVELOPER ID</span>
                  <span className="id-card-status">
                    <span className="id-card-status-dot" aria-hidden="true" />
                    Open to internships
                  </span>
                </div>

                <div className="id-card-front-content">
                  <div className="id-card-photo-frame">
                    <ProfilePhoto
                      className="h-full w-full rounded-[18px]"
                      fallbackClassName="text-2xl"
                      sizes="96px"
                      loading="lazy"
                    />
                  </div>

                  <dl className="id-card-fields">
                    <div className="id-card-field">
                      <dt>Name</dt>
                      <dd>Cheron Patrick A. Lisondra</dd>
                    </div>
                    <div className="id-card-field">
                      <dt>Course</dt>
                      <dd>BS Computer Science</dd>
                    </div>
                    <div className="id-card-field">
                      <dt>Role</dt>
                      <dd>Student Developer</dd>
                    </div>
                    <div className="id-card-field">
                      <dt>Email</dt>
                      <dd>
                        <a href={`mailto:${emailAddress}`}>
                          {emailAddress}
                        </a>
                      </dd>
                    </div>
                    <div className="id-card-field">
                      <dt>GitHub</dt>
                      <dd>
                        <a
                          href={githubProfile}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Patpat-li
                        </a>
                      </dd>
                    </div>
                  </dl>

                  <div className="id-card-barcode-row" aria-hidden="true">
                    <span className="id-card-barcode" />
                    <span>MAKE WHILE LEARNING</span>
                  </div>
                </div>
              </section>

              <section
                className="id-card-face id-card-back"
                aria-label="Developer ID card back"
                aria-hidden={!isFlipped}
                inert={!isFlipped}
              >
                <div className="id-card-back-content">
                  <p className="id-card-back-kicker">A LITTLE ABOUT ME</p>
                  <h3>Learning one build at a time.</h3>
                  <p className="id-card-bio">
                    I’m a BS Computer Science student learning by building my first projects.
                    I like turning small ideas into something I can test and improve.
                  </p>

                  <div className="id-card-skill-groups">
                    <p className="id-card-back-kicker id-card-skills-label">
                      TECHNICAL SKILLS
                    </p>
                    <section className="id-card-skill-group" aria-label="Programming languages">
                      <h4>PROGRAMMING LANGUAGES</h4>
                      <ul className="id-card-skills">
                        {programmingLanguages.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="id-card-skill-group" aria-label="Technologies and tools">
                      <h4>TECHNOLOGIES &amp; TOOLS</h4>
                      <ul className="id-card-skills">
                        {technologiesAndTools.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <div className="id-card-digital-row">
                    <button
                      type="button"
                      className="id-card-digital-button"
                      aria-label="Copy GitHub profile link"
                      title="Copy GitHub profile link"
                      onClick={() => void copyToClipboard(githubProfile)}
                    >
                      <svg
                        className="id-card-digital-mark"
                        viewBox="0 0 36 36"
                        aria-hidden="true"
                      >
                        <path d="M2 2h12v12H2zM6 6h4v4H6zM22 2h12v12H22zM26 6h4v4h-4zM2 22h12v12H2zM6 26h4v4H6zM18 3h2v2h-2zM17 9h3v3h-3zM19 16h3v3h-3zM25 18h3v3h-3zM16 23h3v3h-3zM22 24h3v3h-3zM29 24h4v4h-4zM18 30h3v3h-3zM24 31h2v2h-2z" />
                      </svg>
                    </button>
                    <span className="id-card-digital-label">
                      QR PLACEHOLDER
                      <strong>Portfolio / GitHub</strong>
                    </span>
                    <span className="id-card-digital-glow" aria-hidden="true" />
                  </div>

                  <div className="id-card-back-links">
                    <p className="id-card-back-kicker">SOCIAL / PORTFOLIO</p>
                    <div className="id-card-actions">
                      <a href={`mailto:${emailAddress}`}>Email me</a>
                      <button
                        type="button"
                        onClick={() => void copyToClipboard(emailAddress)}
                      >
                        Copy email
                      </button>
                      <a
                        href={githubProfile}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                      <a href="#projects">Portfolio</a>
                    </div>
                    <p className="id-card-copy-notice" aria-live="polite" aria-atomic="true">
                      {copyNotice}
                    </p>
                  </div>
                </div>
              </section>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="id-card-flip-hint"
        aria-pressed={isFlipped}
        onClick={flipCard}
      >
        {isFlipped ? "Flip the card back" : "Tap the card to flip it"}
        <span aria-hidden="true"> ↻</span>
      </button>
    </div>
  );
}
