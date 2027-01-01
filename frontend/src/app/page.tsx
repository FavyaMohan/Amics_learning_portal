
import HeroShowcase from "@/components/HeroShowcase";
import WelcomeRobot from "@/components/WelcomeRobot";
import Image from "next/image";
const courses = [
  {
    title: "AI & Machine Learning",
    description: "Build intelligent workflows, neural models, and prompt-driven AI tools.",
    icon: "✧",
    art: "ai",
  },
  {
    title: "Data Science",
    description: "Analyze datasets with SQL, Python, and visual BI storytelling.",
    icon: "◈",
    art: "data",
  },
  {
    title: "Web Development",
    description: "Craft responsive interfaces and modern full-stack web applications.",
    icon: "⌘",
    art: "web",
  },
  {
    title: "Java",
    description: "Master object-oriented engineering and enterprise backend services.",
    icon: "▦",
    art: "java",
  },
  {
    title: "Python",
    description: "Learn clean scripting, automation, and problem-solving fundamentals.",
    icon: "⌘",
    art: "python",
  },
  {
    title: "Canva Design",
    description: "Design executive pitch decks, brand kits, and social media visuals.",
    icon: "✎",
    art: "canva",
  },
  {
    title: "Resume Making",
    description: "Structure ATS-friendly tech resumes that highlight project impact.",
    icon: "▤",
    art: "resume",
  },
  {
    title: "Career Preparation",
    description: "Prepare for technical interviews, aptitude rounds, and HR panels.",
    icon: "◎",
    art: "career",
  },
];

const careerTools = [
  {
    icon: "♧",
    title: "Career Roadmaps",
    description: "Step-by-step role pathways for AI, Full-Stack, and Data careers.",
  },
  {
    icon: "▣",
    title: "SWOT Analysis",
    description: "Guided self-assessment to identify strengths and close skill gaps.",
  },
  {
    icon: "▤",
    title: "Resume Building",
    description: "ATS-optimized templates reviewed by hiring engineering leads.",
  },
  {
    icon: "↗",
    title: "LinkedIn Guidance",
    description: "Profile positioning and project storytelling to attract recruiters.",
  },
  {
    icon: "⬡",
    title: "Portfolio Development",
    description: "Deploy live GitHub repositories and case studies that prove skill.",
  },
  {
    icon: "♙",
    title: "Interview Preparation",
    description: "Mock technical interviews, coding drills, and behavioral feedback.",
  },
];

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <div className="brand-content">
          <Image
            src="/amicslogo.png"
            alt="AMICS Global Logo"
            width={200}
            height={90}
            className="brand-logo"
            priority
          />

          
        </div>
      </a>


     <nav className="nav-links">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#courses" className="nav-link">Upskills</a>
          <a href="#about" className="nav-link">Career Guidance</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

      <a href="#login" className="nav-button">
        Login →
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">

        {/* LEFT SIDE - HERO CONTENT */}
        <div className="hero-copy">

          <span className="hero-label">
            ✧ &nbsp; Upskills & Career Guidance
          </span>

          <h1>
            Learn Skills.
            <br />
            Build Your Future.
          </h1>

          <p>
            Master beginner-friendly technical skills and follow
            step-by-step career guidance to move confidently from
            college to your first tech role.
          </p>

          <div className="hero-actions">

            <a href="#upskills" className="btn btn-white">
              Explore Skills <span>→</span>
            </a>

            <a href="#career" className="btn btn-outline">
              Career Guidance
            </a>

          </div>
        </div>

        {/* RIGHT SIDE - 3D SWIPEABLE CARDS */}
        <div className="hero-carousel-container">
          <HeroShowcase />
        </div>

      </div>
    </section>
    
  );
}

function IntroSession() {
  return (
    <section className="intro-section" id="courses">
      <div className="intro-card">
        <div className="intro-copy">
          <span className="small-pill">◉ &nbsp; Intro Session · 3 Min</span>
          <h2>Watch the Intro Session</h2>
          <p>
            Get a quick guided walkthrough of how our beginner-friendly
            upskill tracks, 3D learning modules, and career guidance
            help you move from college to your first tech role.
          </p>
          <a href="#intro-video" className="btn btn-primary">
            ▶ &nbsp; Watch Intro Session
          </a>
        </div>

        <div className="video-preview" id="intro-video">
          <div className="video-art">
            <span className="video-device">▱</span>
            <span className="video-play">▶</span>
            <div className="video-bottom">
              <span>AMICS Portal Walkthrough</span>
              <span className="duration">03:15</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CourseSection() {
  return (
    <section className="courses-section" id="upskills">
      <div className="section-heading">
        <div>
          <span className="eyebrow">UPSKILL TRACKS</span>
          <h2>Beginner-Friendly<br />Technical & Career Upskills</h2>
        </div>
        <a href="/upskills" className="btn btn-primary explore-all">
          Explore All Skills &nbsp; →
        </a>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.title}>
            <div className={`course-art art-${course.art}`}>
              <span>{course.icon}</span>
            </div>
            <div className="course-content">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-actions">
                <a href={`/upskills/${course.art}`} className="btn btn-primary">
                  Explore Skill
                </a>
                <a href="#intro-video" className="watch-link">
                  ◉ &nbsp; Watch Intro
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CareerSection() {
  return (
    <section className="career-section" id="career">
      <div className="section-heading career-heading">
        <div>
          <span className="eyebrow">CAREER GUIDANCE</span>
          <h2>End-to-End Career Acceleration Toolkit</h2>
        </div>
      </div>

      <div className="career-grid">
        {careerTools.map((tool) => (
          <article className="career-card" key={tool.title}>
            <div className="career-icon">{tool.icon}</div>
            <h3>{tool.title}</h3>
            <p>{tool.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer className="site-footer" id="about">

      {/* MAIN FOOTER */}
      <div className="footer-container">

        {/* COLUMN 1 - ABOUT AMICS */}
        <div className="footer-about">

          <Image
            src="/amicslogo.png"
            alt="AMICS Global Logo"
            width={170}
            height={80}
            className="footer-logo"
          />

          <p>
            Empowering students and fresh graduates with
            beginner-friendly technical upskills, industry
            exposure, and career-ready internships.
          </p>

          <h4>From Code to Consulting Excellence.</h4>

          <p>
            Training and consulting for a confident,
            job-ready future.
          </p>

        </div>

        {/* COLUMN 2 - QUICK LINKS */}
        <div className="footer-links">

          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#courses">Upskills</a></li>
            <li><a href="#career">Career Guidance</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

        </div>

        {/* COLUMN 3 - CONTACT US */}
        <div className="footer-contact" id="contact">

          <h3>Contact Us</h3>

          <div className="footer-contact-details">

            <p>
              📍 Trivandrum &amp; Thiruvalla, Kerala
            </p>

            <a href="tel:+918075519921">
              📞 +91 8075519921
            </a>

            <a href="mailto:info@amicsglobal.com">
              ✉️ info@amicsglobal.com
            </a>

            <a
              href="mailto:support@amicsglobal.com"
            >
              🛠️support@amicsglobal.com
            </a>

            <a
              href="https://wa.me/918075519921"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp"
            >
              Connect on WhatsApp →
            </a>

          </div>

        </div>

      </div>

      {/* COPYRIGHT BOTTOM BAR */}
      <div className="footer-bottom">

        <p>
          © 2026 AMICS Global LLP. All Rights Reserved.
        </p>

        <p>
          Designed for Learning. Built for the Future.
        </p>

      </div>

    </footer>
  );
}


export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <IntroSession />
        <CourseSection />
        <CareerSection />
      </main>

      <Footer />
    </>
  );
}