import React, { useState, useEffect } from "react";

// --- WARM EDITORIAL COLOR PALETTE ---
const BG = "#fcfaf7";          // Warm Linen White
const CARD_BG = "#f5f0eb";     // Soft Cream
const ESPRESSO = "#2c1e18";    // Rich Deep Espresso Brown
const TERRACOTTA = "#a65b38";  // Warm Terracotta Accent
const SLATE_WARM = "#6b5d55";   // Muted Warm Secondary Text
const BORDER_WARM = "#e3dad1";  // Subtle Sand Border

const skills = [
  {
    icon: "🐍",
    name: "Python for Data Analytics",
    desc: "Data cleaning, transformation, and exploratory data analysis (EDA) using Pandas and NumPy to uncover trends.",
    tags: ["Pandas", "NumPy", "Data Cleaning", "Python"]
  },
  {
    icon: "📊",
    name: "Data Visualization & Dashboards",
    desc: "Building interactive, user-friendly dashboards that transform complex numbers into executive visual stories.",
    tags: ["Streamlit", "Power BI", "Matplotlib", "Seaborn"]
  },
  {
    icon: "🗄️",
    name: "SQL & Relational Databases",
    desc: "Querying relational databases, joining datasets, and structuring data pipelines for clean reporting.",
    tags: ["SQL", "Data Extraction", "Database Querying", "SQLite"]
  },
  {
    icon: "🛍️",
    name: "SME Strategy & Business Audits",
    desc: "Analyzing retail, customer, and content performance metrics to give small businesses data-backed growth strategies.",
    tags: ["Market Intelligence", "Retail Analytics", "Content Strategy", "SME Audits"]
  },
  {
    icon: "📋",
    name: "Spreadsheet & Financial Analytics",
    desc: "Structuring dynamic Excel and Google Sheets models for operational tracking, cohort metrics, and financial forecasting.",
    tags: ["Excel", "Financial Modeling", "Cohort Metrics", "Google Sheets"]
  }
];

const projects = [
  {
    num: "01",
    title: "Fashion Brand Data & Content Strategy Hub",
    role: "Analytics Strategist · Market Intelligence",
    appUrl: "https://fashionbranddatacontentstrategy-pxvryt3ns9jpgcprr5u2fb.streamlit.app/",
    githubUrl: "https://github.com/patience-og/fashion_brand_data_content_strategy",
    problem: "Emerging fashion brands often make inventory and content marketing decisions based on guesswork rather than clear customer purchasing behavior.",
    approach: "Analyzed customer engagement, product interaction metrics, and sales patterns using Python and Pandas. Integrated findings into an interactive Streamlit dashboard.",
    recommendations: "Focus promotional spend on high-performing product categories, align social content schedules with peak engagement hours, and eliminate low-converting inventory lines.",
    takeaways: "Mastered bridging technical data visualization with real-world business and marketing content strategy."
  },
  {
    num: "02",
    title: "Maize Yield Analytics & Regional Insights (Uasin Gishu)",
    role: "Data Analyst · Predictive Regional Analytics",
    appUrl: "https://maizeyieldprediction-kujseettxbbr5yg2yzqixa.streamlit.app/",
    githubUrl: "https://github.com/patience-2510789/maize_yield_prediction",
    problem: "Agricultural planning in Uasin Gishu County requires clearer data-driven insights into how soil and seasonal variables impact crop yield volumes.",
    approach: "Cleaned and aggregated historical regional agricultural and climate datasets using Pandas and NumPy. Built a predictive regression interface in Streamlit.",
    recommendations: "Provide localized yield projections to farmers to optimize fertilizer distribution, timing, and harvesting schedules across seasonal shifts.",
    takeaways: "Learned how regional data analysis directly supports agricultural policy and local supply chain optimization."
  },
  {
    num: "03",
    title: "Financial Psychology & Consumer Behavioral Insights",
    role: "Data Analyst · Behavioral Survey Analytics",
    appUrl: "https://financialpsychologydata-99igrmpekfswzwdrcufi7g.streamlit.app/",
    githubUrl: "https://github.com/patience-og/financial_psychology_data",
    problem: "Financial institutions struggle to understand the psychological triggers behind financial stress and money management habits across demographics.",
    approach: "Processed multidimensional financial capability survey data, performing EDA and building dynamic charts in Matplotlib, Seaborn, and Streamlit.",
    recommendations: "Tailor consumer financial literacy campaigns around specific demographic stress points and offer personalized financial coaching workflows.",
    takeaways: "Gained expertise in translating qualitative survey responses and behavioral metrics into executive charts."
  },
  {
    num: "04",
    title: "Fintech Customer Retention & RFM Analytics",
    role: "Analytics Strategist · Cohort Analytics",
    appUrl: null,
    githubUrl: "https://github.com/patience-og/fintech-sql-analytics",
    problem: "A growing digital wallet platform experienced sudden user churn without knowing which customer segments were dropping off.",
    approach: "Queried transaction logs using SQL, applying Recency, Frequency, and Monetary (RFM) segmentation to track monthly user activity cohorts.",
    recommendations: "Trigger re-engagement campaigns for 'At-Risk' users and offer VIP loyalty perks to 'Champions' before platform drop-off occurs.",
    takeaways: "Deepened practical SQL skills for cohort analysis and customer lifecycle segmentation."
  },
  {
    num: "05",
    title: "AI Plant Pathology Diagnostic Tool",
    role: "Data & Pathology Analytics Tool",
    appUrl: "https://plantdiseasedetector-mmazqfday2pczcv8yawd98.streamlit.app/",
    githubUrl: "https://github.com/patience-og/plantdiseasedetector",
    problem: "Early crop disease identification is critical to preventing widespread agricultural loss, yet expert physical inspection is often slow and expensive.",
    approach: "Processed leaf image datasets to build an automated diagnostic engine hosted in an accessible Streamlit web portal.",
    recommendations: "Deploy real-time diagnostic tools to field officers to allow instant isolation of crop threats and immediate treatment protocols.",
    takeaways: "Gained experience in handling image classification data and building accessible web applications for end-users."
  }
];

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: BG, color: ESPRESSO, fontFamily: "'Plus Jakarta Sans', sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${BG}; }
        ::-webkit-scrollbar-thumb { background: ${BORDER_WARM}; border-radius: 999px; }
        .editorial-title { fontFamily: 'Playfair Display', serif; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, width: "100%", zIndex: 300,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "1.2rem 3rem", background: scrolled ? "rgba(252,250,247,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none", borderBottom: `1px solid ${BORDER_WARM}`,
        transition: "all 0.3s"
      }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem", color: ESPRESSO, letterSpacing: "0.02em" }}>
          Oduori Patience Gatwiri
        </span>
        <div style={{ display: "flex", gap: "2.2rem" }}>
          {["about", "capabilities", "projects", "credentials", "contact"].map((s) => (
            <button key={s} onClick={() => go(s)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: "0.82rem", color: SLATE_WARM, fontWeight: 600,
              textTransform: "uppercase", letterSpacing: "0.08em"
            }}>
              {s}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="about" style={{ padding: "9rem 3rem 5rem", maxWidth: 1100, margin: "0 auto", minHeight: "90vh", display: "flex", alignItems: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Data Analytics & Business Strategy Specialist
            </div>
            <h1 className="editorial-title" style={{ fontSize: "clamp(2.5rem, 5vw, 3.8rem)", fontWeight: 800, lineHeight: 1.15, color: ESPRESSO, marginBottom: "1.5rem" }}>
              Oduori Patience Gatwiri
            </h1>
            <p style={{ fontSize: "1.1rem", color: SLATE_WARM, lineHeight: 1.8, marginBottom: "2rem", fontWeight: 400 }}>
              I help businesses and organizations turn raw data into strategic growth, optimizing decision-making through actionable analytics, market intelligence, and custom dashboarding.
            </p>
            <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap" }}>
              <button onClick={() => go("projects")} style={{ background: ESPRESSO, color: BG, padding: "0.9rem 2.2rem", borderRadius: 4, border: "none", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.05em" }}>
                Explore Case Studies
              </button>
              <button onClick={() => go("contact")} style={{ background: "transparent", color: ESPRESSO, padding: "0.9rem 2.2rem", borderRadius: 4, border: `1px solid ${ESPRESSO}`, cursor: "pointer", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.05em" }}>
                Get In Touch
              </button>
            </div>
          </div>

          {/* PROFILE IMAGE FRAME */}
<div style={{ position: "relative" }}>
  <div style={{
    width: "100%", 
    height: 480, 
    borderRadius: 12, 
    background: CARD_BG,
    border: `1px solid ${BORDER_WARM}`, 
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(44,30,24,0.08)"
  }}>
    <img 
  src="/profile.jpeg" 
  alt="Oduori Patience Gatwiri" 
  style={{ 
    width: "100%", 
    height: "100%", 
    objectFit: "cover", 
    objectPosition: "top center" 
  }} 
/>
  </div>
</div>
        </div>
      </section>

      {/* VALUE PROPOSITION / NARRATIVE */}
      <section style={{ padding: "5rem 3rem", background: CARD_BG, borderTop: `1px solid ${BORDER_WARM}`, borderBottom: `1px solid ${BORDER_WARM}` }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2 className="editorial-title" style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1.5rem" }}>
            Why Data Analytics Matters for Growing Businesses
          </h2>
          <p style={{ fontSize: "1.05rem", color: SLATE_WARM, lineHeight: 1.85, fontWeight: 400 }}>
            In modern retail, fintech, and agriculture, relying on intuition alone leads to costly operational mistakes. I focus on cleaning raw dataset noise, analyzing consumer behavior, and delivering clean, clear decision-support tools so stakeholders can act with confidence.
          </p>
        </div>
      </section>

      {/* CAPABILITIES / SKILLS */}
      <section id="capabilities" style={{ padding: "6rem 3rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
          Capabilities
        </div>
        <h2 className="editorial-title" style={{ fontSize: "2.4rem", fontWeight: 700, marginBottom: "3rem" }}>
          Core Analytics Competencies
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {skills.map((s, i) => (
            <div key={i} style={{ background: CARD_BG, border: `1px solid ${BORDER_WARM}`, borderRadius: 8, padding: "2rem" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{s.icon}</div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.6rem", color: ESPRESSO }}>{s.name}</h3>
              <p style={{ fontSize: "0.9rem", color: SLATE_WARM, lineHeight: 1.65, marginBottom: "1.2rem" }}>{s.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {s.tags.map(t => (
                  <span key={t} style={{ fontSize: "0.7rem", background: BG, border: `1px solid ${BORDER_WARM}`, color: ESPRESSO, padding: "0.2rem 0.6rem", borderRadius: 4, fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="projects" style={{ padding: "6rem 3rem", background: CARD_BG, borderTop: `1px solid ${BORDER_WARM}` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Case Studies
          </div>
          <h2 className="editorial-title" style={{ fontSize: "2.4rem", fontWeight: 700, marginBottom: "3rem" }}>
            Featured Analytics Projects
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {projects.map((p, i) => (
              <div key={i} style={{ background: BG, border: `1px solid ${BORDER_WARM}`, borderRadius: 10, padding: "2.5rem", boxShadow: "0 10px 30px rgba(44,30,24,0.03)" }}>
                <div style={{ fontSize: "0.75rem", color: TERRACOTTA, fontWeight: 700, letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                  CASE STUDY / {p.num}
                </div>
                <h3 className="editorial-title" style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.3rem" }}>{p.title}</h3>
                <div style={{ fontSize: "0.85rem", color: SLATE_WARM, fontWeight: 600, marginBottom: "1.8rem" }}>{p.role}</div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.8rem" }}>
                  <div style={{ background: CARD_BG, padding: "1.2rem", borderRadius: 6, border: `1px solid ${BORDER_WARM}` }}>
                    <strong style={{ fontSize: "0.85rem", color: ESPRESSO, display: "block", marginBottom: "0.4rem" }}>🎯 Problem Statement</strong>
                    <p style={{ fontSize: "0.88rem", color: SLATE_WARM, lineHeight: 1.6 }}>{p.problem}</p>
                  </div>
                  <div style={{ background: CARD_BG, padding: "1.2rem", borderRadius: 6, border: `1px solid ${BORDER_WARM}` }}>
                    <strong style={{ fontSize: "0.85rem", color: ESPRESSO, display: "block", marginBottom: "0.4rem" }}>🛠️ Analytical Approach</strong>
                    <p style={{ fontSize: "0.88rem", color: SLATE_WARM, lineHeight: 1.6 }}>{p.approach}</p>
                  </div>
                  <div style={{ background: CARD_BG, padding: "1.2rem", borderRadius: 6, border: `1px solid ${BORDER_WARM}` }}>
                    <strong style={{ fontSize: "0.85rem", color: ESPRESSO, display: "block", marginBottom: "0.4rem" }}>💡 Strategic Recommendations</strong>
                    <p style={{ fontSize: "0.88rem", color: SLATE_WARM, lineHeight: 1.6 }}>{p.recommendations}</p>
                  </div>
                  <div style={{ background: CARD_BG, padding: "1.2rem", borderRadius: 6, border: `1px solid ${BORDER_WARM}` }}>
                    <strong style={{ fontSize: "0.85rem", color: ESPRESSO, display: "block", marginBottom: "0.4rem" }}>🎓 Key Takeaways</strong>
                    <p style={{ fontSize: "0.88rem", color: SLATE_WARM, lineHeight: 1.6 }}>{p.takeaways}</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1rem" }}>
                  {p.appUrl && (
                    <a href={p.appUrl} target="_blank" rel="noreferrer" style={{ background: ESPRESSO, color: BG, padding: "0.5rem 1.2rem", borderRadius: 4, textDecoration: "none", fontSize: "0.8rem", fontWeight: 600 }}>
                      Live App ↗
                    </a>
                  )}
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{ background: "transparent", border: `1px solid ${ESPRESSO}`, color: ESPRESSO, padding: "0.5rem 1.2rem", borderRadius: 4, textDecoration: "none", fontSize: "0.8rem", fontWeight: 600 }}>
                    Source Code ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section id="credentials" style={{ padding: "6rem 3rem", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
          Credentials
        </div>
        <h2 className="editorial-title" style={{ fontSize: "2.4rem", fontWeight: 700, marginBottom: "3rem" }}>
          Education & Certifications
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ background: CARD_BG, border: `1px solid ${BORDER_WARM}`, borderRadius: 8, padding: "2rem" }}>
            <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, marginBottom: "0.3rem" }}>ACADEMIC DEGREE</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Bachelor of Science in Data Science</h3>
            <p style={{ fontSize: "0.9rem", color: SLATE_WARM, marginTop: "0.3rem" }}>KCA University · Nairobi, Kenya (In Progress)</p>
          </div>

          <div style={{ background: CARD_BG, border: `1px solid ${BORDER_WARM}`, borderRadius: 8, padding: "2rem" }}>
            <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, marginBottom: "0.3rem" }}>BOOTCAMP CERTIFICATION</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Data Science & Machine Learning Intensive Certification</h3>
            <p style={{ fontSize: "0.9rem", color: SLATE_WARM, marginTop: "0.3rem" }}>GOMYCODE Kenya · Completed December 2025</p>
          </div>

          <div style={{ background: CARD_BG, border: `1px solid ${BORDER_WARM}`, borderRadius: 8, padding: "2rem" }}>
            <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, marginBottom: "0.3rem" }}>PROFESSIONAL CERTIFICATION</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Professional Data Analytics & Science Certification</h3>
            <p style={{ fontSize: "0.9rem", color: SLATE_WARM, marginTop: "0.3rem" }}>Coursera</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "6rem 3rem", background: CARD_BG, borderTop: `1px solid ${BORDER_WARM}` }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "0.8rem", color: TERRACOTTA, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Professional Status: Ready For Work
          </div>
          <h2 className="editorial-title" style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "1rem" }}>
            Let's Build Strategic Value
          </h2>
          <p style={{ fontSize: "1rem", color: SLATE_WARM, marginBottom: "2.5rem" }}>
            Available for Data Analytics roles, SME business intelligence audits, and strategy consulting.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap", marginBottom: "3rem" }}>
            <a href="mailto:oduoripatience@gmail.com" style={{ background: ESPRESSO, color: BG, padding: "0.9rem 2rem", borderRadius: 4, textDecoration: "none", fontWeight: 600, fontSize: "0.85rem" }}>
              Email Me directly
            </a>
            <a href="https://www.linkedin.com/in/thatdatagirlpatience" target="_blank" rel="noreferrer" style={{ background: "transparent", border: `1px solid ${ESPRESSO}`, color: ESPRESSO, padding: "0.9rem 2rem", borderRadius: 4, textDecoration: "none", fontWeight: 600, fontSize: "0.85rem" }}>
              LinkedIn Profile ↗
            </a>
            <a href="https://github.com/patience-og" target="_blank" rel="noreferrer" style={{ background: "transparent", border: `1px solid ${ESPRESSO}`, color: ESPRESSO, padding: "0.9rem 2rem", borderRadius: 4, textDecoration: "none", fontWeight: 600, fontSize: "0.85rem" }}>
              GitHub Repositories ↗
            </a>
          </div>

          <div style={{ fontSize: "0.85rem", color: SLATE_WARM }}>📍 Based in Nairobi, Kenya</div>
        </div>
      </section>

    {/* FOOTER */}
      <footer style={{ padding: "2rem 3rem", textAlign: "center", borderTop: `1px solid ${BORDER_WARM}`, fontSize: "0.8rem", color: SLATE_WARM }}>
        © 2026 Oduori Patience Gatwiri. All rights reserved.
      </footer>
    </div>
  );
}