import React from "react";

export default function App() {
  return (
    <div className="portfolio-container">
      {/* HEADER / NAVIGATION */}
      <header>
        <div className="brand-title">Oduori Patience Gatwiri</div>
        <nav>
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#projects">Case Studies</a>
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero-grid" id="about">
        <div>
          <span style={{ color: "var(--accent-terracotta)", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", fontSize: "0.85rem", display: "block", marginBottom: "0.5rem" }}>
            Data Analytics & Business Strategy Specialist
          </span>
          <h1 className="hero-title">
            Turning raw data into strategic business growth.
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", marginBottom: "1.5rem" }}>
            I help businesses and organizations turn raw data into strategic growth, optimizing decision-making through actionable analytics, market intelligence, and custom dashboarding.
          </p>
          <div className="btn-group">
            <a href="#projects" className="btn-primary">Explore Case Studies</a>
            <a href="#contact" className="btn-secondary">Get In Touch</a>
          </div>
        </div>

        <div className="profile-img-container">
          <img 
            src="/profile.jpeg" 
            alt="Oduori Patience Gatwiri" 
          />
        </div>
      </section>

      {/* ABOUT & VALUE PROPOSITION */}
      <section>
        <h2 className="section-title">Strategic Value & Mission</h2>
        <div className="card" style={{ padding: "2rem" }}>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem", color: "var(--accent-espresso)", marginBottom: "1rem" }}>
            Bridging the Gap Between Complex Metrics & Executive Action
          </h3>
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", marginBottom: "1rem" }}>
            In fast-paced business environments, gut feelings and unstructured spreadsheets lead to costly operational missteps. As a Data Analytics & Decision Intelligence Strategist, I engineer scalable data pipelines, clean complex relational datasets, and transform abstract figures into visual decision frameworks.
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem" }}>
            Whether auditing SME revenue streams, evaluating regional agricultural productivity, or modeling customer churn metrics, my target is singular: replacing uncertainty with verifiable, data-backed strategy.
          </p>
        </div>
      </section>

      {/* CAPABILITIES SECTION */}
      <section id="capabilities">
        <h2 className="section-title">Core Capabilities</h2>
        <div className="grid-3col">
          <div className="card">
            <h3 style={{ fontSize: "1.15rem", marginBottom: "0.5rem", color: "var(--accent-espresso)" }}>1. Python for Analytics</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Automated data cleaning, statistical modeling, exploratory analysis, and data restructuring utilizing Pandas, NumPy, and Scikit-Learn.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: "1.15rem", marginBottom: "0.5rem", color: "var(--accent-espresso)" }}>2. Visualization & Dashboards</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Architecting intuitive interactive web apps and executive reporting tools using Streamlit, Power BI, Matplotlib, and Seaborn.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: "1.15rem", marginBottom: "0.5rem", color: "var(--accent-espresso)" }}>3. SQL & Relational Databases</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Database querying, complex data extraction, filtering, and joining unstructured business records into clean analytical tables.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: "1.15rem", marginBottom: "0.5rem", color: "var(--accent-espresso)" }}>4. SME Strategy & Audits</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Retail analytics, inventory optimization, market intelligence, visual marketing strategy, and brand performance evaluation.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: "1.15rem", marginBottom: "0.5rem", color: "var(--accent-espresso)" }}>5. Financial & Spreadsheet Analytics</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Advanced Excel financial modeling, cohort retention tracking, pricing strategies, and customer lifetime value estimations.
            </p>
          </div>
        </div>
      </section>

      {/* CASE STUDIES SECTION */}
      <section id="projects">
        <h2 className="section-title">Selected Case Studies</h2>
        <div className="grid-2col">
          
          {/* Case Study 1 */}
          <div className="card case-study-card">
            <div>
              <span className="case-study-label">RETAIL & E-COMMERCE</span>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", margin: "0.4rem 0 0.8rem 0", color: "var(--accent-espresso)" }}>
                Fashion Brand Data & Content Strategy Hub
              </h3>
              
              <div className="case-study-section">
                <span className="case-study-label">Problem Statement</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>A growing apparel venture suffered from stagnant sales due to unaligned inventory stock and inconsistent digital content targeting.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Analytical Approach & Tools</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Audited order and traffic logs using Python (Pandas) and Excel; visualized category demand curves in Seaborn and Power BI.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Strategic Recommendations</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Shifted promotional budget toward high-margin footwear lines and realigned visual social content to high-converting buyer personas.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Key Takeaways</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Clear visual analytics bridge marketing spend and physical inventory control.</p>
              </div>
            </div>

            <div className="btn-group" style={{ marginTop: "1.5rem" }}>
              <a 
                href="https://fashionbranddatacontentstrategy-pxvryt3ns9jpgcprr5u2fb.streamlit.app/" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                Live App ↗
              </a>
              <a 
                href="https://github.com/patience-og/fashion_brand_data_content_strategy" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                GitHub Repository ↗
              </a>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="card case-study-card">
            <div>
              <span className="case-study-label">AGRICULTURAL ANALYTICS</span>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", margin: "0.4rem 0 0.8rem 0", color: "var(--accent-espresso)" }}>
                Maize Yield Analytics & Regional Insights (Uasin Gishu)
              </h3>
              
              <div className="case-study-section">
                <span className="case-study-label">Problem Statement</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Unpredictable rainfall patterns and soil variances caused significant yield fluctuations for regional agricultural producers.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Analytical Approach & Tools</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Aggregated historical rainfall, soil quality, and harvest metric datasets in Python; rendered regional trend heatmaps.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Strategic Recommendations</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Formulated planting windows based on historical precipitation curves and recommended micro-fertilizer allocations per sub-county.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Key Takeaways</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Geographic data structuring enables hyper-localized operational decision-making.</p>
              </div>
            </div>

            <div className="btn-group" style={{ marginTop: "1.5rem" }}>
              <a 
                href="https://maizeyieldprediction-kujseettxbbr5yg2yzqixa.streamlit.app/" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                Live App ↗
              </a>
              <a 
                href="https://github.com/patience-2510789/maize_yield_prediction" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                GitHub Repository ↗
              </a>
            </div>
          </div>

          {/* Case Study 3 */}
          <div className="card case-study-card">
            <div>
              <span className="case-study-label">BEHAVIORAL INSIGHTS</span>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", margin: "0.4rem 0 0.8rem 0", color: "var(--accent-espresso)" }}>
                Financial Psychology & Consumer Behavioral Analytics
              </h3>
              
              <div className="case-study-section">
                <span className="case-study-label">Problem Statement</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Lack of clarity surrounding young demographic spending, saving habits, and emotional triggers toward digital financial tools.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Analytical Approach & Tools</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Distributed psychometric survey data; analyzed response clusters with Python data visualization libraries and Streamlit.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Strategic Recommendations</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Proposed educational content workflows and micro-savings product features tailored to behavioral risk profiles.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Key Takeaways</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Psychological drivers significantly inform financial app engagement strategies.</p>
              </div>
            </div>

            <div className="btn-group" style={{ marginTop: "1.5rem" }}>
              <a 
                href="https://financialpsychologydata-99igrmpekfswzwdrcufi7g.streamlit.app/" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                Live App ↗
              </a>
              <a 
                href="https://github.com/patience-og/financial_psychology_data" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                GitHub Repository ↗
              </a>
            </div>
          </div>

          {/* Case Study 4: MARKETING USER BEHAVIOR (PYTHON) */}
          <div className="card case-study-card">
            <div>
              <span className="case-study-label">MARKETING ANALYTICS</span>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", margin: "0.4rem 0 0.8rem 0", color: "var(--accent-espresso)" }}>
                Marketing User Behavior & Consumer Analytics
              </h3>
              
              <div className="case-study-section">
                <span className="case-study-label">Problem Statement</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Inconsistent customer engagement and conversion rates across multi-channel digital marketing touchpoints.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Analytical Approach & Tools</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Processed user behavior metrics using Python (Pandas, Matplotlib) to perform RFM segmentation and cohort modeling.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Strategic Recommendations</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Engineered targeted campaign triggers for dormant user segments to boost repeat customer acquisition.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Key Takeaways</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Data-backed behavioral segmentation replaces costly blanket marketing campaigns.</p>
              </div>
            </div>

            <div className="btn-group" style={{ marginTop: "1.5rem" }}>
              <a 
                href="https://github.com/patience-og/marketing-user-behavior" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                GitHub Repository (Source Code) ↗
              </a>
            </div>
          </div>

          {/* Case Study 5: FINTECH SQL ANALYTICS (SQL) */}
          <div className="card case-study-card">
            <div>
              <span className="case-study-label">FINTECH & SQL ANALYTICS</span>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", margin: "0.4rem 0 0.8rem 0", color: "var(--accent-espresso)" }}>
                Fintech Customer Retention & SQL Data Audit
              </h3>
              
              <div className="case-study-section">
                <span className="case-study-label">Problem Statement</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Rising acquisition costs and customer churn across transactional fintech digital wallet records.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Analytical Approach & Tools</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Wrote complex SQL queries (aggregations, joins, window functions) to analyze transactional frequency and audit churn behavior.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Strategic Recommendations</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Implemented SQL-driven cohort rules to trigger retention workflows for high-value transactional tiers.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Key Takeaways</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Relational database queries extract rapid transactional clarity from massive log tables.</p>
              </div>
            </div>

            <div className="btn-group" style={{ marginTop: "1.5rem" }}>
              <a 
                href="https://github.com/patience-og/fintech-sql-analytics.git" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                GitHub Repository (SQL & Queries) ↗
              </a>
            </div>
          </div>

          {/* Case Study 6 */}
          <div className="card case-study-card">
            <div>
              <span className="case-study-label">DIAGNOSTIC ANALYTICS</span>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", margin: "0.4rem 0 0.8rem 0", color: "var(--accent-espresso)" }}>
                AI Plant Pathology Diagnostic & Classification Tool
              </h3>
              
              <div className="case-study-section">
                <span className="case-study-label">Problem Statement</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Delayed identification of crop diseases leading to reduced harvest volumes for local smallholders.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Analytical Approach & Tools</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Built a simplified image classification & statistical pathology analytics dashboard in Python and Streamlit.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Strategic Recommendations</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Equipped field extension agents with mobile-ready diagnostic decision trees to treat crop blights early.</p>
              </div>

              <div className="case-study-section">
                <span className="case-study-label">Key Takeaways</span>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Interactive diagnostic interfaces transform technical data into actionable frontline solutions.</p>
              </div>
            </div>

            <div className="btn-group" style={{ marginTop: "1.5rem" }}>
              <a 
                href="https://plantdiseasedetector-mmazqfday2pczcv8yawd98.streamlit.app/" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                Live App ↗
              </a>
              <a 
                href="https://github.com/patience-og/plantdiseasedetector" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link"
              >
                GitHub Repository ↗
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* CREDENTIALS SECTION */}
      <section id="credentials">
        <h2 className="section-title">Credentials & Certifications</h2>
        <div className="grid-3col">
          <div className="card case-study-card">
            <div>
              <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", color: "var(--accent-espresso)" }}>KCA University</h4>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: "0.4rem 0" }}>Bachelor of Science in Data Science</p>
              <span style={{ fontSize: "0.8rem", color: "var(--accent-terracotta)", fontWeight: "600" }}>In Progress · Nairobi, Kenya</span>
            </div>
            <div style={{ marginTop: "1rem" }}>
              <span className="btn-link" style={{ display: "inline-block" }}>Degree Program ↗</span>
            </div>
          </div>

          <div className="card case-study-card">
            <div>
              <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", color: "var(--accent-espresso)" }}>GOMYCODE Kenya</h4>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: "0.4rem 0" }}>Data Science & Machine Learning Intensive</p>
              <span style={{ fontSize: "0.8rem", color: "var(--accent-terracotta)", fontWeight: "600" }}>Completed Dec 2025</span>
            </div>
            <div style={{ marginTop: "1rem" }}>
              <a 
                href="https://diploma.gomycode.app/?id=31766077275705827" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link" 
                style={{ display: "inline-block" }}
              >
                Verify Certificate ↗
              </a>
            </div>
          </div>

          <div className="card case-study-card">
            <div>
              <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", color: "var(--accent-espresso)" }}>Coursera</h4>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: "0.4rem 0" }}>Professional Data Analytics & Science Certification</p>
              <span style={{ fontSize: "0.8rem", color: "var(--accent-terracotta)", fontWeight: "600" }}>Professional Specialization</span>
            </div>
            <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <a 
                href="https://www.coursera.org/account/accomplishments/verify/3HFAB8QI0MUT" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link" 
                style={{ display: "inline-block" }}
              >
                Verify Cert 1 ↗
              </a>
              <a 
                href="https://www.coursera.org/account/accomplishments/verify/N8HAT7I6ZEKO" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link" 
                style={{ display: "inline-block" }}
              >
                Verify Cert 2 ↗
              </a>
              <a 
                href="https://www.coursera.org/account/accomplishments/verify/PYQ9E3DBTVPO" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-link" 
                style={{ display: "inline-block" }}
              >
                Verify Cert 3 ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <footer id="contact" style={{ borderTop: "1px solid var(--sand-border)", paddingTop: "3rem", paddingBottom: "2rem" }}>
        <div className="card" style={{ padding: "2.5rem", textAlign: "center", marginBottom: "3rem", background: "var(--sand-light)" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "2.2rem", color: "var(--accent-espresso)", marginBottom: "0.5rem" }}>
            Let's Build Something Strategic
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", maxWidth: "600px", margin: "0 auto 1.5rem auto" }}>
            Available for consulting engagements, corporate data audits, and full-time analytics roles.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            <a href="mailto:oduoripatience@gmail.com" className="btn-primary">Email: oduoripatience@gmail.com</a>
            <a href="https://linkedin.com/in/thatdatagirlpatience" target="_blank" rel="noreferrer" className="btn-secondary">LinkedIn ↗</a>
            <a href="https://github.com/patience-og" target="_blank" rel="noreferrer" className="btn-secondary">GitHub ↗</a>
          </div>
          <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>📍 Nairobi, Kenya</span>
        </div>

        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem" }}>
          © {new Date().getFullYear()} Oduori Patience Gatwiri. All rights reserved.
        </p>
      </footer>
    </div>
  );
}