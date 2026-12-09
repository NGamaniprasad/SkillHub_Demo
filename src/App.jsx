import { useState } from "react";
import "./App.css";

const FORM_URL = import.meta.env.VITE_FORMSPREE_URL;

const courses = [
  {
    id: 1,
    icon: "☕",
    title: "Java Full Stack",
    category: "Full Stack",
    description: "Master Java, Spring Boot, React and MySQL.",
    duration: "6 Months",
    level: "Beginner",
    color: "#c2410c",
  },
  {
    id: 2,
    icon: "🐍",
    title: "Python Full Stack",
    category: "Full Stack",
    description: "Build modern applications using Python and Django.",
    duration: "5 Months",
    level: "Beginner",
    color: "#2563eb",
  },
  {
    id: 3,
    icon: "⚛️",
    title: "React Development",
    category: "Frontend",
    description: "Create beautiful and interactive user interfaces.",
    duration: "3 Months",
    level: "Intermediate",
    color: "#0e7490",
  },
  {
    id: 4,
    icon: "🤖",
    title: "Generative AI",
    category: "Artificial Intelligence",
    description: "Explore LLMs, RAG, embeddings and AI applications.",
    duration: "4 Months",
    level: "Intermediate",
    color: "#9333ea",
  },
  {
    id: 5,
    icon: "🎨",
    title: "Web Development",
    category: "Frontend",
    description: "Learn HTML, CSS and modern JavaScript.",
    duration: "3 Months",
    level: "Beginner",
    color: "#db2777",
  },
  {
    id: 6,
    icon: "🗄️",
    title: "SQL & Databases",
    category: "Database",
    description: "Master SQL, database design and optimization.",
    duration: "2 Months",
    level: "Beginner",
    color: "#047857",
  },
];

const categories = [
  "All",
  "Frontend",
  "Full Stack",
  "Artificial Intelligence",
  "Database",
];

const benefits = [
  {
    icon: "💻",
    title: "Practical Learning",
    description: "Explore real-world technologies and skills.",
  },
  {
    icon: "🎯",
    title: "Career Focused",
    description: "Discover industry-relevant technologies.",
  },
  {
    icon: "📱",
    title: "Learn Anywhere",
    description: "Enjoy a responsive experience on every device.",
  },
  {
    icon: "🚀",
    title: "Modern Technology",
    description: "Explore today's software development tools.",
  },
];

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const policies = {
  terms: {
    title: "Terms of Use",
    content: [
      "SkillHub is a frontend demonstration website created for educational and development practice.",
      "Course information is illustrative. No actual enrollment, certification or payment services are provided.",
      "The contact form is intended for legitimate inquiries. Spam and abusive submissions are prohibited.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    content: [
      "When you submit the contact form, your name, email address, subject and message are transmitted to Formspree.",
      "Formspree processes submissions and delivers them to the configured recipient. Information may also be retained in its dashboard.",
      "Do not submit passwords, financial information or other sensitive personal information.",
      "Browser local storage is used to remember your cookie preferences.",
      "The hosting provider may process standard technical request information.",
    ],
  },
  cookies: {
    title: "Cookie Policy",
    content: [
      "SkillHub uses browser local storage to remember your privacy preferences.",
      "This application does not implement advertising or analytics cookies.",
      "Local storage is different from browser cookies.",
      "You can update your preferences using the Cookie Preferences option in the footer.",
    ],
  },
};

function App() {
  // Course search and filtering
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // UI states
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activePolicy, setActivePolicy] = useState(null);

  // Contact form states
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Cookie preference
  const [showCookies, setShowCookies] = useState(() => {
    try {
      return !localStorage.getItem("cookieConsent");
    } catch {
      return true;
    }
  });

  const filteredCourses = courses.filter((course) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query);

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  function handleCookieConsent(choice) {
    try {
      localStorage.setItem("cookieConsent", choice);
    } catch {
      // Storage may be unavailable in some browsers.
    }

    setShowCookies(false);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
    setError("");
  }

  // Actual Formspree integration
  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setSubmitted(false);
    setError("");

    // Validate environment variable
    if (
      !FORM_URL ||
      FORM_URL.includes("YOUR_FORM_ID") ||
      !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(FORM_URL)
    ) {
      setError("Contact form is not configured correctly.");
      return;
    }

    // Trim input values
    const formData = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    // Additional validation
    if (
      formData.name.length < 2 ||
      !formData.email ||
      !formData.subject ||
      formData.message.length < 10
    ) {
      setError("Please enter valid details in all fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(FORM_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setForm(initialForm);
      } else if (response.status === 429) {
        setError("Too many requests. Please try again later.");
      } else {
        const result = await response.json().catch(() => null);

        const message = result?.errors
          ?.map((item) => item.message)
          .join(" ");

        setError(
          message || "Unable to send your message. Please try again."
        );
      }
    } catch {
      setError("Network error. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* NAVBAR */}

      <nav className="navbar">
        <a href="#home" className="logo">
          🎓 Skill<span>Hub</span>
        </a>

        <button
          className="menu-btn"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {["Home", "Courses", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <a
            className="nav-btn"
            href="#courses"
            onClick={() => setMenuOpen(false)}
          >
            Get Started →
          </a>
        </div>
      </nav>

      <main>

        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">
              ✨ Unlock Your Potential
            </span>

            <h1>
              Learn Today.
              <br />
              <span>Lead Tomorrow.</span>
            </h1>

            <p>
              Discover technology courses, build practical skills
              and prepare for your next career opportunity.
              Your future starts here.
            </p>

            <div className="hero-buttons">
              <a className="primary-btn" href="#courses">
                Explore Courses →
              </a>

              <a className="secondary-btn" href="#about">
                Learn More
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="floating-card card-one">
              ⚛️ React.js
            </div>

            <div className="floating-card card-two">
              🐍 Python
            </div>

            <div className="code-window">
              <div className="window-header">
                <span></span>
                <span></span>
                <span></span>
                <small>future.js</small>
              </div>

              <pre>
                <code>{`const future = {
  skills: ["Java", "React"],
  passion: "Technology",
  goal: "Success"
};

learn();
build();
grow();

// Your future starts here 🚀`}</code>
              </pre>
            </div>

            <div className="floating-card card-three">
              🚀 Build Your Future
            </div>
          </div>
        </section>

        {/* STATISTICS */}

        <section className="stats">
          {[
            ["6", "Technology Courses"],
            ["4", "Learning Categories"],
            ["100%", "Frontend Experience"],
            ["24/7", "Explore Online"],
          ].map(([value, label]) => (
            <div key={label}>
              <h2>{value}</h2>
              <p>{label}</p>
            </div>
          ))}
        </section>

        {/* COURSES */}

        <section className="courses section" id="courses">
          <div className="section-heading">
            <span className="section-tag">
              EXPLORE & LEARN
            </span>

            <h2>
              Find Your Next <span>Skill</span>
            </h2>

            <p>
              Discover courses that match your interests.
            </p>
          </div>

          <input
            type="search"
            className="search-input"
            placeholder="🔍 Search courses..."
            aria-label="Search courses"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                aria-pressed={category === item}
                className={category === item ? "selected" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="result-count" aria-live="polite">
            Showing {filteredCourses.length} courses
          </p>

          <div className="course-grid">
            {filteredCourses.map((course) => (
              <article
                className="course-card"
                key={course.id}
                style={{ "--course-color": course.color }}
              >
                <div className="course-banner">
                  <span className="course-icon">
                    {course.icon}
                  </span>

                  <span className="level">
                    {course.level}
                  </span>
                </div>

                <div className="course-content">
                  <span className="category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <div className="course-meta">
                    <span>🕒 {course.duration}</span>
                    <span>💻 Online</span>
                  </div>

                  <button
                    className="course-btn"
                    onClick={() => setSelectedCourse(course)}
                  >
                    View Course →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="empty-state">
              <h2>🔍 No courses found</h2>
              <p>Try another search or category.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* ABOUT */}

        <section className="about section" id="about">
          <div className="section-heading">
            <span className="section-tag">ABOUT US</span>

            <h2>
              Why Choose <span>SkillHub?</span>
            </h2>

            <p>
              SkillHub is a demonstration learning platform
              designed to showcase modern frontend development
              and help learners explore technology career paths.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit) => (
              <article
                className="benefit-card"
                key={benefit.title}
              >
                <span>{benefit.icon}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>

          <div className="about-description">
            <h2>Our Mission</h2>

            <p>
              Our mission is to make technology education
              simple, accessible and practical through
              engaging digital experiences.
            </p>
          </div>
        </section>

        {/* CTA */}

        <section className="cta">
          <h2>Ready to Start Your Learning Journey?</h2>

          <p>Your future starts with your next skill.</p>

          <a href="#courses" className="primary-btn">
            Discover Courses →
          </a>
        </section>

        {/* CONTACT */}

        <section className="contact section" id="contact">
          <div className="section-heading">
            <span className="section-tag">GET IN TOUCH</span>

            <h2>
              Let's <span>Connect</span>
            </h2>

            <p>
              Have questions, suggestions or feedback?
              We'd love to hear from you.
            </p>
          </div>

          <div className="contact-grid">

            <div className="contact-info">
              <h2>Contact Information</h2>

              <p>
                Connect with SkillHub and explore new
                learning opportunities.
              </p>

              <div className="contact-item">
                <span>📧</span>
                <div>
                  <h3>Email</h3>
                  <p>Send us a message using the contact form.</p>
                </div>
              </div>

              <div className="contact-item">
                <span>📍</span>
                <div>
                  <h3>Location</h3>
                  <p>Bengaluru, Karnataka, India</p>
                </div>
              </div>

              <div className="contact-item">
                <span>🌐</span>
                <div>
                  <h3>Website</h3>
                  <p>SkillHub Learning Platform</p>
                </div>
              </div>

              <div className="contact-item">
                <span>👨‍💻</span>

                <div>
                  <h3>Developer</h3>

                  <a
                    href="https://prasad-full-stack-dev.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Developer Portfolio ↗
                  </a>
                </div>
              </div>
            </div>

            {/* REAL CONTACT FORM */}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              aria-busy={loading}
            >
              <h2>Send a Message</h2>

              <p className="form-description">
                Fill out the form below to contact us.
              </p>

              <fieldset disabled={loading}>
                <label htmlFor="name">
                  Full Name *
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  required
                />

                <label htmlFor="email">
                  Email Address *
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />

                <label htmlFor="subject">
                  Subject *
                </label>

                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select a subject
                  </option>

                  <option value="Course Inquiry">
                    Course Inquiry
                  </option>

                  <option value="Technical Support">
                    Technical Support
                  </option>

                  <option value="Feedback">
                    Feedback
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>

                <label htmlFor="message">
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={handleChange}
                  minLength={10}
                  maxLength={1000}
                  required
                />

                <span className="character-count">
                  {form.message.length}/1000
                </span>

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Sending Message...
                    </>
                  ) : (
                    "Send Message →"
                  )}
                </button>
              </fieldset>

              {submitted && (
                <div
                  className="success-message"
                  role="status"
                >
                  ✅ Thank you! Your message has been
                  submitted successfully.
                </div>
              )}

              {error && (
                <div
                  className="error-message"
                  role="alert"
                >
                  ❌ {error}
                </div>
              )}

              <small className="form-note">
                Your information is processed through Formspree
                to deliver your message. Please read our{" "}

                <button
                  type="button"
                  className="inline-link"
                  onClick={() => setActivePolicy("privacy")}
                >
                  Privacy Policy
                </button>
                .
              </small>
            </form>
          </div>
        </section>

        {/* POLICIES */}

        <section className="policies section">
          <div className="section-heading">
            <span className="section-tag">
              TRANSPARENCY
            </span>

            <h2>
              Website <span>Policies</span>
            </h2>
          </div>

          {Object.entries(policies).map(([key, policy]) => (
            <details key={key}>
              <summary>{policy.title}</summary>

              <p>{policy.content[0]}</p>

              <button
                className="policy-btn"
                onClick={() => setActivePolicy(key)}
              >
                Read Full Policy
              </button>
            </details>
          ))}
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h2>🎓 SkillHub</h2>

            <p>Learn. Build. Grow.</p>

            <p>
              A modern learning platform built using
              React.js and JavaScript.
            </p>

            <a
              className="portfolio-link"
              href="https://prasad-full-stack-dev.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Developer Portfolio ↗
            </a>
          </div>

          <div>
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#courses">Courses</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div>
            <h3>Legal</h3>

            {Object.entries(policies).map(([key, policy]) => (
              <button
                key={key}
                onClick={() => setActivePolicy(key)}
              >
                {policy.title}
              </button>
            ))}

            <button onClick={() => setShowCookies(true)}>
              Cookie Preferences
            </button>
          </div>

          <div>
            <h3>Technologies</h3>
            <p>⚛️ React.js</p>
            <p>⚡ Vite</p>
            <p>💻 JavaScript & CSS3</p>
            <p>📧 Formspree</p>
            <p>▲ Vercel Deployment</p>
          </div>
        </div>

        <div className="copyright">
          <p>
            © {new Date().getFullYear()} SkillHub.
            All rights reserved.
          </p>

          <p>Designed & Developed by Prasad ❤️</p>
        </div>
      </footer>

      {/* COURSE DETAILS MODAL */}

      {selectedCourse && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedCourse(null)}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCourse.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              aria-label="Close course details"
              onClick={() => setSelectedCourse(null)}
            >
              ×
            </button>

            <span className="modal-icon">
              {selectedCourse.icon}
            </span>

            <h2>{selectedCourse.title}</h2>

            <p>{selectedCourse.description}</p>
            <p>Duration: {selectedCourse.duration}</p>
            <p>Level: {selectedCourse.level}</p>
            <p>Category: {selectedCourse.category}</p>

            <p>This is a demonstration course.</p>

            <button
              className="modal-btn"
              onClick={() => setSelectedCourse(null)}
            >
              Back to Courses
            </button>
          </section>
        </div>
      )}

      {/* POLICY MODAL */}

      {activePolicy && (
        <div
          className="modal-overlay"
          onClick={() => setActivePolicy(null)}
        >
          <section
            className="modal policy-modal"
            role="dialog"
            aria-modal="true"
            aria-label={policies[activePolicy].title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              aria-label="Close policy"
              onClick={() => setActivePolicy(null)}
            >
              ×
            </button>

            <h2>{policies[activePolicy].title}</h2>

            {policies[activePolicy].content.map((text, index) => (
              <p key={index}>{text}</p>
            ))}

            {activePolicy === "privacy" && (
              <a
                href="https://formspree.io/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Formspree Privacy Policy ↗
              </a>
            )}

            {activePolicy === "cookies" && (
              <button
                className="modal-btn"
                onClick={() => {
                  setActivePolicy(null);
                  setShowCookies(true);
                }}
              >
                Manage Preferences
              </button>
            )}

            <button
              className="modal-btn"
              onClick={() => setActivePolicy(null)}
            >
              Close
            </button>
          </section>
        </div>
      )}

      {/* COOKIE BANNER */}

      {showCookies && (
        <aside className="cookie-banner">
          <div>
            <h3>🍪 Your Privacy Matters</h3>

            <p>
              We use local storage to remember your
              preferences. Read our{" "}

              <button
                className="inline-link"
                onClick={() => setActivePolicy("cookies")}
              >
                Cookie Policy
              </button>
              .
            </p>
          </div>

          <div className="cookie-actions">
            <button
              className="reject-btn"
              onClick={() => handleCookieConsent("rejected")}
            >
              Reject Optional
            </button>

            <button
              className="accept-btn"
              onClick={() => handleCookieConsent("accepted")}
            >
              Accept All
            </button>
          </div>
        </aside>
      )}
    </>
  );
}

export default App;
