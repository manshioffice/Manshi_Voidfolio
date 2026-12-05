import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, TouchEvent } from "react";
import { projectAssets } from "./data/assets";
import { content } from "./data/content";

type Room = {
  slug: string;
  title: string;
  description: string;
  palette: string[];
};

const roomCopy: Room[] = [
  {
    slug: "intro",
    title: "A World, Woven",
    description: content.tagline,
    palette: ["#FEFEFE", "#9A8CFC", "#3661FE", "#33D1F9", "#332B69"],
  },
  ...content.projects.map((project) => ({
    slug: project.slug,
    title: project.title.split(":")[0],
    description: project.pitch,
    palette: projectAssets[project.slug].palette,
  })),
];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const wrapIndex = (index: number) => ((index % roomCopy.length) + roomCopy.length) % roomCopy.length;

function RoomArtwork({ slug, preview = false }: { slug: string; preview?: boolean }) {
  return (
    <div className={preview ? "room-artwork room-artwork-preview" : "room-artwork"} aria-hidden="true">
      {(["bg", "mid", "fg"] as const).map((layer) => (
        <img
          key={layer}
          className={"art-layer art-" + layer}
          src={"/rooms/" + slug + "/" + layer + ".svg"}
          alt=""
          draggable={false}
        />
      ))}
    </div>
  );
}

function Portal({
  room,
  nextRoom,
  onEnter,
  disabled,
}: {
  room: Room;
  nextRoom: Room;
  onEnter: () => void;
  disabled: boolean;
}) {
  return (
    <button
      className={"room-portal portal-" + room.slug}
      type="button"
      aria-label={"Travel from " + room.title + " to " + nextRoom.title}
      onClick={onEnter}
      disabled={disabled}
    >
      <div className="portal-preview" aria-hidden="true">
        <RoomArtwork slug={nextRoom.slug} preview />
      </div>
      <img className="portal-ornament" src={"/rooms/" + room.slug + "/ornament.svg"} alt="" draggable={false} />
    </button>
  );
}

function App() {
  const [progress, setProgress] = useState(0);
  const [target, setTarget] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const soundtrackRef = useRef<HTMLAudioElement>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const touchStart = useRef<number | null>(null);
  const snapTimer = useRef<number | null>(null);
  const active = wrapIndex(Math.round(progress));
  const activeRoom = roomCopy[active];
  const activeProject = active > 0 ? content.projects[active - 1] : undefined;
  const gallery = activeProject ? projectAssets[activeProject.slug]?.images ?? [] : [];

  const moveTo = useCallback((next: number) => {
    targetRef.current = next;
    setTarget(next);
  }, []);
  const step = useCallback((amount: number) => moveTo(Math.round(targetRef.current) + amount), [moveTo]);
  const goToRoom = useCallback((index: number) => {
    const cycle = Math.round((targetRef.current - index) / roomCopy.length);
    moveTo(index + cycle * roomCopy.length);
  }, [moveTo]);
  const toggleSound = () => {
    const soundtrack = soundtrackRef.current;
    if (!soundtrack) return;
    if (soundtrack.paused) {
      void soundtrack.play().catch(() => setSoundOn(false));
    } else {
      soundtrack.pause();
    }
  };

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      progressRef.current = target;
      setProgress(target);
      return;
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const next = progressRef.current + (target - progressRef.current) * (1 - Math.exp(-dt / 145));
      if (Math.abs(target - next) < 0.001) {
        progressRef.current = target;
        setProgress(target);
        return;
      }
      progressRef.current = next;
      setProgress(next);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, reducedMotion]);

  useEffect(() => {
    const wheel = (event: WheelEvent) => {
      if (detailOpen || profileOpen || lightbox !== null || Math.abs(event.deltaY) < 2) return;
      event.preventDefault();
      moveTo(targetRef.current + clamp(event.deltaY / Math.max(innerHeight, 600), -0.34, 0.34));
      if (snapTimer.current !== null) clearTimeout(snapTimer.current);
      snapTimer.current = window.setTimeout(() => {
        moveTo(Math.round(targetRef.current));
        snapTimer.current = null;
      }, 160);
    };
    const key = (event: KeyboardEvent) => {
      if (lightbox !== null) {
        if (event.key === "Escape") setLightbox(null);
        if (event.key === "ArrowRight") setLightbox((lightbox + 1) % gallery.length);
        if (event.key === "ArrowLeft") setLightbox((lightbox - 1 + gallery.length) % gallery.length);
        return;
      }
      if (detailOpen) {
        if (event.key === "Escape") setDetailOpen(false);
        return;
      }
      if (profileOpen) {
        if (event.key === "Escape") setProfileOpen(false);
        return;
      }
      if (["ArrowDown", "PageDown"].includes(event.key)) {
        event.preventDefault();
        step(1);
      } else if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        step(-1);
      } else if (event.key === "Enter" && !(event.target instanceof HTMLElement && event.target.closest("button,a"))) {
        event.preventDefault();
        active === 0 ? step(1) : setDetailOpen(true);
      }
    };
    addEventListener("wheel", wheel, { passive: false });
    addEventListener("keydown", key);
    return () => {
      removeEventListener("wheel", wheel);
      removeEventListener("keydown", key);
    };
  }, [active, detailOpen, gallery.length, lightbox, moveTo, profileOpen, step]);

  useEffect(() => () => {
    if (snapTimer.current !== null) clearTimeout(snapTimer.current);
  }, []);

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStart.current = event.touches[0]?.clientY ?? null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStart.current === null) return;
    const delta = touchStart.current - (event.changedTouches[0]?.clientY ?? touchStart.current);
    if (Math.abs(delta) > 48) step(delta > 0 ? 1 : -1);
    touchStart.current = null;
  };
  const cycle = Math.floor(progress / roomCopy.length);
  const visible = roomCopy
    .flatMap((room, index) => [-1, 0, 1, 2].map((turn) => ({
      room,
      index,
      position: index + (cycle + turn) * roomCopy.length,
    })))
    .map(({ room, index, position }) => ({ room, index, position, d: position - progress }))
    .filter(({ d }) => d >= -1 && d <= 2);

  return (
    <main className={"portfolio " + (reducedMotion ? "reduced-motion" : "")} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <audio
        ref={soundtrackRef}
        src="/audio/portfolio-soundtrack.webm"
        preload="none"
        loop
        onPlay={() => setSoundOn(true)}
        onPause={() => setSoundOn(false)}
      />
      <div className="vignette" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#stage">manshi kholi<span> / textile design</span></a>
        <button className="profile-link" type="button" onClick={() => setProfileOpen(true)}>PROFILE</button>
      </header>
      <section className="stage" id="stage" aria-label="Portfolio rooms" aria-live="polite">
        <div className="room-world">
          {visible.map(({ room, index, position, d }) => {
            const scale = Math.pow(4, -d);
            const opacity = d > 1 ? clamp(1 - (d - 1) * 0.84, 0.08, 1) : d < -0.72 ? clamp(1 + d, 0, 1) : 1;
            const style = {
              "--scale": scale,
              "--opacity": opacity,
              "--z": d > 0.22 ? 1 : 2,
              "--room-bg": room.palette[0],
              "--room-ink": room.palette.at(-1),
            } as CSSProperties;
            return (
              <article
                key={room.slug + "-" + position}
                className={"room room-" + room.slug + (Math.abs(d) < 0.1 ? " is-centered" : "")}
                style={style}
                aria-hidden={Math.abs(d) >= 0.5}
              >
                <RoomArtwork slug={room.slug} />
                <Portal
                  room={room}
                  nextRoom={roomCopy[(index + 1) % roomCopy.length]}
                  onEnter={() => moveTo(position + 1)}
                  disabled={Math.abs(d) >= 0.5}
                />
              </article>
            );
          })}
        </div>
        <aside
          className="info-card"
          style={{ opacity: 0.4 + 0.6 * (1 - Math.min(1, Math.abs(target - progress) * 1.15)) }}
        >
          <p className="card-counter">{String(active + 1).padStart(2, "0")} / {String(roomCopy.length).padStart(2, "0")}</p>
          <h1>{activeRoom.title}</h1>
          <p className="card-description">{activeRoom.description}</p>
          <button
            className="enter-button"
            type="button"
            onClick={() => active === 0 ? step(1) : setDetailOpen(true)}
          >
            {active === 0 ? "EXPLORE PORTFOLIO" : "ENTER PROJECT"} <span>↗</span>
          </button>
          <p className="card-hint">scroll · ↑↓ · enter</p>
        </aside>
        <nav className="room-rail" aria-label="Room navigation">
          {roomCopy.map((room, index) => (
            <button
              key={room.slug}
              type="button"
              className={active === index ? "is-active" : ""}
              onClick={() => goToRoom(index)}
              aria-label={"Go to room " + (index + 1) + ": " + room.title}
              aria-current={active === index ? "step" : undefined}
            />
          ))}
        </nav>
        <button
          className="sound-toggle"
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Pause soundtrack" : "Play soundtrack"}
        >
          SOUND {soundOn ? "ON" : "OFF"}<span className={soundOn ? "sound-led on" : "sound-led"} />
        </button>
      </section>
      {detailOpen && activeProject && (
        <div className="detail-scrim" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setDetailOpen(false);
        }}>
          <section className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title">
            <button className="detail-close" onClick={() => setDetailOpen(false)} aria-label="Close">×</button>
            <p className="detail-kicker">{String(active).padStart(2, "0")} / {String(content.projects.length).padStart(2, "0")} · TEXTILE PROJECT</p>
            <h2 id="detail-title">{activeProject.title}</h2>
            <p className="detail-pitch">{activeProject.pitch}</p>
            <p className="detail-description">{activeProject.description}</p>
            {activeProject.role && <p className="detail-role"><b>ROLE</b> {activeProject.role}</p>}
            <h3>TECHNIQUES</h3>
            <p className="detail-techniques">{activeProject.techniques.join(" · ")}</p>
            <h3>GALLERY</h3>
            <div className="detail-gallery">
              {gallery.map((image, index) => (
                <button key={image.src} onClick={() => setLightbox(index)} aria-label={"View " + image.alt}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                  <span>{image.kind.replace("-", " ")}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
      {profileOpen && (
        <div className="detail-scrim" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setProfileOpen(false);
        }}>
          <section className="detail-panel profile-panel" role="dialog" aria-modal="true" aria-labelledby="profile-title">
            <button className="detail-close" onClick={() => setProfileOpen(false)} aria-label="Close profile">×</button>
            <p className="detail-kicker">TEXTILE DESIGN · NIFT DAMAN</p>
            <h2 id="profile-title">{content.name}</h2>
            <p className="detail-pitch">{content.tagline}</p>
            <p className="detail-description">{content.about}</p>
            <div className="profile-grid">
              <section>
                <h3>EDUCATION</h3>
                {content.education.map((item) => (
                  <p className="profile-item" key={item.institution}>
                    <strong>{item.institution}</strong><br />{item.program ? item.program + " · " : ""}{item.dates} · {item.location}
                  </p>
                ))}
              </section>
              <section>
                <h3>RECOGNITION</h3>
                {content.commendations.map((item) => (
                  <p className="profile-item" key={item.title + item.date}>
                    <strong>{item.date} · {item.title}</strong><br />{item.recognition}
                  </p>
                ))}
              </section>
              <section>
                <h3>SKILLS & LANGUAGES</h3>
                <p className="profile-item">{content.skills.join(" · ")}</p>
              </section>
              <section>
                <h3>CONTACT</h3>
                <p className="profile-item">
                  {content.contact.phone}<br />
                  <a href={"mailto:" + content.contact.email}>{content.contact.email}</a><br />
                  {content.contact.location}<br />
                  <a href={content.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a>
                </p>
              </section>
            </div>
            <a className="profile-download" href={content.portfolioDownload} download>DOWNLOAD PORTFOLIO PDF ↗</a>
          </section>
        </div>
      )}
      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="detail-close" onClick={() => setLightbox(null)} aria-label="Close image">×</button>
          <button className="lightbox-arrow left" aria-label="Previous" onClick={(event) => {
            event.stopPropagation();
            setLightbox((lightbox - 1 + gallery.length) % gallery.length);
          }}>←</button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={gallery[lightbox].src} alt={gallery[lightbox].alt} />
            <figcaption>{gallery[lightbox].alt} · {lightbox + 1} / {gallery.length}</figcaption>
          </figure>
          <button className="lightbox-arrow right" aria-label="Next" onClick={(event) => {
            event.stopPropagation();
            setLightbox((lightbox + 1) % gallery.length);
          }}>→</button>
        </div>
      )}
    </main>
  );
}

export default App;
