"use client";

import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";

type Moment = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imagePosition: string;
  className: string;
};

const initialStartDate = "2025-12-08";
const dateStorageKey = "kisah-kita-start-date";
const themeStorageKey = "kisah-kita-theme";

const moments: Moment[] = [
  {
    id: "awal",
    title: "Awal dari segalanya",
    eyebrow: "Sebuah permulaan",
    description:
      "Rasanya selalu ada yang istimewa dari awal cerita. Simpan di sini kenangan tentang hari ketika semuanya mulai terasa berbeda.",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
    imagePosition: "center 46%",
    className: "moment-card--tall",
  },
  {
    id: "favorit",
    title: "Momen favoritku",
    eyebrow: "Sederhana, tapi berarti",
    description:
      "Bukan selalu tentang tempat yang jauh. Kadang momen paling kita rindukan adalah tawa kecil dan waktu yang berjalan terlalu cepat.",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center 38%",
    className: "",
  },
  {
    id: "rumah",
    title: "Tempat ternyaman",
    eyebrow: "Ke mana pun, berdua",
    description:
      "Di antara ramainya dunia, selalu ada satu orang yang membuat semuanya terasa lebih tenang. Terima kasih sudah menjadi rumah.",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1000&q=85",
    imagePosition: "center 48%",
    className: "",
  },
];

const melody = [
  523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 659.25,
  783.99, 987.77, 880, 783.99, 659.25, 587.33,
];

function Icon({
  name,
  size = 18,
}: {
  name: "heart" | "sun" | "moon" | "music" | "pause" | "arrow" | "close" | "sparkle";
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "heart") {
    return (
      <svg {...common}>
        <path d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
      </svg>
    );
  }
  if (name === "sun") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    );
  }
  if (name === "moon") {
    return (
      <svg {...common}>
        <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
      </svg>
    );
  }
  if (name === "music") {
    return (
      <svg {...common}>
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    );
  }
  if (name === "pause") {
    return (
      <svg {...common}>
        <path d="M9 5v14M15 5v14" />
      </svg>
    );
  }
  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M7 17 17 7M7 7h10v10" />
      </svg>
    );
  }
  if (name === "close") {
    return (
      <svg {...common}>
        <path d="m18 6-12 12M6 6l12 12" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
    </svg>
  );
}

function getLocalDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = getLocalDate(value);
  const [year, month, day] = value.split("-").map(Number);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function formatDate(value: string) {
  if (!isValidDate(value)) return "Pilih tanggal kalian";
  return getLocalDate(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function playNote(context: AudioContext, frequency: number) {
  const oscillator = context.createOscillator();
  const volume = context.createGain();
  const start = context.currentTime;

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  volume.gain.setValueAtTime(0.0001, start);
  volume.gain.exponentialRampToValueAtTime(0.035, start + 0.035);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + 1.05);
  oscillator.connect(volume);
  volume.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + 1.08);
}

export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");
  const [startDate, setStartDate] = useState(initialStartDate);
  const [draftDate, setDraftDate] = useState(initialStartDate);
  const [editingDate, setEditingDate] = useState(false);
  const [dateMessage, setDateMessage] = useState("");
  const [themeMessage, setThemeMessage] = useState("");
  const [now, setNow] = useState<number | null>(null);
  const [selectedMoment, setSelectedMoment] = useState<Moment | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMessage, setMusicMessage] = useState("");
  const audioContext = useRef<AudioContext | null>(null);
  const musicTimer = useRef<number | null>(null);
  const melodyIndex = useRef(0);

  useEffect(() => {
    const restorePreferences = window.requestAnimationFrame(() => {
      try {
        const savedTheme = window.localStorage.getItem(themeStorageKey);
        if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
        const savedDate = window.localStorage.getItem(dateStorageKey);
        if (savedDate && isValidDate(savedDate)) {
          setStartDate(savedDate);
          setDraftDate(savedDate);
        }
      } catch (error) {
        console.error("Pengaturan kenangan tidak dapat dibaca.", error);
        setThemeMessage("Pengaturan belum bisa dimuat dari penyimpanan browser.");
      }
    });

    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.cancelAnimationFrame(restorePreferences);
      window.clearInterval(timer);
      if (musicTimer.current !== null) window.clearInterval(musicTimer.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!selectedMoment) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMoment(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedMoment]);

  const elapsedSeconds =
    now === null || !isValidDate(startDate)
      ? 0
      : Math.max(0, Math.floor((now - getLocalDate(startDate).getTime()) / 1000));
  const days = Math.floor(elapsedSeconds / 86_400);
  const hours = Math.floor((elapsedSeconds % 86_400) / 3_600);
  const minutes = Math.floor((elapsedSeconds % 3_600) / 60);
  const seconds = elapsedSeconds % 60;

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch (error) {
      console.error("Tema tidak dapat disimpan.", error);
      setThemeMessage("Tema mungkin tidak tersimpan setelah halaman ditutup.");
    }
  }

  async function toggleMusic() {
    setMusicMessage("");
    try {
      if (typeof window.AudioContext === "undefined") {
        setMusicMessage("Browser ini belum mendukung pemutar musik.");
        return;
      }

      const context = audioContext.current ?? new window.AudioContext();
      audioContext.current = context;

      if (musicPlaying) {
        if (musicTimer.current !== null) window.clearInterval(musicTimer.current);
        musicTimer.current = null;
        await context.suspend();
        setMusicPlaying(false);
        return;
      }

      await context.resume();
      if (context.state !== "running") {
        throw new Error("AudioContext tidak berhasil dijalankan.");
      }
      setMusicPlaying(true);

      const playNextNote = () => {
        const frequency = melody[melodyIndex.current % melody.length];
        melodyIndex.current += 1;
        playNote(context, frequency);
      };
      playNextNote();
      musicTimer.current = window.setInterval(playNextNote, 720);
    } catch (error) {
      console.error("Musik latar tidak dapat diputar.", error);
      if (musicTimer.current !== null) window.clearInterval(musicTimer.current);
      musicTimer.current = null;
      setMusicPlaying(false);
      setMusicMessage("Musik belum bisa diputar. Coba tekan tombolnya lagi.");
    }
  }

  function saveStartDate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidDate(draftDate) || getLocalDate(draftDate).getTime() > Date.now()) {
      setDateMessage("Pilih tanggal yang valid dan tidak melewati hari ini.");
      return;
    }

    setStartDate(draftDate);
    setDateMessage("");
    setEditingDate(false);
    try {
      window.localStorage.setItem(dateStorageKey, draftDate);
    } catch (error) {
      console.error("Tanggal kenangan tidak dapat disimpan.", error);
      setDateMessage("Tanggal berubah, tetapi belum bisa disimpan di browser ini.");
    }
  }

  const hearts = Array.from({ length: 22 }, (_, index) => (
    <span
      className="falling-heart"
      key={index}
      style={
        {
          "--heart-left": `${(index * 47 + 13) % 100}%`,
          "--heart-delay": `${(index % 8) * -1.7}s`,
          "--heart-duration": `${9 + (index % 6) * 1.4}s`,
          "--heart-size": `${9 + (index % 4) * 4}px`,
          "--heart-opacity": `${0.2 + (index % 4) * 0.08}`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      ♥
    </span>
  ));

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Kembali ke beranda">
          <span className="wordmark-icon">
            <Icon name="heart" size={17} />
          </span>
          <span>kisah kita</span>
          <span className="wordmark-period">.</span>
        </a>

        <nav className="main-nav" aria-label="Navigasi utama">
          <a href="#timer">Waktu kita</a>
          <a href="#moments">Kenangan</a>
          <a href="#letter">Surat kecil</a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Aktifkan mode ${theme === "light" ? "gelap" : "terang"}`}
            title={`Mode ${theme === "light" ? "gelap" : "terang"}`}
          >
            <Icon name={theme === "light" ? "moon" : "sun"} />
          </button>
          <button
            className={`music-button${musicPlaying ? " is-playing" : ""}`}
            type="button"
            onClick={toggleMusic}
            aria-pressed={musicPlaying}
          >
            <span className="music-button-icon">
              <Icon name={musicPlaying ? "pause" : "music"} size={16} />
            </span>
            <span>{musicPlaying ? "Jeda musik" : "Putar musik"}</span>
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grain" aria-hidden="true" />
        <div className="heart-rain" aria-hidden="true">
          {hearts}
        </div>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              <Icon name="sparkle" size={15} />
              <span>sebuah cerita yang terus tumbuh</span>
            </div>
            <h1>
              Satu tahun,
              <br />
              <span>sejuta alasan</span>
              <br />
              untuk memilihmu.
            </h1>
            <p className="hero-description">
              Untuk semua tawa, cerita kecil, dan hari-hari yang terasa lebih
              indah karena dijalani bersamamu.
            </p>
            <div className="hero-links">
              <a className="primary-link" href="#moments">
                Jelajahi cerita kita <Icon name="arrow" size={16} />
              </a>
              <a className="text-link" href="#timer">
                <span className="tiny-heart">♥</span> sejak hari pertama
              </a>
            </div>
            <div className="hero-signature">
              <span className="signature-rule" />
              <span>dibuat dengan seluruh rasa sayang</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
            <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
            <div
              className="hero-photo"
              role="img"
              aria-label="Ilustrasi pasangan menikmati waktu bersama"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, transparent 53%, rgba(35, 18, 19, .45)), url('https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=90')",
              }}
            >
              <div className="photo-caption">
                <span className="photo-caption-label">hal favoritku</span>
                <span>adalah kamu, selalu.</span>
              </div>
            </div>
            <div className="photo-stamp" aria-hidden="true">
              <Icon name="heart" size={19} />
              <span>365</span>
              <small>hari bersama</small>
            </div>
            <div className="photo-flower" aria-hidden="true">
              ✿
            </div>
            <div className="hero-note">
              <span className="hero-note-heart">♥</span>
              <span>to my favorite person</span>
            </div>
          </div>
        </div>
        <a href="#timer" className="scroll-cue" aria-label="Gulir ke waktu kita">
          <span />
        </a>
      </section>

      <div className="ribbon" aria-label="Selalu bersama">
        <div className="ribbon-track" aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => (
            <span className="ribbon-copy" key={index}>
              ALWAYS, IN ALL WAYS <i>♥</i> ALWAYS, IN ALL WAYS <i>♥</i>
            </span>
          ))}
        </div>
      </div>

      <section className="timer-section section-wrap" id="timer">
        <div className="section-heading">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            waktu yang kita punya
          </span>
          <h2>
            Setiap detik,
            <br />
            <em>selalu berarti.</em>
          </h2>
          <p>
            Waktu berjalan, tapi rasa syukurku punya satu alasan yang sama:
            kita.
          </p>
        </div>

        <div className="timer-card">
          <div className="timer-card-top">
            <div>
              <span className="timer-kicker">KITA BERSAMA SEJAK</span>
              <div className="date-display">{formatDate(startDate)}</div>
            </div>
            <button
              className="date-edit-button"
              type="button"
              onClick={() => {
                setDraftDate(startDate);
                setDateMessage("");
                setEditingDate(!editingDate);
              }}
            >
              {editingDate ? "Tutup" : "Atur tanggal"}
            </button>
          </div>

          {editingDate && (
            <form className="date-form" onSubmit={saveStartDate}>
              <label htmlFor="start-date">Tanggal jadian kalian</label>
              <div className="date-form-controls">
                <input
                  id="start-date"
                  type="date"
                  value={draftDate}
                  max={toDateInputValue(new Date())}
                  onChange={(event) => setDraftDate(event.target.value)}
                  required
                />
                <button className="date-save-button" type="submit">
                  Simpan tanggal
                </button>
              </div>
              {dateMessage && (
                <p className="form-message" role="status">
                  {dateMessage}
                </p>
              )}
            </form>
          )}

          <div className="timer-digits" aria-label="Lama hubungan">
            <div className="timer-unit timer-unit--days">
              <span className="timer-number">{days.toLocaleString("id-ID")}</span>
              <span className="timer-label">hari</span>
            </div>
            <span className="timer-colon" aria-hidden="true">
              ·
            </span>
            <div className="timer-unit">
              <span className="timer-number">{String(hours).padStart(2, "0")}</span>
              <span className="timer-label">jam</span>
            </div>
            <span className="timer-colon" aria-hidden="true">
              ·
            </span>
            <div className="timer-unit">
              <span className="timer-number">{String(minutes).padStart(2, "0")}</span>
              <span className="timer-label">menit</span>
            </div>
            <span className="timer-colon" aria-hidden="true">
              ·
            </span>
            <div className="timer-unit">
              <span className="timer-number">{String(seconds).padStart(2, "0")}</span>
              <span className="timer-label">detik</span>
            </div>
          </div>
          <div className="timer-bottom">
            <span>
              <Icon name="heart" size={15} /> dan masih terus bertambah
            </span>
            <span className="timer-sparkle">✳</span>
          </div>
        </div>
      </section>

      <section className="moments-section" id="moments">
        <div className="section-wrap">
          <div className="moments-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                potongan cerita kita
              </span>
              <h2>
                Hal-hal kecil
                <br />
                <em>yang ingin kusimpan.</em>
              </h2>
            </div>
            <p className="moments-intro">
              Beberapa momen mungkin sederhana. Tapi kalau bersamamu, semuanya
              punya tempat tersendiri di hatiku.
              <span className="sample-note">
                Foto dan cerita ini contoh—ganti dengan kenangan kalian sendiri.
              </span>
            </p>
          </div>

          <div className="moments-grid">
            {moments.map((moment, index) => (
              <button
                className={`moment-card ${moment.className}`}
                key={moment.id}
                type="button"
                onClick={() => setSelectedMoment(moment)}
                aria-label={`Buka cerita: ${moment.title}`}
              >
                <span
                  className="moment-image"
                  role="img"
                  aria-label={moment.title}
                  style={{
                    backgroundImage: `linear-gradient(180deg, transparent 40%, rgba(27, 16, 16, .7)), url('${moment.image}')`,
                    backgroundPosition: moment.imagePosition,
                  }}
                />
                <span className="moment-number">0{index + 1}</span>
                <span className="moment-content">
                  <span className="moment-eyebrow">{moment.eyebrow}</span>
                  <span className="moment-title">{moment.title}</span>
                </span>
                <span className="moment-open" aria-hidden="true">
                  <Icon name="arrow" size={17} />
                </span>
              </button>
            ))}
          </div>
          <div className="gallery-caption">
            <span>✳</span> tekan foto untuk membaca ceritanya
          </div>
        </div>
      </section>

      <section className="letter-section section-wrap" id="letter">
        <div className="letter-sparkle" aria-hidden="true">
          ✳
        </div>
        <div className="letter-card">
          <div className="letter-stamp">
            <Icon name="heart" size={22} />
          </div>
          <span className="eyebrow">catatan kecil untukmu</span>
          <h2>
            Kalau bisa memilih
            <br />
            <em>lagi dan lagi,</em>
            <br />
            jawabanku tetap kamu.
          </h2>
          <p>
            Terima kasih sudah hadir, bertahan, dan membuat hari-hari biasa
            terasa istimewa. Ini baru satu bab kecil—aku masih ingin menulis
            banyak cerita bersamamu.
          </p>
          <div className="letter-signoff">
            <span>dengan seluruh cinta,</span>
            <span className="signoff-name">aku <span>♥</span></span>
          </div>
          <span className="letter-decoration letter-decoration--one" aria-hidden="true">
            ✳
          </span>
          <span className="letter-decoration letter-decoration--two" aria-hidden="true">
            ✿
          </span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-icon">
            <Icon name="heart" size={16} />
          </span>
          <span>kisah kita</span>
          <span className="wordmark-period">.</span>
        </a>
        <span className="footer-message">dibuat untuk satu orang paling istimewa</span>
        <span className="footer-year">selamanya, amin <b>♥</b></span>
      </footer>

      {(musicMessage || themeMessage) && (
        <div className="site-status" role="status">
          {musicMessage || themeMessage}
        </div>
      )}

      {selectedMoment && (
        <div
          className="story-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedMoment(null);
          }}
        >
          <section
            className="story-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-title"
          >
            <button
              className="icon-button story-close"
              type="button"
              aria-label="Tutup cerita"
              onClick={() => setSelectedMoment(null)}
            >
              <Icon name="close" />
            </button>
            <div
              className="story-image"
              role="img"
              aria-label={selectedMoment.title}
              style={{
                backgroundImage: `url('${selectedMoment.image}')`,
                backgroundPosition: selectedMoment.imagePosition,
              }}
            />
            <div className="story-copy">
              <span className="eyebrow">
                <span className="eyebrow-line" />
                {selectedMoment.eyebrow}
              </span>
              <h2 id="story-title">{selectedMoment.title}</h2>
              <p>{selectedMoment.description}</p>
              <span className="story-signature">satu dari banyak alasan untuk mencintaimu ♥</span>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
