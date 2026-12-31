    import { useEffect } from "react";
    import { Link } from "react-router-dom";

    const technologies = [
        { name: "Electron", img: "./assets/languages/electron.png", desc: "Desktop app foundation" },
        { name: "Node.js", img: "./assets/languages/nodejs.png", desc: "Runtime environment" },
        { name: "yt-dlp", img: "./assets/languages/ytDlp.png", desc: "Media extraction" },
        { name: "FFmpeg", img: "./assets/languages/ffmpeg.png", desc: "Media processing" },
        { name: "JavaScript", img: "./assets/languages/js.png", desc: "Application logic" },
        { name: "Express", img: "./assets/languages/express.svg", desc: "Internal API", invert: true },
    ];

    const principles = [
        {
            title: "No ads or upsells",
            description: "The app should help you download media, not get in the way.",
        },
        {
            title: "Open source",
            description: "The code is public on GitHub. You can inspect it, report a problem, or contribute.",
        },
        {
            title: "User-first",
            description: "Freedom Loader is built around your feedback. Want a new feature? Just ask.",
        },
    ];

    export default function About() {
        useEffect(() => {
            document.title = "About — Freedom Loader";
        }, []);

        return (
            <>
                <style>{`
                
                    footer{
                        margin-top: 0px !important;
                    }
                    
                    .about-page {
                        --about-accent: var(--accent-primary);
                        color: var(--text-primary);
                        background: var(--bg-primary);
                    }
    
                    .about-container {
                        width: min(1080px, calc(100% - 48px));
                        margin: 0 auto;
                    }
    
                    .about-hero {
                        padding: clamp(72px, 10vw, 118px) 0 78px;
                        background: var(--bg-primary);
                        text-align: center;
                    }
    
                    .about-eyebrow {
                        margin: 0 0 16px;
                        color: var(--about-accent);
                        font-size: 0.98rem;
                        font-weight: 700;
                        letter-spacing: 0;
                    }
    
                    .about-hero h1 {
                        max-width: 800px;
                        margin: 0 auto;
                        font-size: clamp(2.8rem, 7vw, 5.4rem);
                        letter-spacing: 0;
                        line-height: 1.12;
                    }
    
                    .about-hero h1 span {
                        color: var(--about-accent);
                    }
    
                    .about-hero > .about-container > p:last-child {
                        max-width: 650px;
                        margin: 24px auto 0;
                        color: var(--text-secondary);
                        font-size: clamp(1.05rem, 2vw, 1.2rem);
                        line-height: 1.8;
                    }
    
                    .about-story {
                        padding: 76px 0 92px;
                        border-top: 1px solid var(--border-color);
                    }
    
                    .about-story-grid {
                        display: grid;
                        grid-template-columns: 0.8fr 1.2fr;
                        gap: clamp(36px, 8vw, 100px);
                    }
    
                    .about-story h2,
                    .about-values h2,
                    .about-tech h2,
                    .about-support h2 {
                        margin: 0;
                        font-size: clamp(2rem, 4vw, 3.2rem);
                        letter-spacing: 0;
                        line-height: 1.2;
                    }
    
                    .about-story-copy p {
                        margin: 0 0 18px;
                        color: var(--text-secondary);
                        line-height: 1.85;
                    }
    
                    .about-story-copy p:last-child {
                        margin-bottom: 0;
                    }
    
                    .about-inline-link {
                        color: var(--about-accent);
                        font-weight: 600;
                        text-decoration: none;
                    }
    
                    .about-inline-link:hover {
                        text-decoration: underline;
                        text-underline-offset: 4px;
                    }
    
                    .about-values {
                        padding: 84px 0 96px;
                        border-top: 1px solid var(--border-color);
                        background: var(--bg-secondary);
                    }
    
                    .about-section-heading {
                        max-width: 650px;
                        margin-bottom: 40px;
                    }
    
                    .about-section-heading .about-eyebrow {
                        margin-bottom: 14px;
                    }
    
                    .about-section-heading > p:last-child {
                        margin: 15px 0 0;
                        color: var(--text-secondary);
                        line-height: 1.8;
                    }
    
                    .about-value-grid {
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                        gap: 16px;
                    }
    
                    .about-value-card {
                        padding: 26px;
                        border: 1px solid var(--border-color);
                        border-radius: 18px;
                        background: var(--card-bg);
                    }
    
                    .about-value-number {
                        color: var(--about-accent);
                        font-size: 0.82rem;
                        font-weight: 700;
                        letter-spacing: 0.04em;
                    }
    
                    .about-value-card h3 {
                        margin: 0 0 10px;
                        font-size: 1.12rem;
                    }
    
                    .about-value-card p {
                        margin: 0;
                        color: var(--text-secondary);
                        font-size: 0.92rem;
                        line-height: 1.75;
                    }
    
                    .about-tech {
                        padding: 84px 0 96px;
                        border-top: 1px solid var(--border-color);
                    }
    
                    .about-tech-grid {
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                        gap: 12px;
                    }
    
                    .about-tech-card {
                        display: flex;
                        min-height: 88px;
                        align-items: center;
                        gap: 16px;
                        padding: 16px 18px;
                        border: 1px solid var(--border-color);
                        border-radius: 15px;
                        background: var(--card-bg);
                    }
    
                    .about-tech-card img {
                        width: 42px;
                        height: 42px;
                        flex: 0 0 42px;
                        object-fit: contain;
                    }
    
                    .about-tech-card img.invert-dark {
                        filter: invert(1);
                    }
    
                    :root.light-theme .about-tech-card img.invert-dark {
                        filter: none;
                    }
    
                    .about-tech-card strong,
                    .about-tech-card span {
                        display: block;
                    }
    
                    .about-tech-card strong {
                        font-size: 0.95rem;
                    }
    
                    .about-tech-card span {
                        margin-top: 4px;
                        color: var(--text-secondary);
                        font-size: 0.8rem;
                    }
    
                    .about-support {
                        padding: 76px 0;
                        border-top: 1px solid var(--border-color);
                        background: var(--bg-secondary);
                    }
    
                    .about-support-inner {
                        display: grid;
                        grid-template-columns: minmax(0, 1fr) auto;
                        align-items: center;
                        gap: 40px;
                        padding: clamp(28px, 5vw, 52px);
                        border: 1px solid var(--border-color);
                        border-radius: 12px;
                        background: var(--bg-primary);
                        box-shadow: var(--shadow);
                    }
    
                    .about-support-copy {
                        max-width: 650px;
                    }
    
                    .about-support-copy .about-eyebrow {
                        margin-bottom: 12px;
                    }
    
                    .about-support h2 {
                        font-size: clamp(2rem, 3.8vw, 2.8rem);
                    }
    
                    .about-support-copy > p:last-child {
                        margin: 12px 0 0;
                        color: var(--text-secondary);
                        line-height: 1.75;
                    }
    
                    .about-support-actions {
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                        flex-shrink: 0;
                    }
    
                    .about-button {
                        display: inline-flex;
                        min-height: 48px;
                        align-items: center;
                        justify-content: center;
                        gap: 9px;
                        padding: 0 20px;
                        border: 1px solid var(--border-color);
                        border-radius: 8px;
                        color: var(--text-primary);
                        font-size: 0.92rem;
                        font-weight: 600;
                        text-decoration: none;
                        transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
                    }
    
                    .about-button:hover {
                        transform: translateY(-2px);
                        border-color: var(--about-accent);
                    }
    
                    .about-button.primary {
                        border-color: var(--about-accent);
                        background: var(--about-accent);
                        color: #fff;
                    }
    
                    .about-button.primary:hover {
                        border-color: var(--accent-hover);
                        background: var(--accent-hover);
                    }
    
                    .about-hero {
                        position: relative;
                        overflow: hidden;
                        padding: clamp(76px, 10vw, 124px) 0 86px;
                        background:
                            radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--about-accent) 13%, transparent), transparent 54%),
                            var(--bg-primary);
                        text-align: center;
                    }
    
                    .about-hero-grid {
                        position: relative;
                        display: block;
                    }
    
                    .about-hero .about-eyebrow {
                        display: inline-flex;
                        align-items: center;
                        gap: 9px;
                        margin: 0 0 24px;
                        padding: 8px 13px;
                        border: 1px solid color-mix(in srgb, var(--about-accent) 30%, var(--border-color));
                        border-radius: 999px;
                        background: color-mix(in srgb, var(--about-accent) 8%, var(--bg-primary));
                        font-size: 0.78rem;
                        font-weight: 600;
                        letter-spacing: 0.06em;
                        text-transform: uppercase;
                    }
    
                    .about-hero .about-eyebrow::before {
                        width: 7px;
                        height: 7px;
                        border-radius: 50%;
                        background: var(--about-accent);
                        content: "";
                    }
    
                    .about-hero h1 {
                        max-width: 900px;
                        margin: 0 auto;
                        font-size: clamp(3.2rem, 8vw, 6.4rem);
                        letter-spacing: -0.065em;
                        line-height: 0.99;
                    }
    
                    .about-hero-grid > div:first-child > p:last-child {
                        max-width: 620px;
                        margin: 26px auto 0;
                        color: var(--text-secondary);
                        font-size: clamp(1rem, 2vw, 1.12rem);
                        line-height: 1.8;
                    }
    
                    .about-hero-art {
                        display: flex;
                        max-width: 690px;
                        align-items: center;
                        gap: 20px;
                        margin: 54px auto 0;
                        padding: 18px 22px;
                        border: 1px solid var(--border-color);
                        border-radius: 16px;
                        background: color-mix(in srgb, var(--bg-secondary) 88%, transparent);
                        box-shadow: var(--shadow);
                        text-align: left;
                    }
    
                    .about-hero-art img {
                        display: block;
                        width: 74px;
                        height: 74px;
                        flex: 0 0 74px;
                        border-radius: 18px;
                        object-fit: contain;
                    }
    
                    .about-art-caption {
                        flex: 1;
                        color: var(--text-secondary);
                        font-size: 0.86rem;
                    }
    
                    .about-art-caption span {
                        display: block;
                        margin-top: 3px;
                    }
    
                    .about-art-caption strong {
                        display: block;
                        color: var(--text-primary);
                        font-size: 1rem;
                    }
    
                    .about-art-details {
                        display: flex;
                        flex-direction: column;
                        gap: 7px;
                        padding-left: 20px;
                        border-left: 1px solid var(--border-color);
                        color: var(--text-secondary);
                        font-size: 0.78rem;
                    }
    
                    .about-story h2,
                    .about-values h2,
                    .about-tech h2,
                    .about-support h2 {
                        letter-spacing: -0.04em;
                    }
    
                    .about-story {
                        padding-top: 82px;
                        padding-bottom: 96px;
                        background: var(--bg-secondary);
                    }
    
                    .about-story-grid {
                        align-items: start;
                        gap: clamp(36px, 8vw, 110px);
                    }
    
                    .about-story-copy {
                        max-width: 680px;
                        padding: 4px 0 4px 26px;
                        border-left: 2px solid color-mix(in srgb, var(--about-accent) 65%, var(--border-color));
                    }
    
                    .about-value-card {
                        border-radius: 10px;
                    }
    
                    .about-tech-card {
                        border-radius: 10px;
                    }
    
                    .about-support-inner {
                        border-radius: 10px;
                    }
    
                    .about-support-actions .about-button {
                        white-space: nowrap;
                    }
    
                    @media (max-width: 760px) {
                        .about-hero-art {
                            margin-top: 38px;
                        }
                    }
    
                    @media (max-width: 760px) {
                        .about-story-grid {
                            grid-template-columns: 1fr;
                            gap: 28px;
                        }
    
                        .about-value-grid,
                        .about-tech-grid {
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                        }
    
                        .about-support-inner {
                            align-items: flex-start;
                            grid-template-columns: 1fr;
                            gap: 24px;
                        }
    
                        .about-support-actions {
                            display: grid;
                            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
                        }
                    }
    
                    @media (max-width: 520px) {
                        .about-container {
                            width: min(100% - 32px, 480px);
                        }
    
                        .about-hero {
                            padding: 68px 0 62px;
                        }
    
                        .about-hero h1 {
                            font-size: clamp(2.8rem, 12vw, 4rem);
                        }
    
                        .about-hero-art {
                            flex-wrap: wrap;
                            justify-content: center;
                            gap: 14px;
                            margin-top: 32px;
                            padding: 16px;
                            text-align: center;
                        }
    
                        .about-art-caption {
                            flex: 1 1 calc(100% - 100px);
                            text-align: left;
                        }
    
                        .about-art-details {
                            width: 100%;
                            flex-direction: row;
                            justify-content: center;
                            flex-wrap: wrap;
                            padding: 12px 0 0;
                            border-top: 1px solid var(--border-color);
                            border-left: 0;
                        }
    
                        .about-story-copy {
                            padding-left: 18px;
                        }
    
                        .about-art-caption {
                            font-size: 0.85rem;
                        }
    
                        .about-story,
                        .about-values,
                        .about-tech,
                        .about-support {
                            padding: 62px 0;
                        }
    
                        .about-value-grid,
                        .about-tech-grid {
                            grid-template-columns: 1fr;
                        }
    
                        .about-support-actions {
                            grid-template-columns: 1fr;
                        }
    
                        .about-button {
                            width: 100%;
                        }
                    }
                `}</style>

                <main className="about-page">
                    <section className="about-hero">
                        <div className="about-container about-hero-grid">
                            <div>
                                <h1>Media downloads, <span>on your terms.</span></h1>
                                <p>
                                    Freedom Loader is a free, open-source desktop app for Windows and Linux,
                                    made to keep downloading media straightforward and in your hands.
                                </p>
                            </div>
                            <div className="about-hero-art">
                                <img
                                    src="./assets/icon/freedomLoader.png"
                                    alt="Freedom Loader app icon"
                                />
                                <div className="about-art-caption">
                                    <strong>Freedom Loader</strong>
                                    <span>Independent desktop software</span>
                                </div>
                                <div className="about-art-details" aria-label="Project details">
                                    <span>Windows &amp; Linux</span>
                                    <span>Free &amp; open source</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="about-story" id="story">
                        <div className="about-container about-story-grid">
                            <div>
                                <p className="about-eyebrow">01 / The story</p>
                                <h2>A downloader I wanted to use.</h2>
                            </div>
                            <div className="about-story-copy">
                                <p>
                                    I wanted a downloader that felt clear and useful, without ads or extra steps.
                                    So I started building one for myself and decided to share it.
                                </p>
                                <p>
                                    The project has grown since then, but that goal hasn’t changed. Read the{" "}
                                    <a className="about-inline-link" href="https://masteracnolo.github.io/Blog/pourquoi-freedom-loader/" target="_blank" rel="noopener noreferrer">full story</a>.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="about-values">
                        <div className="about-container">
                            <div className="about-section-heading">
                                <p className="about-eyebrow">What matters to me</p>
                                <h2>A few things I care about.</h2>
                                <p>These ideas guide the app and how I work on it.</p>
                            </div>
                            <div className="about-value-grid">
                                {principles.map((principle) => (
                                    <article className="about-value-card" key={principle.title}>
                                        <h3>{principle.title}</h3>
                                        <p>{principle.description}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="about-tech">
                        <div className="about-container">
                            <div className="about-section-heading">
                                <p className="about-eyebrow">Under the hood</p>
                                <h2>What it’s built with.</h2>
                                <p>These are the main tools behind the desktop app and its media workflow.</p>
                            </div>
                            <div className="about-tech-grid">
                                {technologies.map((technology) => (
                                    <div className="about-tech-card" key={technology.name}>
                                        <img
                                            src={technology.img}
                                            alt=""
                                            aria-hidden="true"
                                            className={technology.invert ? "invert-dark" : ""}
                                        />
                                        <div>
                                            <strong>{technology.name}</strong>
                                            <span>{technology.desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="about-support">
                        <div className="about-container about-support-inner">
                            <div className="about-support-copy">
                                <p className="about-eyebrow">Get involved</p>
                                <h2>Found a bug or have an idea?</h2>
                                <p>
                                    Open an issue or join the discussion on GitHub. Pull requests are welcome too.
                                </p>
                            </div>
                            <div className="about-support-actions">
                                <Link to="/download" className="about-button primary">
                                    Get Freedom Loader <i className="fas fa-download" aria-hidden="true"></i>
                                </Link>
                                <a
                                    href="https://github.com/MasterAcnolo/Freedom-Loader/issues/new/choose"
                                    className="about-button"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Open an issue <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                </a>
                                <a
                                    href="https://github.com/MasterAcnolo/Freedom-Loader/discussions"
                                    className="about-button"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Join the discussion <i className="fab fa-github" aria-hidden="true"></i>
                                </a>
                            </div>
                        </div>
                    </section>
                </main>
            </>
        );
    }
