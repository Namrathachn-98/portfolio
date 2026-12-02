# Namratha U — Aspiring Data Analyst & CSE Portfolio

A responsive, glassmorphic personal portfolio website built for **Namratha U**, inspired by [Darshankbd/web-portfolio](https://github.com/Darshankbd/web-portfolio) and tailored to her resume and public GitHub repositories.

## Features

- **Glassmorphism & Dark/Light Theme**: Toggleable dark and light themes saved in `localStorage`, backed by an animated particle canvas.
- **Interactive 3D Hero Card**: Mouse-tilt monogram card with floating highlight badges (Data Analytics & EDA, 92% PUC / 98% SSLC, and 18% RL Cloud Cost Reduction).
- **Dynamic Typewriter Subtitle**: Cycles through core roles (`Aspiring Data Analyst`, `Python & SQL Practitioner`, `EDA & Visualization Enthusiast`, etc.).
- **Education Timeline**: Covers B.E. Computer Science and Engineering (HKBK College of Engineering, 2023–2027), Pre-University (92%), and SSLC (98%).
- **Projects & GitHub Showcase**: Highlights the 541,909-record E-Commerce Sales EDA project, the Reinforcement Learning Cloud Auto-Scaler (18% cost reduction), AdhereX AI, and direct links to her public GitHub repositories.
- **Filterable Certifications & Achievements**: Filter tabs for FutureSkills Prime / Nasscom certifications (Exploratory Data Analysis, AWS Machine Learning Gold 93%, AWS Solutions Architect Gold 92%), Oracle Academy Cloud Infrastructure Foundations, Smart India Hackathon 2025, and Aavishkar Pravah 2.0 Hackathon.
- **Interactive & Printable Resume**: Preview the full resume in a modal or print/save a clean formatted copy as PDF (`@media print`).

## Project Structure

```text
namratha-portfolio/
├── index.html    # Semantic portfolio sections & printable resume markup
├── styles.css    # Dark/light CSS variables, glassmorphism, animations, print layout
├── script.js     # Typewriter, particle canvas, 3D tilt, filters, modals & mailto form
└── README.md     # Documentation
```

## Run Locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
