import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";

import ScrollToTop from "react-scroll-to-top";
import ProfileImage from "../assets/AboutMeImages/me_for_portfolio.jpeg";
import StudiesImage from "../assets/AboutMeImages/me2.jpg";
import HobbiesImage from "../assets/AboutMeImages/meclimbing.jpg";

import "./AboutStyles.css";

const experiences = [
  {
    date: "May 2024 – Oct 2026",
    title: "Full Stack Developer Trainee",
    organization: "Nokia",
    description: "Worked as a Full-Stack Developer, contributing to the development of a web-based test planning tool.",
    details: "MongoDB, JFrog Artifactory, Cursor AI, Playwright, Angular, Test Analysis, API, Python, TypeScript, Microsoft 365 Copilot",
  },
  {
    date: "Jan 2024 – Apr 2024",
    title: "Mover",
    organization: "Niemi Palvelut Oy",
    description: "Handled furniture and equipment transportation, loading, unloading, and customer service while ensuring safe and efficient moves.",
    details: "Long Distance Moving, Residential Moving, Commercial Moving",
  },
  {
    date: "Apr 2023 – Dec 2023",
    title: "Test Software Developer Trainee",
    organization: "Nokia",
    description: "Worked with CI/CD pipelines using YAML and Jenkins, and optimized and refactored test software code to improve code quality and maintainability.",
    details: "YAML, Jenkins, CI/CD, Python, Git",
  },
  {
    date: "Dec 2021 – Feb 2022",
    title: "UI/UX Designer Trainee",
    organization: "F-Secure Corporation",
    description: "Researched potential improvements and discussed ideas with the team. Gained insight into UI/UX design practices and collaborative design processes.",
    details: "Design, Communication, Teamwork, English",
  },
];

const About = () => {
  return (
    <div>
      <ScrollToTop
        smooth
        top={20}
        className="scroll-top-btn"
        color="#0f172a"
        component={(
          <svg viewBox="0 0 24 24" aria-hidden="true" className="scroll-top-icon">
            <path d="M12 19V5" />
            <path d="M5 12l7-7 7 7" />
          </svg>
        )}
      />
      <Navbar/>
      <main className="about-page">
        <section className="about-section about-section--image-right" aria-labelledby="about-title">
          <div className="about-copy">
            <p className="about-eyebrow">About me</p>
            <h1 id="about-title">Who am I?</h1>
            <div className="about-description">
              <p>
                Technology enthusiast who enjoys the creative freedom AI brings to software development, 
                allowing me to focus more on system architecture and the bigger picture instead of spending 
                two days hunting down a single bug.
              </p>

              <p>
                I focus on improving my prompt engineering skills, experimenting with different AI agents, 
                and configuring their capabilities and constraints. Beyond AI, I work on developing skills 
                I believe are increasingly important in software development, such as code review, 
                architectural thinking and cybersecurity.
              </p>
            </div>
          </div>
          <div className="about-photo-container">
            <img
              src={ProfileImage}
              alt="Katarina hiking outdoors"
              className="about-photo"
            />
          </div>
        </section>

        <section className="about-section about-section--image-left" aria-labelledby="studies-title">
          <div className="about-photo-container">
            <img
              src={StudiesImage}
              alt="Elements of AI certificate"
              className="about-photo about-photo--contain"
            />
          </div>
          <div className="about-copy">
            <p className="about-eyebrow">Education</p>
            <h1 id="studies-title">Where do I aim?</h1>
            <div className="about-description">
              <p>
                I am currently studying Information Technology at Oulu University
                of Applied Sciences, with a focus on software engineering and
                practical development.
              </p>
              <p>
                Earlier, I studied software development at Oulu Vocational
                College, where I built a strong foundation in programming,
                game development and technical problem-solving.
              </p>
              <p>
                My goal is to shift towards more hands-on technical work, 
                particularly embedded systems and projects involving electronics. 
                I'm also very interested in cybersecurity and would like 
                to explore that field further.
              </p>
            </div>
          </div>
        </section>

        <section className="about-section about-section--image-right" aria-labelledby="hobbies-title">
          <div className="about-copy">
            <p className="about-eyebrow">Life outside work</p>
            <h1 id="hobbies-title">What do I do with <br /> my adult money?</h1>
            <div className="about-description">
              <p>
                I enjoy outdoor activities and cultural events, ranging 
                from snowboarding and climbing to musical theatre. My 
                main sporting hobbies include climbing, paragliding, and swimming.
              </p>
              <p>
                I am also part of Pahkispeksi, the University of Oulu's 
                musical spectacle production team. In addition, I enjoy 
                volunteering at various events.
              </p>
              <p>
                I like tinkering with electronics and building practical
                projects, as well as exploring the creative and technical
                sides of new tools and technologies.
              </p>
              <p>
                During the summer, you can often find me exploring random 
                mountain spots and car camping in my Meriva. 🚗
              </p>
            </div>
          </div>
          <div className="about-photo-container">
            <img
              src={HobbiesImage}
              alt="Electronic tinkering setup"
              className="about-photo"
            />
          </div>
        </section>

        <section className="about-experience" aria-labelledby="experience-title">
          <p className="about-eyebrow">Career</p>
          <h1 id="experience-title" className="about-experience-heading">Professional experience</h1>
          <div className="about-experience-list">
            {experiences.map((experience) => (
              <article className="about-experience-entry" key={`${experience.organization}-${experience.date}`}>
                <div className="about-experience-details">
                  <time className="about-experience-date">{experience.date}</time>
                  <h2>{experience.title}</h2>
                  <p className="about-experience-description">{experience.description}</p>
                  <p className="about-experience-tags">{experience.details}</p>
                </div>
                <h3 className="about-experience-company">{experience.organization}</h3>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  )
}

export default About