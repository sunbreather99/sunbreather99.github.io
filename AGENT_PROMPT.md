# Prompt for a coding agent (copy everything below the line)

---

You are building and deploying a personal developer portfolio for **Saksham Chopra** with no human intervention. Work end to end: write the code, test it, commit it, push it, enable GitHub Pages and verify the live URL. Do not ask questions; where something is ambiguous, pick the sensible default and note it in the final report.

## Goal
A recruiter on Wellfound should open one link and, within 30 seconds, see who Saksham is, what he has built, and how to contact him. Target roles: software engineering internships and apprenticeships.

## Accounts and target
- GitHub user: `sunbreather99`
- Deploy to the repo `sunbreather99/sunbreather99.github.io` (already exists, empty), branch `main`, served at `https://sunbreather99.github.io`
- LinkedIn: https://www.linkedin.com/in/saksham-chopra-122312240/
- Email: sakshamchopra549@gmail.com

## Tech constraints
- Plain HTML, CSS and vanilla JavaScript only. No frameworks, no build step, no external CDNs or fonts (system font stack).
- Files: `index.html`, `styles.css`, `script.js`, `Saksham_Chopra_Resume.pdf`, `README.md`.
- Semantic HTML5 landmarks, a skip link, visible `:focus-visible` styles, WCAG AA colour contrast, `prefers-reduced-motion` and `prefers-color-scheme` support, a manual light/dark toggle (wrap localStorage in try/catch).
- Mobile-first and responsive down to 360px; no horizontal scroll.
- Include a meaningful `<title>`, meta description and Open Graph tags.
- Lighthouse targets: Accessibility 100, Best Practices 100, SEO 100, Performance 95+.

## Content (use only these facts; do not invent metrics, employers or links)

**Hero:** Computer Science undergraduate, NSUT Delhi, class of 2027, CGPA 7.91/10. Python-first with working knowledge of Java and JavaScript. Buttons: Download resume, GitHub, LinkedIn, Email. Stat tiles: 7.91 CGPA, IEEE published paper, 200+ LeetCode problems, JEE Main 99.01 percentile.

**Projects** (card per project, tags, 2–3 bullets, GitHub link):
1. Sentiment Analysis API (github.com/sunbreather99/sentiment-devops): FastAPI backend for real-time Twitter sentiment inference; returns prediction and confidence; compares TF-IDF + Logistic Regression with pretrained DistilBERT; Docker; deployed on Render; CI/CD.
2. Accessible Task Manager (github.com/sunbreather99/accessible-task-manager): HTML/CSS/JS, semantic landmarks, skip link, labelled forms, inline validation with aria-invalid, ARIA live region, reduced-motion, localStorage.
3. Tesla Stock Analysis Dashboard (github.com/sunbreather99/Tesla-Stock-Analysis-PowerBI): Power BI, DAX, Power Query; 2010–2022 TSLA data; KPIs, 30-day moving average, volume, volatility, bullish vs bearish classification.
4. Pelican Optimization Algorithm (github.com/sunbreather99/Pelican_Optimization_Algorithm_): Python, NumPy, SciPy meta-heuristic tested on benchmark functions; convergence and efficiency analysis.
5. SupportRAG-Eval (github.com/sunbreather99/supportrag-eval): clearly labelled **In progress**; planned hybrid retrieval, verifier agent and drift detection.

**Experience:** Artificial Intelligence Intern, InAmigos Foundation, Sep 2026 – Oct 2026. Analyzed social-program, volunteer and fund-utilization data; explored AI for identifying underserved communities, donation tracking and personalized outreach.

**Research:** "Dermatoscopic Image Classification using Transfer Learning", Jul–Dec 2025, published at an IEEE conference. Two-stage transfer learning with EfficientNet-B0; 87.48% accuracy, 0.7721 macro F1; data augmentation and label smoothing for class imbalance.

**Skills:** Programming (Python, Java, JavaScript, C++, HTML/CSS); Maths & Statistics; Deep Learning & NLP (ANN, CNN, RNN, Transformers, TF-IDF); Core CS (DSA, OOPS, DBMS); Database (SQL, NoSQL); Tools (FastAPI, Docker, Git/GitHub Actions, Power BI, Render).

**Also:** Achievements (JEE Main 2023 99.01 percentile AIR 11,574; JEE Advanced 2023 AIR 9,825), certifications (NPTEL Data Analytics with Python; NPTEL Industrial IoT 4.0), education (NSUT B.Tech CSDS 2027 7.91; CBSE XII 2023 88.0%; CBSE X 2021 89.6%).

## Steps
1. Clone `sunbreather99/sunbreather99.github.io` (or init it if empty) and create the files above.
2. Copy the latest resume PDF into the repo as `Saksham_Chopra_Resume.pdf`.
3. Serve locally (`python -m http.server`), test at 360px, 768px and 1280px, and in light and dark mode. Run Lighthouse and axe; fix every failure.
4. Check every link returns HTTP 200 (curl). Remove or fix any that do not.
5. Commit with clear messages, push to `main`.
6. Enable GitHub Pages (Settings → Pages → Deploy from branch → `main` / root) using `gh api` or the UI.
7. Poll until `https://sunbreather99.github.io` returns 200, then re-run Lighthouse against the live URL.
8. Pin the repo on the GitHub profile and, if possible, set the profile Website field to the live URL.

## Done when
The live URL loads, all links work, Lighthouse scores meet the targets, and you have reported: the live URL, the scores, and any defaults you chose.
