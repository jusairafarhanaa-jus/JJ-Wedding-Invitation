
import { useEffect, useState, useRef } from "react";
import "./App.css";

const petalAngles = Array.from({ length: 10 }, (_, index) => index * 36);

const seedDots = Array.from({ length: 16 }, (_, index) => {
  const angle = (index / 16) * Math.PI * 2;

  return {
    cx: Math.cos(angle) * 11,
    cy: Math.sin(angle) * 11,
  };
});

function FloralBloom({ className, x, y, scale = 1 }) {
  return (
    <g
      className={`floral-bloom ${className}`}
      transform={`translate(${x} ${y}) scale(${scale})`}
    >
      {petalAngles.map((angle, index) => (
        <path
          className={`petal ${index % 2 === 0 ? "petal-alt" : ""}`}
          d="M0 -7C-17 -21 -29 -40 -24 -58C-20 -77 -6 -91 8 -84C24 -76 31 -55 24 -37C18 -21 9 -11 0 -7Z"
          key={`outer-${angle}`}
          transform={`rotate(${angle})`}
        />
      ))}

      <g className="inner-petals" transform="scale(.62) rotate(18)">
        {petalAngles.map((angle) => (
          <path
            className="petal"
            d="M0 -5C-14 -16 -22 -31 -16 -45C-11 -57 -2 -64 8 -57C19 -49 23 -33 17 -20C12 -11 6 -7 0 -5Z"
            key={`inner-${angle}`}
            transform={`rotate(${angle})`}
          />
        ))}
      </g>

      {petalAngles.map((angle) => (
        <path
          className="petal-vein"
          d="M0 -13C-3 -29 -3 -46 0 -66"
          key={`vein-${angle}`}
          transform={`rotate(${angle})`}
        />
      ))}

      <circle className="flower-center" r="15" />

      {seedDots.map((seed, index) => (
        <circle
          className="seed"
          cx={seed.cx}
          cy={seed.cy}
          key={`seed-${index}`}
          r="1.7"
        />
      ))}

      <circle className="seed-center" r="3" />
    </g>
  );
}

function FloralCorner({ className = "", reverse = false, tone = "gold" }) {
  return (
    <svg
      className={`floral-corner ${reverse ? "floral-reverse" : ""} floral-${tone} ${className}`}
      viewBox="0 0 280 280"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="floral-stem"
        d="M8 273C57 236 84 199 113 154C142 108 176 69 271 11"
      />
      <path
        className="floral-stem"
        d="M63 231C40 213 25 189 18 158M137 124C131 98 140 74 159 52M203 74C210 52 228 33 252 22"
      />

      <path
        className="floral-leaf"
        d="M41 249C15 226 13 196 28 173C54 189 61 219 41 249Z"
      />
      <path className="leaf-vein" d="M22 182C30 207 37 227 41 249" />

      <path
        className="floral-leaf"
        d="M54 227C82 232 105 219 118 196C91 187 69 199 54 227Z"
      />
      <path className="leaf-vein" d="M111 199C88 210 70 219 54 227" />

      <path
        className="floral-leaf"
        d="M96 181C72 159 70 130 82 106C109 124 115 154 96 181Z"
      />
      <path className="leaf-vein" d="M82 112C89 137 93 159 96 181" />

      <path
        className="floral-leaf"
        d="M114 159C141 164 163 151 176 129C149 121 128 133 114 159Z"
      />
      <path className="leaf-vein" d="M169 132C150 144 132 153 114 159" />

      <path
        className="floral-leaf"
        d="M151 111C129 91 127 64 139 42C164 59 170 87 151 111Z"
      />
      <path className="leaf-vein" d="M140 47C146 70 149 91 151 111" />

      <path
        className="floral-leaf"
        d="M174 87C199 91 220 79 232 58C207 50 187 62 174 87Z"
      />
      <path className="leaf-vein" d="M226 61C207 72 190 81 174 87" />

      <FloralBloom className="floral-bloom-wine" x={59} y={218} scale={0.9} />
      <FloralBloom className="floral-bloom-blush" x={157} y={130} scale={0.68} />
      <FloralBloom
        className="floral-bloom-wine floral-bloom-small"
        x={236}
        y={44}
        scale={0.38}
      />

      <g className="floral-buds">
        <circle cx="18" cy="158" r="4" />
        <circle cx="10" cy="148" r="2.5" />
        <circle cx="26" cy="145" r="2.8" />
        <circle cx="252" cy="22" r="4" />
        <circle cx="246" cy="12" r="2.5" />
        <circle cx="263" cy="10" r="2.8" />
      </g>
    </svg>
  );
}

function FloralEmblem({ className = "" }) {
  return (
    <svg
      className={`floral-emblem ${className}`}
      viewBox="0 0 56 56"
      aria-hidden="true"
      focusable="false"
    >
      <FloralBloom className="floral-bloom-wine" x={28} y={28} scale={0.25} />
    </svg>
  );
}

/* FLOWER INTRO */

function FlowerIntro({ onContinue, isLeaving }) {
  return (
    <section
      className={`flower-intro ${isLeaving ? "flower-intro-leaving" : ""}`}
    >
      <div className="flower-intro-content">
        <p className="flower-intro-top">With Love, just for you!</p>

        <div className="opening-flower">
          <svg viewBox="0 0 300 300" className="opening-flower-svg">
            <defs>
              <radialGradient id="flowerPetal" cx="50%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#9A6570" />
                <stop offset="100%" stopColor="#542B35" />
              </radialGradient>
            </defs>

            <g className="blooming-petals">
              {Array.from({ length: 10 }, (_, index) => (
                <g key={index} transform={`rotate(${index * 36} 150 150)`}>
                  <path
                    className="opening-petal"
                    d="M150 151 C105 115 92 69 121 43 C143 22 164 43 169 72 C175 104 163 133 150 151Z"
                    fill="url(#flowerPetal)"
                  />
                </g>
              ))}
            </g>

            <g className="blooming-inner">
              {Array.from({ length: 8 }, (_, index) => (
                <g key={index} transform={`rotate(${index * 45} 150 150)`}>
                  <path
                    className="opening-inner-petal"
                    d="M150 151 C121 126 121 91 143 77 C163 65 177 92 170 119 C166 134 157 145 150 151Z"
                    fill="#B98A8D"
                  />
                </g>
              ))}
            </g>

            <circle cx="150" cy="150" r="19" fill="#A38B70" />
            <circle cx="150" cy="150" r="8" fill="#D8C8B2" />
          </svg>
        </div>

        <p className="flower-welcome">A beautiful beginning</p>

        <h1 className="flower-intro-title">
          Welcome to
          <br />
          our celebration
        </h1>

        <div className="flower-intro-line"></div>

        <p className="flower-intro-names">Jumana Zahra & Junaid</p>

        <button className="flower-continue" onClick={onContinue}>
          Continue <span>→</span>
        </button>

        <p className="flower-intro-date">10 · 01 · 2027</p>
      </div>
    </section>
  );
}

/* BACK TO TOP BUTTON */

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}

/* RSVP SECTION */

function RSVPSection() {
  const phoneNumber = "917510524175";

  const attendanceMessage = encodeURIComponent(
    "Assalamu Alaikum! I would like to confirm my attendance at the wedding reception of Jumana Zahra & Junaid on 10 January 2027."
  );

  const wishesMessage = encodeURIComponent(
    "Assalamu Alaikum! Sending my heartfelt wishes and duas to Jumana Zahra & Junaid. May Allah bless their journey together."
  );

  return (
    <section className="rsvp-section section">
      <p className="small-heading">KINDLY RESPOND</p>

      <h2>Will You Join Us?</h2>

      <p className="rsvp-description">
        Your presence would mean so much to us. Kindly let us know if you can
        join the celebration.
      </p>

      <div className="rsvp-buttons">
        <a
          className="rsvp-button"
          href={`https://wa.me/${phoneNumber}?text=${attendanceMessage}`}
          target="_blank"
          rel="noreferrer"
        >
          Confirm Attendance
        </a>

        <a
          className="rsvp-button rsvp-wishes"
          href={`https://wa.me/${phoneNumber}?text=${wishesMessage}`}
          target="_blank"
          rel="noreferrer"
        >
          Send Wishes
        </a>
      </div>
    </section>
  );
}

/* MAIN APP */

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const handleContinue = () => {
    if (isTransitioning) return;

    setIsTransitioning(true);

    window.setTimeout(() => {
      setIntroComplete(true);
    }, 700);
  };

  const handleOpenInvitation = async () => {
    setOpened(true);

    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      console.log("Autoplay was blocked. Use the music button.");
    }
  };

  /* COUNTDOWN */

  useEffect(() => {
    const targetDate = new Date("2027-01-10T00:00:00+05:30");

    const updateCountdown = () => {
      const difference = targetDate.getTime() - Date.now();

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="website">
      <audio
        ref={audioRef}
        src="/invitation-music.mp3"
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {!introComplete ? (
        <FlowerIntro
          onContinue={handleContinue}
          isLeaving={isTransitioning}
        />
      ) : !opened ? (
        /* OPENING COVER */

        <section className="opening">
          <div className="envelope">
            <FloralCorner className="envelope-floral envelope-floral-top" />
            <FloralCorner
              className="envelope-floral envelope-floral-bottom"
              reverse
            />

            <p className="bismillah">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <p className="small-heading">A CELEBRATION OF LOVE</p>

            <h1 className="initials">J & J</h1>

            <p className="opening-names">
              Jumana Zahra <span>&</span> Junaid
            </p>

            <div className="gold-line"></div>

            <p className="opening-message">Together with our families</p>

            <button className="open-button" onClick={handleOpenInvitation}>
              Open Invitation <span>✧</span>
            </button>

            <p className="tap-text">A special celebration awaits</p>
          </div>
        </section>
      ) : (
        /* MAIN INVITATION */

        <div className="invitation">
          {/* HERO */}

          <section className="hero">
            <FloralCorner className="hero-floral hero-floral-left" />
            <FloralCorner
              className="hero-floral hero-floral-right"
              reverse
            />

            <div className="hero-ornament">✧</div>

            <p className="bismillah">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <p className="small-heading">WITH THE BLESSINGS OF ALLAH</p>

            <p className="arabic-names">جمانة زهرة & جنيد</p>

            <h1>
              Jumana Zahra
              <span>&</span>
              Junaid
            </h1>

            <div className="gold-line"></div>

            <p className="hero-description">
              Together with their families, we warmly invite you to celebrate
              the joy of their union.
            </p>

            <p className="reception-heading">THE NIKKAH RECEPTION</p>

            <p className="hero-date">10 · 01 · 2027</p>

            <p className="hero-day">SUNDAY</p>

            <div className="hero-ornament bottom-ornament">
              <FloralEmblem />
            </div>
          </section>

          {/* FAMILY */}

          <section className="families section">
            <FloralCorner
              className="section-floral section-floral-left"
              tone="sage"
            />
            <FloralCorner
              className="section-floral section-floral-right"
              reverse
              tone="sage"
            />

            <p className="small-heading">WITH LOVE AND BLESSINGS</p>

            <h2>Together with their families</h2>

            <div className="family-grid">
              <div className="family-card">
                <p className="family-label">BRIDE'S FAMILY</p>
                <h3>
                  Mr. & Mrs.
                  <br />
                  Nizar Saquafi
                </h3>
              </div>

              <div className="family-divider">
                <FloralEmblem />
              </div>

              <div className="family-card">
                <p className="family-label">GROOM'S FAMILY</p>
                <h3>
                  Mr. & Mrs.
                  <br />
                  Ubaid Saquafi
                </h3>
              </div>
            </div>
          </section>

          {/* DATE */}

          <section className="date-section section">
            <FloralCorner
              className="date-floral date-floral-left"
              tone="cream"
            />
            <FloralCorner
              className="date-floral date-floral-right"
              reverse
              tone="cream"
            />

            <div className="botanical-divider" aria-hidden="true">
              <span></span>
              <b>❧</b>
              <span></span>
            </div>

            <p className="small-heading">A DAY TO REMEMBER</p>

            <h2>Save the Date</h2>

            <div className="date-number">10</div>

            <p className="date-month">JANUARY 2027</p>
            <p className="date-day">SUNDAY</p>

            <div className="gold-line"></div>

            <p className="date-description">
              A beautiful beginning,
              <br />
              a lifetime of togetherness.
            </p>
          </section>

          {/* EVENT DETAILS */}

          <section className="details section">
            <FloralCorner className="details-floral details-floral-left" />
            <FloralCorner
              className="details-floral details-floral-right"
              reverse
            />

            <div className="floral-crown">
              <FloralEmblem />
            </div>

            <p className="small-heading">YOUR PRESENCE WOULD MEAN SO MUCH!</p>

            <h2>The Celebration</h2>

            <div className="details-container">
              <div className="detail-card">
                <span className="detail-icon">✧</span>
                <p className="detail-label">DATE</p>
                <h3>Sunday 10 January, 2027</h3>
              </div>

              <div className="detail-card">
                <span className="detail-icon">◷</span>
                <p className="detail-label">TIME</p>
                <h3>Following Duhr Prayer</h3>
              </div>

              <div className="detail-card">
                <span className="detail-icon">⌂</span>
                <p className="detail-label">VENUE</p>
                <h3>Bride's Residence</h3>
              </div>

              <div className="detail-card">
                <span className="detail-icon">✧</span>
                <p className="detail-label">LOCATION</p>
                <h3>Find Us Here!</h3>

                <a
                  className="location-button"
                  href="https://maps.app.goo.gl/EVhrjcWP8ohKKMGr6"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Location ↗
                </a>
              </div>

              <div className="detail-card contact-card">
                <span className="detail-icon">☎</span>
                <p className="detail-label">CONTACT</p>

                <h3>
                  <a href="tel:+917510524175" className="contact-number">
                    +91 75105 24175
                  </a>
                </h3>

                <p className="contact-description">
                  Feel free to reach out!
                </p>
              </div>
            </div>
          </section>

          {/* COUNTDOWN */}

          <section className="countdown-section section">
            <FloralCorner
              className="countdown-floral countdown-floral-left"
            />
            <FloralCorner
              className="countdown-floral countdown-floral-right"
              reverse
            />

            <p className="small-heading">THE MOMENT IS APPROACHING</p>

            <h2>Counting the Moments</h2>

            <p className="countdown-description">
              Until the celebration begins
            </p>

            <div className="countdown">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div className="count-box" key={unit}>
                  <span>{String(value).padStart(2, "0")}</span>
                  <p>{unit}</p>
                </div>
              ))}
            </div>
          </section>

          {/* RSVP */}

          <RSVPSection />

          {/* FOOTER */}

          <footer className="footer">
            <FloralCorner
              className="footer-floral footer-floral-left"
              tone="cream"
            />
            <FloralCorner
              className="footer-floral footer-floral-right"
              reverse
              tone="cream"
            />

            <div className="footer-content">
              <p className="small-heading">WITH LOVE</p>

              <h2>J & J</h2>

              <p className="footer-description">
                Your presence and duas will make our celebration even more
                special.
              </p>

              <div className="gold-line"></div>

              <p className="dua">
                بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
                وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
              </p>

              <p className="footer-date">10 · 01 · 2027</p>

              <p className="copyright">MADE WITH LOVE · J & J</p>
            </div>
          </footer>

          {/* MUSIC BUTTON */}

          <button
            className="music-button"
            onClick={() => {
              if (audioRef.current?.paused) {
                audioRef.current
                  .play()
                  .then(() => setIsPlaying(true))
                  .catch((error) => console.log(error));
              } else if (audioRef.current) {
                audioRef.current.pause();
                setIsPlaying(false);
              }
            }}
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? "Ⅱ" : "♫"}
          </button>

          <BackToTopButton />
        </div>
      )}
    </main>
  );
}

export default App;
