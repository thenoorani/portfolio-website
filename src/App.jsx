import React, { useState, useEffect } from 'react';

const getViewportRect = () => {
  if (typeof window === 'undefined') {
    return { top: 0, left: 0, width: 1366, height: 900, scale: 1 };
  }
  const vv = window.visualViewport;
  if (vv) {
    return {
      top: vv.offsetTop,
      left: vv.offsetLeft,
      width: vv.width,
      height: vv.height,
      scale: vv.scale || 1,
    };
  }
  return {
    top: 0,
    left: 0,
    width: window.innerWidth,
    height: window.innerHeight,
    scale: 1,
  };
};

function App() {
  const [fullScreenMedia, setFullScreenMedia] = useState(null);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [modalViewport, setModalViewport] = useState(() => ({
    ...getViewportRect(),
    baseScale: 1,
  }));

  const openFullScreen = (src, filter = null) => {
    const rect = getViewportRect();
    setModalViewport({ ...rect, baseScale: rect.scale });
    setFullScreenMedia({ src, filter });
  };

  useEffect(() => {
    if (!fullScreenMedia) return;

    const syncViewport = () => {
      const rect = getViewportRect();
      setModalViewport((prev) => {
        const baseScale = prev?.baseScale || rect.scale;
        if (rect.scale > baseScale * 1.02) {
          return prev;
        }
        return { ...rect, baseScale: Math.min(baseScale, rect.scale) };
      });
    };

    const handleOrientation = () => {
      setTimeout(() => {
        const rect = getViewportRect();
        setModalViewport({ ...rect, baseScale: rect.scale });
      }, 100);
    };

    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', syncViewport);
      vv.addEventListener('scroll', syncViewport);
    }
    window.addEventListener('resize', syncViewport);
    window.addEventListener('scroll', syncViewport, { passive: true });
    window.addEventListener('orientationchange', handleOrientation);

    return () => {
      if (vv) {
        vv.removeEventListener('resize', syncViewport);
        vv.removeEventListener('scroll', syncViewport);
      }
      window.removeEventListener('resize', syncViewport);
      window.removeEventListener('scroll', syncViewport);
      window.removeEventListener('orientationchange', handleOrientation);
    };
  }, [fullScreenMedia]);

  useEffect(() => {
    if (!isCvOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsCvOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCvOpen]);

  const uiScale = 1 / Math.max(0.25, modalViewport.scale || 1);

  const MediaImage = ({ src, alt, className, style }) => (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      onClick={() => openFullScreen(src, style?.filter)}
      style={{ cursor: 'zoom-in', ...style }}
    />
  );

  const MediaVideo = ({ src, className, style }) => (
    <video 
      src={src} 
      className={className}
      autoPlay 
      loop 
      muted 
      playsInline 
      onClick={() => openFullScreen(src, style?.filter)}
      style={{ cursor: 'zoom-in', objectFit: 'cover', ...style }}
    />
  );

  const MediaPdf = ({ src, thumbnailSrc, alt, className, style, imgStyle }) => (
    <div className={className} style={{ position: 'relative', cursor: 'zoom-in', overflow: 'hidden', ...style }} onClick={() => openFullScreen(src)}>
      <img src={thumbnailSrc} alt={alt} style={{ width: '100%', height: 'auto', display: 'block', ...imgStyle }} />
    </div>
  );

  return (
    <div className="page-container">
      
      {/* HEADER */}
      <header>
        {/* Title Block */}
        <div className="cv-grid" style={{ marginTop: '59px', marginBottom: '100px' }}>
          <div></div>
          <h1 className="style-section-title">Victor Noorani</h1>
        </div>
      </header>

      <main>
        {/* BIO */}
        <section className="mb-70">
          <div className="cv-grid">
            <div></div>
            <h2 className="style-section-title">Bio</h2>
          </div>
          <div className="cv-grid">
            <div></div>
            <div>
              <div className="gallery-scroll" style={{ marginTop: 0 }}>
                <div className="gallery-paragraph style-paragraph">
                  Multi-disciplinary creative based in London. Specializing in spatial design, engineering, and media production.
                </div>
                {/* Contact block added as a second paragraph in Bio */}
                <div className="gallery-paragraph style-paragraph">
                  <div className="style-contact">
                    <a href="mailto:victornoorani@gmail.com">victornoorani@gmail.com</a>
                    <a href="https://linkedin.com">linkedIn</a>
                    <a href="https://github.com">GitHub</a>
                    <button
                      type="button"
                      className="cv-toggle-btn"
                      onClick={() => setIsCvOpen(true)}
                      aria-haspopup="dialog"
                      aria-expanded={isCvOpen}
                    >
                      CV
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <section className="mb-70">
          <div className="cv-grid">
            <div></div>
            <h2 className="style-section-title">Professional Experience</h2>
          </div>
          
          <div className="cv-grid">
            <div className="style-date">June 2026 –<br/>Ongoing</div>
            <div>
              <div className="style-role-title">Co-Founder & AI Engineer</div>
              <div className="style-employee">Peace4</div>

              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Co-founded with Cosimo de Barry (active work-in-progress), Peace4 is a daily London cultural broadsheet focused on the "long tail" of independent cinema and alternative city life. Inspired by 1970s Yellow Pages classifieds, film pressbooks, and underground weeklies like The Village Voice, it pairs archival print craft with an autonomous editorial pipeline.
                </div>
                <MediaImage src="/peace4-r1-01-broadsheet-dec09.png" alt="Peace4 Live Daily Broadsheet Double Spread Dec 09" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/peace4-r1-02-broadsheet-dec05.png" alt="Peace4 Daily Broadsheet Double Spread Dec 05" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <a href="https://www.peace4.love" target="_blank" rel="noreferrer" className="gallery-paragraph style-paragraph" style={{ display: 'block' }}>
                  The identity pairs tactile ink with vector precision: a hand-drawn Peace+4 mark, daily redrawn SVG Bézier UI symbols, and a 40-face vintage display catalog matched via pgvector vibe routing. Each dawn issue compiles into a 2160×1440 web sheet and twin 4:5 mobile panes subtly baked onto 300 DPI archival paper scans (live WIP at peace4.love ↗).
                </a>
                <MediaImage src="/peace4-r1-03-branding-and-inspiration.png" alt="Peace4 Archival Print Inspiration, Hand-Inked Mark and Daily Symbol Redraws" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/peace4-r1-04-mobile-pane-dec05.png" alt="Peace4 4:5 Mobile Broadsheet Pane Output" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/peace4-r1-05-paper-bake-loupes.png" alt="2.0x Archival Paper Texture Bake Comparison Loupes" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
              </div>

              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Peace4 is designed as an agentic organisation steered at the periphery. Rather than putting humans inside repetitive daily data entry, morning scouts, 21-rule taste valuation, and a 3-agent LangGraph newsroom (Curator, Copywriter, Typesetter) run autonomously while editors steer taste rules, Are.na boards, voice prompts, and pre-dawn proofs.
                </div>
                <MediaImage src="/peace4-r2-01-agentic-periphery.png" alt="Peace4 Agentic Organisation Steered at the Periphery Diagram" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Domain-Driven Design keeps those worlds strictly decoupled across TypeScript and Python: Catalogue owns cultural supply and ranking; Publication owns the brief and 14-day cooldown memory; Archive preserves visual lineage; and a domain-blind Graphic compiler packs 336px columns by opaque slot ID—knowing nothing of films, venues, or prices.
                </div>
                <MediaImage src="/peace4-r2-02-bounded-contexts.png" alt="Peace4 Bounded Contexts and Information Refusals Diagram" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/peace4-r2-03-software-architecture.png" alt="Peace4 Hexagonal Write Core, Thin CQRS and Four-ID Threading Diagram" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
              </div>

              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  A passcode-gated Next.js control plane exposes every peripheral steering lever without leaking operator state into the public broadsheet: a cross-context Company thread, an Are.na v3 visual archive and CIE Lab / vtracer image workshop, a live 21-rule screening score inspector, and a split Prompt Registry with locked runtime tool contracts.
                </div>
                <MediaImage src="/peace4-r3-01-ui-main-thread.png" alt="Peace4 Operator Control Plane Main Thread UI" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/peace4-r3-02-ui-visual-archive.png" alt="Peace4 Context Visual Archive Are.na Index UI" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/peace4-r3-03-ui-image-workshop.png" alt="Peace4 Image Workshop CIE Lab and Vector Tool UI" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/peace4-r3-04-ui-event-ranking.png" alt="Peace4 Ingestion 21-Rule Event Ranking Inspector UI" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/peace4-r3-05-ui-prompt-registry.png" alt="Peace4 Stage 3 Split Prompt Registry UI" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
              </div>
            </div>
          </div>

          <div className="cv-grid">
            <div className="style-date">July 2026 –<br/>Aug 2026</div>
            <div>
              <div className="style-role-title">Spatial design</div>
              <div className="style-employee">Freelance x Cosimo de Barry</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  This work was done in collaboration with Cosimo de Barry. Together we led spatial design for Nike's ARENA Event. Working closely with Evening Studio we designed and managed spatial design from concept stage all the way to fabrication and installation.
                </div>
                <MediaImage src="/nike-setup.png" alt="Nike Setup" className="gallery-landscape" />
                <MediaImage src="/nike-cube.jpg" alt="Nike Arena Cube" className="gallery-square" />
                <MediaVideo src="/social-impact.mov" className="gallery-landscape" />
                <div className="gallery-paragraph style-paragraph">
                  Central to our proposed concept was the combination of a high gloss surface with a low LED screen. This was both a nod to the visual language of basketball, but also a decision to focus on creating a heightened performance space to elevate the artistry of the talent.
                </div>
                <MediaPdf src="/nike-shadow.pdf" thumbnailSrc="/nike-shadow-thumb.jpg" alt="Nike Shadow Treatment" className="gallery-landscape" imgStyle={{ height: '100%', objectFit: 'cover' }} />
                <MediaPdf src="/nike-set.pdf" thumbnailSrc="/nike-set-thumb.jpg" alt="Nike Set Treatment" className="gallery-landscape" imgStyle={{ height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Our second project was for an Erykah Badu x The Alchemist live show hosted by NTS.
                </div>
                <MediaImage src="/nts-1.jpg" alt="Erykah Badu x The Alchemist NTS Live 1" className="gallery-landscape" />
                <MediaImage src="/nts-2.jpg" alt="Erykah Badu x The Alchemist NTS Live 2" className="gallery-landscape" />
                <MediaImage src="/nts-3.jpg" alt="Erykah Badu x The Alchemist NTS Live 3" className="gallery-landscape" style={{ objectPosition: 'top' }} />
                <MediaImage src="/nts-4.jpg" alt="Erykah Badu x The Alchemist NTS Live 4" className="gallery-landscape" style={{ objectPosition: 'top' }} />
              </div>
            </div>
          </div>


          <div className="cv-grid">
            <div className="style-date">Oct 2023 –<br/>Oct 2025</div>
            <div>
              <div className="style-role-title">Assistant Structural Engineer</div>
              <div className="style-employee">Foster + Partners</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  My two years at Foster + Partners, on Poland's CPK Airport, taught me how complex systems of massive scale are shipped. Within a team of over 300 people, I worked at the intersection of raw data and spatial integration.
                </div>
                <div className="gallery-paragraph style-paragraph">
                  I extracted and cleaned heavy datasets from global computational models (ETABS) and managed the structural coordination with the architectural envelope. It was an intensive masterclass in cross-functional collaboration, technical communication, and high-stakes delivery.
                </div>
                <MediaImage src="/cpk-1.png" alt="CPK Airport Aerial" className="gallery-landscape" style={{ filter: 'grayscale(100%)' }} />
                <MediaImage src="/cpk-2.jpg" alt="CPK Airport Night Visual" className="gallery-landscape" style={{ filter: 'grayscale(100%)' }} />
                <MediaImage src="/cpk-3.jpg" alt="CPK Airport Retail Level" className="gallery-landscape" style={{ filter: 'grayscale(100%)' }} />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  My time at Foster + Partners also exposed me to a culture of craft and innovation. While I ultimately decided to leave the AEC industry, it was a privilege to see and participate in a process that consistently produces groundbreaking work.
                </div>
                <MediaImage src="/foster-sketch.jpg" alt="Structural Engineering Sketch" className="gallery-landscape" />
              </div>
            </div>
          </div>
          
          <div className="cv-grid">
            <div className="style-date">Jan 2020 –<br/>Jan 2021</div>
            <div>
              <div className="style-role-title">Music Promo Video Direction</div>
              <div className="style-employee">Freelance x Tom Emmerson</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  For Col3trane and Mahalia's 'Pretty', we crafted a juxtaposition of elegance and chaos
                </div>
                <MediaImage src="/promo-r1-1.jpg" alt="Music Promo 1" className="gallery-square" />
                <MediaImage src="/promo-r1-2.jpg" alt="Music Promo 2" className="gallery-landscape" />
                <MediaImage src="/promo-r1-3.jpg" alt="Music Promo 3" className="gallery-square" />
                <MediaImage src="/promo-r1-4.jpg" alt="Music Promo 4" className="gallery-landscape" />
                <MediaImage src="/promo-r1-5.jpg" alt="Music Promo 5" className="gallery-square" />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  For our, and Mimi Webb's, first music video, we captured a visual journey of fading romance on film. The decision to go analogue was a deliberate choice, our intention being to strip back the pop gloss and present an image of authenticity.
                </div>
                <MediaImage src="/promo-1.jpg" alt="Music Promo Set" className="gallery-landscape" />
                <MediaImage src="/promo-2.jpg" alt="Music Promo Crew" className="gallery-landscape" />
                <MediaImage src="/promo-3.jpg" alt="Music Promo Car" className="gallery-landscape" />
              </div>
            </div>
          </div>
        </section>

        {/* AWARDS & PUBLIC ENGAGEMENT */}
        <section className="mb-70">
          <div className="cv-grid">
            <div></div>
            <h2 className="style-section-title">Awards & Public Engagement</h2>
          </div>
          
          {/* Experience 1 */}
          <div className="cv-grid">
            <div className="style-date">April 2026</div>
            <div>
              <div className="style-role-title">1st Place — Solid Hackathon</div>
              <div className="style-employee">Open Data Institute</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  "Bunbury" is a decentralized, proximity-based calling card application built for the Open Data Institute’s (ODI) Socially Linked Data Hackathon, where it was awarded First Place. It reimagines digital networking by allowing users to securely exchange highly contextual "projections" of their personal data with people physically nearby, completely independent of centralized databases.
                </div>
                <MediaImage src="/hackathon-win.jpg" alt="1st Place Solid Hackathon" className="gallery-landscape" />
                <div className="gallery-paragraph style-paragraph">
                  A Solid Pod (Personal Online Data store) is a secure, personal web server that gives users total sovereign ownership over their data. Instead of handing personal information over to a corporation's centralized database, users bring their own Pod to the Bunbury application, granting temporary access for the app to read their profile and store their calling cards locally.
                </div>
                <div className="gallery-paragraph style-paragraph">
                  The Solid Protocol is a set of open web standards—championed by Sir Tim Berners-Lee—designed to decentralize the web. Bunbury leverages these protocols (including WebID for universal authentication and RDF/vCard ontologies for structured data) to ensure that users' identities and connections are interoperable and not locked into any single ecosystem.
                </div>
                <MediaImage src="/bunbury-app.png" alt="Bunbury Application" className="gallery-square" style={{ alignSelf: 'flex-start' }} />
                <div className="gallery-paragraph style-paragraph">
                  The diagrams illustrate Bunbury's "severed storage" and peer-to-peer approach. The React application hosts only the UI and business logic on the client's browser, meaning when two users cross paths, the app facilitates a direct, decentralized handshake: writing access permissions directly from User A's Pod to User B's Pod without a central server ever seeing the data.
                </div>
                <MediaImage src="/solid-diagram-1.png" alt="Bunbury Architecture Diagram" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white' }} />
                <MediaImage src="/solid-diagram-2.png" alt="Peer to Peer Handshake Diagram" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white' }} />
              </div>
            </div>
          </div>

          {/* Experience 2 */}
          <div className="cv-grid">
            <div className="style-date">Jan 2026</div>
            <div>
              <div className="style-role-title">Panelist: Young Creators as Power Brokers in Politics</div>
              <div className="style-employee">Political Tech Conference, Berlin</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Thanks to the Evens Foundation I had a chance to speak about the intersection of attention economies, parasocial trust, and decentralized political communication. With a longstanding interest in political science and media theory I drew on the ideas of Max Weber and Marshall McLuhan to try to articulate my own perception of the media environment my generation inhabits.
                </div>
                <MediaVideo src="/linkedin-panel.mp4" className="gallery-landscape" />
              </div>
            </div>
          </div>
        </section>

        {/* PERSONAL WORK */}
        <section className="mb-70">
          <div className="cv-grid">
            <div></div>
            <h2 className="style-section-title">Personal Work</h2>
          </div>

          <div className="cv-grid">
            <div className="style-date">December 2026</div>
            <div>
              <div className="style-role-title">Cultural Sexual Dimorphism</div>
              <div className="style-employee">Study</div>

              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Sexual dimorphism is the physical gap between sexes—large in competitive "tournament" species like elephant seals, minimal in "pair-bonding" species like gibbons. This project began with the thesis that human aesthetic ideals follow the same logic: cooperative eras converge (Mick Jagger & Twiggy; Akhenaten & Nefertiti), while competitive eras diverge (Arnold Schwarzenegger & Dolly Parton; Doryphoros & Venus de Milo).
                </div>
                <MediaImage src="/cultural-dimorphism-pair-1.png" alt="1960s Europe Cooperative Pair: Mick Jagger and Twiggy" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/cultural-dimorphism-pair-2.png" alt="1980s Reagan US Competitive Pair: Arnold Schwarzenegger and Dolly Parton" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/cultural-dimorphism-pair-3.png" alt="Amarna Egypt Cooperative Pair: Akhenaten and Nefertiti" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/cultural-dimorphism-pair-4.png" alt="Classical Greece Competitive Pair: Doryphoros and Venus de Milo" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Does societal competition exaggerate sexual dimorphism in visual culture? To test this, I built a cross-era dataset of 871 solo portraits and sculptures across 24 periods (1353 BCE–2026 CE), pairing competitive eras like 1980s Reagan US and 95–05 hip-hop with cooperative eras like 1960s Europe and 1990s indie.
                </div>
                <MediaImage src="/cultural-dimorphism-1.png" alt="Dimorphism Tuning Fork Across 24 Historical Periods" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Because raw embeddings conflate medium with body shape, I decomposed every figure into pure binary silhouettes, facial crops, and garment-only cutouts, then applied LEACE concept erasure to remove era, medium, and framing subspaces before testing across DINOv2, SigLIP, and CLIP.
                </div>
                <MediaImage src="/cultural-dimorphism-2.png" alt="Somatic vs Sartorial Disentanglement" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Calibrated against an independent 16-figure synthetic yardstick across clay, marble, oil, and studio photography, pure silhouettes carry the within-stratum regime signal (p = 0.0004) while garment-only pixels vanish (p = 0.2856), isolating somatic exaggeration from period costume.
                </div>
                <MediaImage src="/cultural-dimorphism-3.png" alt="Generative Yardstick Calibration Across Media" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaPdf src="/cultural-dimorphism-4.pdf" thumbnailSrc="/cultural-dimorphism-4-thumb.jpg" alt="Cultural Sexual Dimorphism Manuscript Draft" className="gallery-square" />
              </div>
            </div>
          </div>

          <div className="cv-grid">
            <div className="style-date">Dec 2026</div>
            <div>
              <div className="style-role-title">Disentangled Pose & Expression Transfer</div>
              <div className="style-employee">Study · WIP</div>

              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  An active WIP study into transferring subtle bodily posture, hand contact, and facial affect onto stylized characters in FLUX.2-dev without leaking donor bone structure or clothing. Starting from 563 Renaissance paintings, I isolated 113 restrained Madonna poses as identity-free 3D cranial gimbals—cutting head-roll error 3.4× (5.7°) with zero donor bleed.
                </div>
                <MediaImage src="/pose-study-01-madonna-skeletons.png" alt="113 Curated Madonna Cranial Gaze Skeletons" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/pose-study-02-pipeline-diagram.png" alt="Double-Bottleneck Pose and Facial Expression Architecture Diagram" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Extending to full-body rigs revealed a proportional mismatch: neutral 7.5-head skeletons elongated stylized 6.6-head characters and missed self-contact. Fitting target-proportioned 3D character dummies (with 3D ear proxies and Z-buffered object boxes) rendered as camera-space surface normals raised limb cosine similarity to 0.992 across 24 H100 transfers.
                </div>
                <MediaImage src="/pose-study-03-foreshortening-dummy.png" alt="3D Limb Foreshortening and Target Character Dummy Fitting Diagram" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/pose-study-04-representations-6way.png" alt="Six Conditioning Representations: Bleed, Foreshortening, Dummy Shape and Object Proxy" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/pose-study-05-pose-ablation-master.png" alt="24-Render FLUX.2-dev Pose Conditioning Ablation Matrix" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  For facial expression, raw 478-point landmark contours leaked donor jawlines, while minimalist vector curves dropped micro-muscles. Rendering feathered SMIRK/FLAME interior expression normal patches onto a neutral sphere preserved 0.359 ArcFace identity (2.9° roll MAE). Phase 2—training dedicated control-path LoRA experts—remains in progress.
                </div>
                <MediaImage src="/pose-study-06-expression-normals-matrix.png" alt="18-Render Facial Expression Extraction Matrix with SMIRK FLAME Interior Normals" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
              </div>
            </div>
          </div>

          <div className="cv-grid">
            <div className="style-date">Nov 2026</div>
            <div>
              <div className="style-role-title">Charlie Mensuel FLUX.2 LoRA Pipeline</div>
              <div className="style-employee">Study · WIP</div>

              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  An active WIP study building an automated print-to-LoRA pipeline from 120 archival issues of Charlie Mensuel (8,188 pages). Using spatially normalized CIE Lab stroke networks, halftone fusion, 4-side multi-hypothesis RANSAC rectification (90° ± 4°), and Euler-hole text rejection, the extractor isolated 43,942 clean monochrome panels.
                </div>
                <MediaImage src="/charlie-lora-01-archival-cutouts.png" alt="Charlie Mensuel Archival Panel Extraction and Speech-Balloon Isolation" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/charlie-lora-02-pipeline-diagram.png" alt="Automated Print-to-LoRA Pipeline and Corpus Flow Diagram" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Training directly on comic panels caused captions and weights to entangle pen craft with garbled French speech balloons. I built an Apple Silicon Vision OCR + paper-color bubble whiteout pass before local VLM captioning, stripped medium adjectives via regex, and applied 0.1 loss masks over balloon regions so trigger tokens absorb pure ink style.
                </div>
                <MediaImage src="/charlie-lora-03-cohorts-matrix.png" alt="Controlled FLUX.2-dev Rank-32 LoRA Cohorts Comparison" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/charlie-lora-04-clearbrush-render.png" alt="FLUX.2-dev chrl_clearbrush LoRA Reference Render" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Clustering the corpus into eight graphic registers—from clear sable brush (chrl_clearbrush) and Crepax-era screentone to woodcut noir, crosshatching, and surrealist pen stippling—I trained eight rank-32 FLUX.2-dev LoRAs on Modal H100s. Integrating automatic cohort induction into Peace4's visual archive remains active work-in-progress.
                </div>
                <MediaImage src="/charlie-lora-05-noirhatch-render.png" alt="FLUX.2-dev chrl_noirhatch LoRA Reference Render" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/charlie-lora-06-stipple-render.png" alt="FLUX.2-dev chrl_stipple LoRA Text-to-Image Render" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
              </div>
            </div>
          </div>

          <div className="cv-grid">
            <div className="style-date">April 2026</div>
            <div>
              <div className="style-role-title">Ismaili Ancestors</div>
              <div className="style-employee">Studies</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  With these studies I attempt to use AI to resurrect my ancestors: turn of the century immigrants who left India for Zanzibar. Working from old photos my first goal was to extract each individual and, filling in the blanks, create a character.
                </div>
                <MediaImage src="/jamat-1.png" alt="Jamat Tanzania Image 1" className="gallery-square" style={{ objectFit: 'contain' }} />
                <MediaImage src="/jamat-0.png" alt="Jamat Tanzania Image 2" className="gallery-square" style={{ objectFit: 'contain' }} />
                <div className="gallery-paragraph style-paragraph">
                  My initial pipeline was a complex, six-stage architecture that ran parallel face, pose, and mask models, relying on custom association logic to untangle overlapping individuals and score extraction quality.
                </div>
                <MediaImage src="/jamat-2.png" alt="Flowchart Pipeline" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white' }} />
                <div className="gallery-paragraph style-paragraph">
                  I ultimately pivoted to a streamlined, two-stage approach that uses YOLO for robust instance segmentation and physically isolates each subject before passing them through BiRefNet. This revised architecture proved vastly superior because it eliminated the massive computational overhead of redundant feature extraction while delivering much cleaner, photographic-quality alpha mattes around fine details like hair and clothing.
                </div>
                <MediaImage src="/jamat-5.png" alt="Revised Architecture Flowchart" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white' }} />
                <MediaImage src="/jamat-3.jpg" alt="Extracted Subjects Grid" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white' }} />
                <div className="gallery-paragraph style-paragraph">
                  I now sought a way to go from the fragment to the the whole character. My attempts to use pose-guided person image synthesis where far from successful. The best result was obtained with pose-constrained and multi-focal conditioned latent diffusion, but even here the slender physiques and form-fitting garments prevalent in its fashion heavy training data made it unsuitable.
                </div>
                <MediaImage src="/jamat-4.png" alt="PC-MCLD Transformation" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white' }} />
                <div className="gallery-paragraph style-paragraph">
                  I finally succeeded with a Gemini (Imagen 3). Most suprising was how it outperformed Flux 2; its multimodal architecture proved far more capable at simultaneously reasoning across distinct visual inputs and it accurately transferred the vintage photo's identity and specific pose into the three-view layout template. In contrast, FLUX struggled to reconcile competing visual references and maintain multi-angle character consistency.
                </div>
                <MediaImage src="/jamat-arch.png" alt="Architecture Comparison" className="gallery-landscape" style={{ objectFit: 'contain' }} />
                <MediaImage src="/jamat-characters.png" alt="Character Extraction" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'black' }} />
              </div>
            </div>
          </div>

          <div className="cv-grid">
            <div className="style-date">Jan 2026</div>
            <div>
              <div className="style-role-title">Silhouette Puppet Rig</div>
              <div className="style-employee">Study</div>

              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  A small study testing whether a single flat silhouette can be turned into a prompt-driven animated puppet without losing fine contour detail. Rather than passing frames through video diffusion—which softens horns, hair slits, cuffs, and toes—I segmented the figure into a 26-part cut-out rig with a 10-segment whip.
                </div>
                <MediaImage src="/silhouette-puppet-1.png" alt="Source Silhouette and 26-Part Rig Skeleton" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/silhouette-puppet-2.png" alt="Exploded 26-Part Rig With Joint Pivots" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Movement is driven by a hybrid motion specification combining forward-kinematic upper-body poses, analytical two-bone leg IK to keep planted feet locked to the floor, and a 240 Hz tapered-mass Verlet solver with floor collision so the whip smacks flat and settles naturally back into a vertical gravity hang.
                </div>
                <MediaImage src="/silhouette-puppet-3.png" alt="Overhead Wind-Up and 210 Degree Sub-Frame Shutter Comparison" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Integrating sub-frame poses across a 210° virtual shutter produced smooth whip blur while keeping stationary limbs sharp. Even after removing procedural joint bridges and recentering pivots, however, cut-out seams at the shoulder and elbow remain legible at extreme angles—leaving this as an exploratory study with an imperfect outcome.
                </div>
                <MediaImage src="/silhouette-puppet-4.png" alt="High-Magnification Joint Legibility Inspection" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaVideo src="/silhouette-puppet-5.mp4" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
              </div>
            </div>
          </div>

          {/* Hidden for future restoration: Cut Out Pipeline
          <div className="cv-grid">
            <div className="style-date">June 2026</div>
            <div>
              <div className="style-role-title">Cut Out Pipeline</div>
              <div className="style-employee">Study</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  With this study my goal was to engineer a system that could intelligently identify the salient focal points of an image, such as a character's face or silhouette, and then crop the image as though the main subject had been cut out with a pair of scissors. This pipeline would be only one module in a system handling a large number of images. A key requirement was to minimise any false positives. My goal was quality over quantity.
                </div>
                <div className="gallery-paragraph style-paragraph">
                  Initially, I experimented with multimodal LLMs to generate bounding boxes for the subjects. However, these models hallucinated coordinates and produced rigid rectangles that couldn't handle organic silhouettes. I then tested general segmentation models like SAM, but they easily became confused by chaotic cinematic backgrounds, generating fragmented masks and unacceptable false positives.
                </div>
                <MediaImage src="/cutout-flow1.png" alt="LLM to SAM Flowchart" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  To achieve strict quality control, I abandoned LLM spatial reasoning in favor of a deterministic computer vision pipeline. I implemented an OpenCV Deep Neural Network as a strict validation gate: if the system couldn't confidently detect a human face or if the subject was too small, the image was safely skipped. For approved images, the pipeline ran parallel, specialized segmentation models to guarantee the subject was perfectly isolated.
                </div>
                <MediaImage src="/cutout-flow2.png" alt="OpenCV Flowchart" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  To achieve the clean, 'scissor-cut' aesthetic required for professional layouts, I processed the raw segmentation masks through a series of morphological transformations. By stretching a mathematical Convex Hull around the subject and simplifying the vertices, the engine successfully converted noisy AI pixel-data into a sharp, geometric safety-margin ready for automated typography wrapping.
                </div>
                <MediaImage src="/cutout-flow3.png" alt="Morphological Flowchart" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
              </div>
            </div>
          </div>
          */}

          <div className="cv-grid">
            <div className="style-date">March 2026</div>
            <div>
              <div className="style-role-title">Network State</div>
              <div className="style-employee">Essay</div>
              
              <div className="gallery-scroll">
                <a href="https://thenoorani.substack.com/p/network-states-preferable-by-which" target="_blank" rel="noreferrer" className="gallery-paragraph style-paragraph" style={{ display: 'block' }}>
                  In my search for the tech frontier I spent the month of March at Balaji's Network School, in Johor. During this time I shared an essay with my fellow NS members; by borrowing from moral philosophy my aim was to ask the practical question of by what tangible metrics one could judge such an experimental society as a network state.
                </a>
                <MediaImage src="/network-1.jpg" alt="Network School Chess" className="gallery-square" />
                <MediaImage src="/network-2.jpg" alt="Johor Skyline" className="gallery-landscape" />
                <MediaImage src="/network-3.jpg" alt="Beach" className="gallery-landscape" />
                <MediaImage src="/network-5.jpg" alt="Graph" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white' }} />
              </div>
            </div>
          </div>

          <div className="cv-grid mt-40">
            <div className="style-date">Jan 2025</div>
            <div>
              <div className="style-role-title">Mining & Urban Development in Kolwezi, DRC</div>
              <div className="style-employee">Research Assistant</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Exploring another tech frontier, I acted as a research assistant for a Cambridge University dissertation, travelling to South Congo to conduct on-the-ground spatial research and analyze the impact of industrial mining on urban development.
                </div>
                <MediaImage src="/congo-1.jpg" alt="Kolwezi Landscape 1" className="gallery-landscape" />
                <MediaImage src="/congo-2.jpg" alt="Kolwezi Landscape 2" className="gallery-landscape" style={{ objectPosition: 'bottom' }} />
                <MediaImage src="/congo-3.jpg" alt="Kolwezi Landscape 3" className="gallery-landscape" />
                <MediaImage src="/congo-4.jpg" alt="Kolwezi Portrait" className="gallery-square" style={{ objectPosition: 'bottom' }} />
                <MediaImage src="/congo-5.jpg" alt="Kolwezi Landscape 4" className="gallery-landscape" />
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATIONAL EXPERIENCE */}
        <section className="mb-70">
          <div className="cv-grid">
            <div></div>
            <h2 className="style-section-title">Educational Experience</h2>
          </div>
          
          {/* University Work with Triple Gallery */}
          <div className="cv-grid">
            <div className="style-date">2018 –<br/>2023</div>
            <div>
              <div className="style-role-title">MEng, Engineering and Architectural Design</div>
              <div className="style-employee">The Bartlett School of Architecture, UCL</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  My final-year dissertation investigated fire failure in epoxy-tied pre-tensioned natural stone—a low-carbon alternative to concrete piloted by Sebastian and Webb. Embedding a tensioned steel strand in cured epoxy removes end anchor plates, but epoxy loses ~90% of its shear strength past its 55–65°C glass transition (Tg), risking debonding or flame exposure via thermal cracking.
                </div>
                <MediaImage src="/dissertation-1-pretension-procedure.png" alt="Pre-Tensioned Stone Construction Procedure" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/dissertation-2-problem-setup.png" alt="Axisymmetric Stone Cylinder Problem Setup" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  To compare limestone, marble, sandstone, and granite under two hours of standard ISO fire, I built a MATLAB solver coupling 2D transient thermal FEA with analytical plane-strain hoop and radial stress equations. Sweeping cylinder radius from 30 to 410 mm around a 10 mm core, the model incorporates temperature-dependent conductivity, heat capacity, and thermal expansion.
                </div>
                <MediaImage src="/dissertation-3-fea-mesh.png" alt="MATLAB 2D Triangular Finite Element Mesh" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/dissertation-4-thermal-field.png" alt="MATLAB 2D Temperature Distribution at 120 Minutes" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Taking Tg = 60°C as the debonding threshold over a 120-minute fire, limestone requires the least minimum cover at 178 mm, followed by marble (257 mm), sandstone (294 mm), and granite (305 mm). Measured by structural weight per square metre, lower-density sandstone outperforms denser marble, while granite requires nearly twice the insulating mass of limestone.
                </div>
                <MediaImage src="/dissertation-5-core-temp-cover.png" alt="Core Temperature vs Cover at 120 Minutes with Epoxy Tg Threshold" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/dissertation-6-cover-weight.png" alt="Weight of Required Minimum Cover vs Fire Time" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Stress contours at each stone's 120-minute cover reveal tensile hoop cracking across 75–80% of the radius and surface crushing within 15 minutes, driven by mineral transitions—limestone's &gt;800°C carbonate decomposition reverses stress, while granite oscillates violently near quartz's 573°C inversion. Linear elastic assumptions bound these peaks, pointing to nonlinear fracture models for future work.
                </div>
                <MediaImage src="/dissertation-7-limestone-stresses.png" alt="Limestone Hoop and Radial Thermal Stress Contours" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/dissertation-8-granite-stresses.png" alt="Granite Hoop and Radial Thermal Stress Contours" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/dissertation-9-spalling-depth.png" alt="Compressive Spalling Depth Over Time Across Four Stones" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaPdf src="/dissertation.pdf" thumbnailSrc="/dissertation-thumb.jpg" alt="Dissertation Document" className="gallery-square" />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Chalcots Estate comprises five 23-storey towers designed by Dennis Lennon & Partners in 1968 under Parker Morris standards, totalling 711 flats. Following the 2017 Grenfell tragedy, unsafe PFI overcladding was stripped from the facades, leaving residents behind temporary coverings. Rather than demolish or merely re-clad, this project retains the durable concrete structure and addresses both thermal performance and social isolation.
                </div>
                <MediaImage src="/chalcots-1.jpg" alt="Chalcots Estate Social Condenser Perspective Section" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/chalcots-2.png" alt="Primrose Hill Skyline Vista and Bray Tower Context" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/chalcots-3.png" alt="Existing Bray Tower Measured Survey Drawings" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-4.png" alt="Existing 1968 Parker Morris Plans and Resident Portraits" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-5.png" alt="Chalcots Estate Retrofit Skyline Collage" className="gallery-square" />
                <MediaImage src="/chalcots-6.jpg" alt="Living Room in the Sky Physical Model and Concept Collage" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-7.png" alt="Masked Tower Post-Grenfell Anonymity Study" className="gallery-square" />
                <div className="gallery-paragraph style-paragraph">
                  Extending Lacaton & Vassal's PLUS method vertically, a self-supporting perimeter zone wraps Bray Tower in four-storey shared wintergardens and a rooftop "Living Room in the Sky". Demounted apartment windows are reused as operable internal partitions inside a bio-polyethylene double skin. Passive solar gain and seasonal stack ventilation reduce annual heating demand from 74.4 to 58.9 kWh/m².
                </div>
                <MediaImage src="/chalcots-8.png" alt="Initial Proposal Sectional Sketch Axonometric" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-9.png" alt="Exploded Four-Tier Perimeter Wintergarden Program Isometric" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-10.png" alt="Wintergarden Cross-Views Cutaway Isometric" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-11.png" alt="Proposed Retrofitted Residential Unit Floor Plans" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-12.jpg" alt="Four-Storey Wintergarden Winter Daylight Render" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-13.png" alt="Seasonal Stack Ventilation and Double-Skin Thermal Section" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-14.png" alt="Salvaged Window Facade Patch and Inhabited Elevation" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Coinciding structural grids tie a new exoskeleton of CHS/UC columns, IPE/HEB beams, and composite steel-concrete decks (2 kN/m² residential, 4 kN/m² communal) directly into the existing concrete armature. Gravity loads transfer through perimeter columns and transfer beams, while lateral wind loads pass back to the original central shear core via standardised fin-plate joints, J-pins, and perimeter slab-to-slab shear keys.
                </div>
                <MediaImage src="/chalcots-15.png" alt="Structural Exoskeleton Frame and Coinciding Slab Grid Hierarchy" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/chalcots-16.png" alt="Lateral Stability Fin-Plate, Shear Key and J-Pin Joint Details" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Built in 1902 for London's tramways, Greenwich Power Station is one of the city's earliest monumental steel frames. Rather than treating the derelict turbine hall as a shell to infill, I stripped later accretions, glazed the roof with operable louvres, converted the overhead coal bunkers into a public library, and hung three housing blocks from the frame.
                </div>
                <MediaImage src="/greenwich-subtractions.jpg" alt="Greenwich Power Station Proposed Subtractions Overview" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/greenwich-2.jpg" alt="Greenwich Power Station External Additions Axonometric" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/greenwich-1.png" alt="Greenwich Power Station Interior Additions Overview" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Suspending the housing high within the nave preserves the industrial sublime of the exposed steel hall below. Because natural light enters primarily from above, a solar radiation study drove the stepped terrace massing and curved skylight scoops across three residential typologies, ranging from shared flats to double-height family duplexes.
                </div>
                <MediaImage src="/greenwich-3.png" alt="Solar Exposure Massing Optimization Sequence" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/greenwich-4.png" alt="Suspended Housing Module Axonometric" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/greenwich-5.png" alt="Unit Type 2 Flat-Share Plan and Sections" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  To work directly with the 1902 riveted steel skeleton, each suspended block transfers gravity loads back into the original portal columns through a five-stage hierarchy: 3 m C16 timber joists bear onto 8 m S275 secondary beams, 2D steel transfer frames, and 24 m primary suspension trusses spanning the engine hall.
                </div>
                <MediaImage src="/greenwich-skeleton.jpg" alt="Greenwich Power Station 1904 Steel Skeleton Construction" className="gallery-landscape" />
                <MediaImage src="/greenwich-7.jpg" alt="Five-Stage Structural Hierarchy and Engine Room Frame" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  To design the 24 m primary suspension trusses, I used graphic statics to equilibrate internal forces into a fan-shaped profile. Constraining the reciprocal force polygon to a circular arc locked constant tension along the bottom chord—allowing a uniform steel section—before mapping structural weight from 9.83 kN down to 3.47 kN against depth.
                </div>
                <MediaImage src="/greenwich-8.jpg" alt="Graphic Statics Form-Finding Sequence" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/greenwich-9.png" alt="Constant-Tension Truss Geometry, Circular Force Polygon and Weight-to-Depth Curve" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  For 'Movements in the Atmosphere', I was briefed to translate an environmental phenomenon at Bow Creek Ecology Park into an architectural drawing. Rather than plotting synthetic airflow simulations, I recorded a three-second wind gust across six suspended markers and tested four parametric botanical glyphs to plot its turbulence at 1:1 scale.
                </div>
                <MediaImage src="/atmosphere-7.png" alt="Movements in the Atmosphere 1:1 Final Print" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/atmosphere-6.png" alt="Parametric Botanical Marker Comparison" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Developed from hand-drawn kinematic studies, each glyph encodes speed and turning curvature within velocity-aligned frames layered across time. To capture trajectories in millimetres, I filmed six 10 mm red spheres from directly above at 30 fps, isolating the red channel in MATLAB with Hungarian assignment across 91 consecutive frames.
                </div>
                <MediaImage src="/atmosphere-5.png" alt="Kinematic Notation Hand Sketches" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/atmosphere-4.png" alt="Overhead Wind Catcher Recording and Sub-Pixel Tracking" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  The overhead rig and flexible wind catchers evolved through folded membranes, 3D-printed vanes, CFD wake studies, and early MATLAB SURF feature-matching tests that proved brittle against coarse site textures. Inspired by the dancing plastic bag in 'American Beauty', the instrument made Bow Creek's invisible industrial eddies legible on paper.
                </div>
                <MediaImage src="/atmosphere-3.png" alt="Field Tripod Apparatus and Wind Catcher Prototypes" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaVideo src="/surf-features.mov" className="gallery-landscape" style={{ objectFit: 'contain' }} />
                <MediaImage src="/atmosphere-2.png" alt="American Beauty Plastic Bag Wind Study" className="gallery-square" style={{ objectFit: 'contain', backgroundColor: 'white', width: '309px', height: '278px' }} />
                <MediaImage src="/atmosphere-1.png" alt="Historical Ordnance Survey Map of Bow Creek Peninsula" className="gallery-square" />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Built during my first year at university, 'Heavy Metal' was a collaborative 1:1 design-and-build pavilion tuned to a major pentatonic scale. Part spatial boundary and part acoustic instrument, its dense array of skewed steel tubes combined motorised beaters with direct hand play to draw visitors in.
                </div>
                <MediaImage src="/uni-1.jpg" alt="Heavy Metal Pavilion Structure" className="gallery-square" style={{ filter: 'grayscale(100%)' }} />
                <MediaImage src="/uni-2.jpg" alt="Motorized Beater Detail" className="gallery-landscape" style={{ filter: 'grayscale(100%)' }} />
                <MediaImage src="/uni-3.jpg" alt="Pavilion Interaction" className="gallery-landscape" style={{ filter: 'grayscale(100%)' }} />
                <div className="gallery-paragraph style-paragraph">
                  In a standard ruled surface, varying member angles stretches member lengths. Here, acoustics inverted the parametric problem: each tubular bell required a fixed resonant length and fixed nodal bolt points, forcing the primary frame to absorb all geometric variation.
                </div>
                <MediaImage src="/heavy-metal-1-acoustics-frame.png" alt="Acoustic Invariants and Zig-Zag Frame" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  Rather than relying on an iterative physics solver, I positioned each skewed bell constructively in Grasshopper. A circle of exact span radius R, tilted by a per-note rotation angle at the top bar, intersects the bottom-rail plane. Projecting parallel to the top bar onto the zig-zag rail locks both anchors while keeping the 3D span invariant.
                </div>
                <MediaImage src="/heavy-metal-2-circle-solver.png" alt="Constructive Circle-Plane Intersection" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <div className="gallery-paragraph style-paragraph">
                  To prevent physical collisions, each bell axis is offset normal to the frame by the combined pipe radii plus a 20 mm shadow gap, then extended by its nodal overhangs. Boolean intersections generate custom spacer sleeves and pilot drill holes at each skewed joint, while mirror and 180-degree rotational symmetry populate the hyperbolic array.
                </div>
                <MediaImage src="/heavy-metal-3-offset-assembly.png" alt="Normal Offset, Spacer Joint and Hyperbolic Array" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
              </div>
            </div>
          </div>

          <div className="cv-grid">
            <div className="style-date">2014 –<br/>2018</div>
            <div>
              <div className="style-role-title">GCSE & A-LEVEL</div>
              <div className="style-employee">University College School (UCS)</div>
              
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  Tasked at school with making a plywood fruit bowl, I asked why picking fruit from a tree is more satisfying than taking it from a bowl. Breaking the act down into resistance, snap, and recoil led to a birch-plywood dodecahedron strung with tensioned bungee cord.
                </div>
                <MediaVideo src="/fruitbowl-1.mp4" className="gallery-landscape" />
                <MediaImage src="/fruitbowl-2.png" alt="Fruit Bowl Sketch Analysing Fruit Picking Experience" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/fruitbowl-3.png" alt="Fruit Bowl Sketch Analysing Fruit Bowl Experience" className="gallery-landscape" style={{ objectFit: 'contain', backgroundColor: 'white', width: '473px', height: '278px' }} />
                <MediaImage src="/fruitbowl-4.jpg" alt="Fruit Bowl Finished Three Quarter View" className="gallery-square" />
                <MediaImage src="/fruitbowl-5.jpg" alt="Fruit Bowl Elastic Aperture Stretch" className="gallery-square" />
                <MediaImage src="/fruitbowl-6.jpg" alt="Fruit Bowl Shaking Sequence" className="gallery-landscape" style={{ flex: '0 0 1110px', width: '1110px', height: '278px' }} />
              </div>
              <div className="gallery-scroll">
                <div className="gallery-paragraph style-paragraph">
                  For an experiment in lost-foam metal casting, I generated a faceted bowl in OpenSCAD and CNC-milled the pattern from polystyrene foam in two halves. Glued together, packed in foundry sand, and poured in molten aluminium, the finished casting preserves the fine texture of both the CNC toolpaths and the foam grain.
                </div>
                <MediaImage src="/castbowl-6.jpg" alt="White Prototype and Cast Aluminium Bowl Comparison" className="gallery-landscape" />
                <MediaImage src="/castbowl-5.jpg" alt="Cast Aluminium Bowl Faceted Surface Texture" className="gallery-square" />
                <MediaImage src="/castbowl-4.jpg" alt="Cast Aluminium Bowl in Foundry Sand Flask" className="gallery-square" />
                <MediaImage src="/castbowl-3.jpg" alt="Two Part Polystyrene Foam Pattern Assembled" className="gallery-square" />
                <MediaImage src="/castbowl-2.jpg" alt="CNC Milled Polystyrene Foam Pattern Interior" className="gallery-square" />
                <MediaImage src="/castbowl-1.png" alt="Cast Aluminium Bowl OpenSCAD Profile Render" className="gallery-square" />
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FULL PAGE CV OVERLAY */}
      {isCvOpen && (
        <div
          className="cv-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae"
        >
          <button
            type="button"
            className="cv-close-btn"
            onClick={() => setIsCvOpen(false)}
            aria-label="Close CV"
          >
            &times;
          </button>
          <div className="page-container cv-overlay-inner">
            <div className="cv-grid cv-overlay-header">
              <div></div>
              <div>
                <div className="style-section-title">Victor Noorani — CV</div>
                <div className="cv-meta">London, UK · Citizenship: British, Danish, Canadian</div>
              </div>
            </div>

            <div className="cv-dropdown-group">
              <div className="cv-grid">
                <div></div>
                <div className="style-section-title">Experience</div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Oct 2026 –<br/>Ongoing</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">AI Optimisation Engineer (Placement)</span>{' '}
                    <span className="style-employee">· TurinTech, London</span>
                  </div>
                  <div className="cv-summary">
                    On-device LLM agent benchmarking and Pareto optimisation across llama.cpp, Metal, and Core ML on iOS.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Sep 2026 –<br/>Ongoing</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">AI Consultant</span>{' '}
                    <span className="style-employee">· 7Ridge, London</span>
                  </div>
                  <div className="cv-summary">
                    AI readiness audit, vendor evaluation, and enterprise domain modelling for a private capital firm.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">June 2026 –<br/>Ongoing</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Founder & Lead AI Engineer</span>{' '}
                    <span className="style-employee">· Peace4, London</span>
                  </div>
                  <div className="cv-summary">
                    Autonomous cultural publication: daily Modal/PostgreSQL pipeline across 40 cinemas, vector typography, and diffusion LoRAs.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">July 2026 –<br/>Aug 2026</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Lead Spatial Design</span>{' '}
                    <span className="style-employee">· Freelance, London</span>
                  </div>
                  <div className="cv-summary">
                    End-to-end spatial design and installation for Nike ARENA and Erykah Badu × NTS.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Dec 2025 –<br/>Feb 2026</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Research & Coordination Assistant</span>{' '}
                    <span className="style-employee">· Attia & Co, Remote</span>
                  </div>
                  <div className="cv-summary">
                    Capital structure and public positioning research for founders.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Oct 2023 –<br/>Oct 2025</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Assistant Structural Engineer</span>{' '}
                    <span className="style-employee">· Foster + Partners, London</span>
                  </div>
                  <div className="cv-summary">
                    Stage 4 structural delivery, ETABS FEA data pipelines, and BIM coordination on Poland's CPK Airport.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Jan 2020 –<br/>Jan 2021</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Music Promo Video Director</span>{' '}
                    <span className="style-employee">· Freelance, London</span>
                  </div>
                  <div className="cv-summary">
                    Co-directed and produced major-label music videos for Epic and Atlantic Records (50+ crew).
                  </div>
                </div>
              </div>
            </div>

            <div className="cv-dropdown-group">
              <div className="cv-grid">
                <div></div>
                <div className="style-section-title">Awards & Speaking</div>
              </div>

              <div className="cv-grid">
                <div className="style-date">April 2026</div>
                <div className="cv-dropdown-content">
                  <div>
                    <a href="https://theodi.org/news-and-events/blog/solid-symposium-hackathon/" target="_blank" rel="noreferrer">
                      <span className="style-role-title">1st Place — Solid Hackathon ↗</span>
                    </a>{' '}
                    <span className="style-employee">· Open Data Institute, London</span>
                  </div>
                  <div className="cv-summary">
                    Built Bunbury, a peer-to-peer calling card platform on the decentralised Solid protocol.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Jan 2026</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Panelist</span>{' '}
                    <span className="style-employee">· Political Tech Conference, Berlin</span>
                  </div>
                  <div className="cv-summary">
                    The Role of Social Media Influencers in Contemporary Politics.
                  </div>
                </div>
              </div>
            </div>

            <div className="cv-dropdown-group">
              <div className="cv-grid">
                <div></div>
                <div className="style-section-title">Education</div>
              </div>

              <div className="cv-grid">
                <div className="style-date">2018 –<br/>2023</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">MEng Engineering & Architectural Design (2:1)</span>{' '}
                    <span className="style-employee">· The Bartlett, UCL</span>
                  </div>
                  <div className="cv-summary">
                    1st-Class dissertation in numerical simulation of epoxy-tied pre-tensioned stone structures.
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">2025</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Professional Development</span>{' '}
                    <span className="style-employee">· Imperial College London & LSE</span>
                  </div>
                  <div className="cv-summary">
                    Machine Learning & AI (Imperial); Real Estate Finance & Economics (LSE).
                  </div>
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">2014 –<br/>2018</div>
                <div className="cv-dropdown-content">
                  <div>
                    <span className="style-role-title">Secondary Education</span>{' '}
                    <span className="style-employee">· University College School (UCS)</span>
                  </div>
                  <div className="cv-summary">
                    A-Levels: Mathematics (A*), Physics (A*), Design & Technology (A), Further Maths (AS: A).
                  </div>
                </div>
              </div>
            </div>

            <div className="cv-dropdown-group">
              <div className="cv-grid">
                <div></div>
                <div className="style-section-title">Skills</div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Languages</div>
                <div className="cv-dropdown-content cv-summary">Python, TypeScript, SQL, MATLAB</div>
              </div>

              <div className="cv-grid">
                <div className="style-date">AI & Agents</div>
                <div className="cv-dropdown-content cv-summary">
                  Multi-Agent Systems, Structured Outputs (Zod/Pydantic), RAG / Vector Search, MCP, ComfyUI, llama.cpp, Quantisation
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Backend & Cloud</div>
                <div className="cv-dropdown-content cv-summary">
                  PostgreSQL, Drizzle ORM, Modal, Playwright, React, Cloudflare R2
                </div>
              </div>

              <div className="cv-grid">
                <div className="style-date">Design & CAD</div>
                <div className="cv-dropdown-content cv-summary">
                  Rhino, Grasshopper, Blender, InDesign, Photoshop, Illustrator
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULL SCREEN MODAL */}
      {fullScreenMedia && (
        <div 
          className="fullscreen-modal" 
          onClick={() => setFullScreenMedia(null)}
          style={{
            position: 'fixed',
            top: modalViewport.top,
            left: modalViewport.left,
            width: modalViewport.width,
            height: modalViewport.height,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'zoom-out',
          }}
        >
          <div 
            style={{
              position: 'absolute',
              top: 20 * uiScale,
              right: 30 * uiScale,
              color: 'black',
              fontSize: 40 * uiScale,
              lineHeight: 1,
              cursor: 'pointer',
              zIndex: 10000,
            }}
            onClick={(e) => { e.stopPropagation(); setFullScreenMedia(null); }}
          >
            &times;
          </div>
          {fullScreenMedia.src.endsWith('.mov') || fullScreenMedia.src.endsWith('.mp4') ? (
            <video 
              src={fullScreenMedia.src} 
              autoPlay 
              loop 
              muted 
              playsInline 
              style={{
                maxWidth: '90%',
                maxHeight: '90%',
                ...(fullScreenMedia.filter ? { filter: fullScreenMedia.filter } : {}),
              }} 
              onClick={(e) => e.stopPropagation()}
              controls
            />
          ) : fullScreenMedia.src.endsWith('.pdf') ? (
            <iframe 
              src={fullScreenMedia.src} 
              title="PDF Document"
              style={{ width: '90%', height: '90%', border: 'none' }} 
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img 
              src={fullScreenMedia.src} 
              alt="Fullscreen view" 
              style={{
                maxWidth: '90%',
                maxHeight: '90%',
                objectFit: 'contain',
                ...(fullScreenMedia.filter ? { filter: fullScreenMedia.filter } : {}),
              }} 
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
