"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ArrowUpRight,ChevronDown} from "lucide-react";

export default function ClinicalModelPage(){
 const [menuOpen,setMenuOpen]=useState(false);
 useEffect(()=>{
  const items=document.querySelectorAll(".detail-content .detail-section");
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.08});
  items.forEach(item=>observer.observe(item));
  return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  const nav=document.querySelector(".detail-page .detail-nav");
  const updateNav=()=>nav?.classList.toggle("scrolled",window.scrollY>24);
  updateNav();window.addEventListener("scroll",updateNav,{passive:true});
  return()=>window.removeEventListener("scroll",updateNav);
 },[]);
 return <main className="detail-page clinical-ml-page">
 <header className="detail-nav"><div className="nav-dropdown detail-nav-dropdown"><button className="nav-dropdown-trigger" type="button" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>Artifacts <ChevronDown size={15} className={menuOpen?"chevron-open":""}/></button>{menuOpen&&<div className="nav-dropdown-menu">
 <Link href="/artifacts/codecoach/" onClick={()=>setMenuOpen(false)}>CodeCoach <ArrowUpRight size={13}/></Link>
 <Link href="/artifacts/ml-vs-dl/" onClick={()=>setMenuOpen(false)}>Machine Learning vs. Deep Learning <ArrowUpRight size={13}/></Link>
 <Link href="/artifacts/ai-training-interaction/" onClick={()=>setMenuOpen(false)}>AI Training Interaction <ArrowUpRight size={13}/></Link>
 <Link href="/artifacts/responsible-ai/" onClick={()=>setMenuOpen(false)}>Data Challenge Scenarios <ArrowUpRight size={13}/></Link>
 <Link href="/artifacts/clinical-ml-evaluation/" onClick={()=>setMenuOpen(false)}>Clinical ML Evaluation <ArrowUpRight size={13}/></Link>
 </div>}</div><Link href="/#top">← BACK TO PORTFOLIO</Link></header>
 <section className="detail-hero"><div className="detail-wrap"><p className="detail-eyebrow">ACADEMIC ARTIFACT 05 · MACHINE LEARNING FUNDAMENTALS</p><h1>Clinical ML Model<br/><em>Validation &amp; Governance</em></h1><p className="detail-lead">A research-based evaluation of a clinical machine-learning model, focusing on validation, prediction performance, patient safety, and monitoring across hospital settings.</p><div className="detail-tags"><span>Model validation</span><span>Clinical AI</span><span>XGBoost</span><span>Performance metrics</span><span>Data drift</span></div>
 <div className="detail-snapshot-grid">
 <div><span>01 / STUDY</span><strong>Two hospitals</strong><small>Electronic health record data</small></div>
 <div><span>02 / EVALUATION</span><strong>Temporal validation</strong><small>Nested cross-validation + later data</small></div>
 <div><span>03 / GOVERNANCE</span><strong>Ongoing monitoring</strong><small>Drift, fairness, and human oversight</small></div>
 </div></div></section>
 <div className="detail-wrap detail-content">
 <section className="detail-section"><p className="detail-index">INTRODUCTION</p><p>This artifact examines van der Vorst et al. (2025), a published case study of a machine-learning model designed to predict whether patients could be safely discharged after gastrointestinal or oncological surgery. The analysis focuses on why validation, patient safety, and monitoring matter throughout the machine-learning lifecycle.</p></section>
 <section className="detail-section"><p className="detail-index">DESCRIPTION</p><p>The study used electronic health record data from two Dutch hospitals collected between June 2017 and October 2022. The researchers compared logistic regression, random forest, and extreme gradient boosting (XGBoost). XGBoost was selected because it showed a slight advantage in AUC and Brier score, although the difference was not statistically significant.</p><p>This portfolio artifact is a critical review of the published study and its reported methods and findings. It does not represent a model independently trained or deployed by me.</p></section>
 <section className="detail-section"><p className="detail-index">OBJECTIVE</p><p>The objective was to examine how a clinical ML model was prepared, selected, validated, and monitored, and to assess what its reported performance means in a patient-safety context. The analysis also considers how differences between hospitals, data drift, fairness, privacy, and human oversight affect the responsible use of clinical AI.</p></section>
 <section className="detail-section" id="evaluation-process"><p className="detail-index">PROCESS</p>
 <div className="detail-step-grid">
 <article><span>01</span><h3>Review data preparation</h3><p>Examined how the researchers standardized column names, date formats, and surgery codes, and handled incomplete or inconsistent records.</p></article>
 <article><span>02</span><h3>Compare model approaches</h3><p>Reviewed logistic regression, random forest, and XGBoost, including imputation and feature-preparation choices.</p></article>
 <article><span>03</span><h3>Examine validation</h3><p>Reviewed the 5×5 nested cross-validation process and the subsequent temporal validation on later data.</p></article>
 <article><span>04</span><h3>Interpret performance</h3><p>Considered AUC, Brier score, sensitivity, specificity, PPV, and NPV at the predefined 90% safe-discharge threshold.</p></article>
 </div>
 <h3 className="detail-subhead">Reported performance during temporal validation</h3>
 <div className="detail-table-wrap"><table className="detail-table"><thead><tr><th>Metric</th><th>Reported result</th><th>Interpretation</th></tr></thead><tbody>
 <tr><th>AUC</th><td>0.82</td><td>Measures discrimination between outcome classes.</td></tr>
 <tr><th>Brier score</th><td>0.158</td><td>Assesses the accuracy of probabilistic predictions.</td></tr>
 <tr><th>Sensitivity</th><td>0.16</td><td>The model identified a relatively small proportion of patients who were actually safe for discharge.</td></tr>
 <tr><th>Specificity</th><td>0.98</td><td>The model correctly identified a high proportion of patients who were not safe for discharge.</td></tr>
 <tr><th>Positive predictive value</th><td>0.95</td><td>95% of patients predicted safe were actually safe in the temporal validation data.</td></tr>
 <tr><th>Negative predictive value</th><td>0.40</td><td>A not-safe prediction should prompt clinical review rather than be treated as a definitive conclusion.</td></tr>
 </tbody></table></div>
 <p className="detail-highlight-note">At the 90% threshold, the high PPV and specificity indicate a conservative approach to recommending discharge. However, sensitivity was only 0.16, so the model identified relatively few of all patients who were actually safe for discharge. A high-confidence positive prediction does not make the model a substitute for clinical judgment.</p>
 <h3 className="detail-subhead">My evaluation and proposed safeguards</h3>
 <p>The proportion of safe discharges differed between the hospitals: 55.3% at Erasmus MC and 82.6% at Treant Care Group. This makes hospital-level evaluation important because overall metrics can conceal differences in performance. I would examine sensitivity, specificity, and calibration across hospitals and relevant patient groups, including age and gender.</p>
 <p>The study reported monthly drift monitoring using Jensen-Shannon distance (JSD), Kolmogorov-Smirnov tests, and PCA reconstruction error. A JSD above 0.1 triggered an alert. Monitoring identified a respiratory-rate shift beginning in January 2022, mainly at Erasmus MC; the cause was not established. I would investigate whether such a shift reflects clinical changes or differences in workflow and recording practices.</p>
 <p>As proposed safeguards, I would involve clinicians and patients earlier, retain clinician responsibility for discharge decisions, and establish governance reviews of drift and delayed outcomes. I proposed investigating an AUC decrease greater than 0.05 from baseline or sensitivity falling below an approved clinical minimum, with possible revalidation or restricted use if safety concerns arise. These are my recommendations, not reported thresholds adopted by the study.</p>
 </section>
 <section className="detail-section"><p className="detail-index">TOOLS AND TECHNOLOGIES USED</p><div className="detail-tool-grid">
 <article><b>DATA</b><h3>Electronic health records</h3><p>Study data from two Dutch hospitals, as described in the published research.</p></article>
 <article><b>ML</b><h3>Model approaches</h3><p>Logistic regression, random forest, and XGBoost were compared by the researchers.</p></article>
 <article><b>METRICS</b><h3>Model evaluation</h3><p>AUC, Brier score, sensitivity, specificity, PPV, and NPV.</p></article>
 <article><b>DRIFT</b><h3>Monitoring methods</h3><p>Jensen-Shannon distance, Kolmogorov-Smirnov tests, and PCA reconstruction error.</p></article>
 </div><p className="detail-highlight-note">The artifact documents analysis of published methods and results. It does not claim hands-on implementation of these models or monitoring tools.</p></section>
 <section className="detail-section"><p className="detail-index">VALUE PROPOSITION</p><p>This analysis demonstrates how model evaluation must go beyond a single performance score. It connects validation metrics with the consequences of clinical decisions and explains why thresholds, hospital populations, delayed outcomes, and ongoing monitoring matter when assessing a high-stakes ML application.</p></section>
 <section className="detail-section"><p className="detail-index">UNIQUE VALUE</p><div className="detail-highlight"><b>Connecting model metrics with patient-safety decisions</b><p>The artifact interprets the trade-off between high precision and low sensitivity at the 90% threshold, considers differences in safe-discharge prevalence across hospitals, and distinguishes the study's reported findings from my proposed governance safeguards.</p></div></section>
 <section className="detail-section"><p className="detail-index">RELEVANCE</p><div className="detail-two-col"><div><h3>AI/ML evaluation</h3><p>Shows an ability to interpret validation methods and performance metrics rather than relying on accuracy or AUC alone.</p></div><div><h3>Applied data analytics</h3><p>Highlights how data quality, distribution differences, monitoring, and human oversight affect the reliability of real-world AI systems.</p></div></div></section>
 <section className="detail-section"><p className="detail-index">REFERENCES</p><div className="detail-reference-grid">
 <article><span className="detail-reference-type">MODEL REPORTING GUIDANCE · 2024</span><h3>TRIPOD+AI statement</h3><p>Collins, G. S., Moons, K. G. M., Dhiman, P., et al. (2024). TRIPOD+AI statement: Updated guidance for reporting clinical prediction models that use regression or machine learning methods. <em>BMJ, 385</em>, e078378.</p><a href="https://doi.org/10.1136/bmj-2023-078378" target="_blank" rel="noreferrer">Read the publication <ArrowUpRight size={13}/></a></article>
 <article><span className="detail-reference-type">DATA PROTECTION · 2016</span><h3>General Data Protection Regulation</h3><p>European Parliament &amp; Council of the European Union. (2016). Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016.</p><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noreferrer">Read the regulation <ArrowUpRight size={13}/></a></article>
 <article><span className="detail-reference-type">CLINICAL AI GOVERNANCE &amp; DATA DRIFT · 2025</span><h3>Importance of model governance in clinical AI models</h3><p>van der Vorst, J. P., Smit, J. M., van de Sande, D., van der Ster, B., Daams, F., Schasfoort, R., Gommers, D., Verhoef, C., Grünhagen, D. J., van Genderen, M. E., &amp; Hilling, D. E. (2025). Importance of model governance in clinical AI models: Case study on the relevance of data drift detection. <em>BMJ Digital Health &amp; AI, 1</em>(1), e000046.</p><a href="https://doi.org/10.1136/bmjdhai-2025-000046" target="_blank" rel="noreferrer">Read the publication <ArrowUpRight size={13}/></a></article>
 </div></section>
 <section className="detail-section"><p className="detail-index">REFLECTION</p><p>This case study reinforced that machine learning is a continuous process, not just model training and testing. The researchers applied preprocessing, model comparison, nested cross-validation, temporal validation, and monitoring of model performance and data drift. My main takeaway is that clinical AI requires continuous evaluation, stronger subgroup fairness assessment, and meaningful human oversight.</p></section>
 <section className="detail-section detail-document-section"><p className="detail-index">PROJECT DOCUMENTATION</p><p>The original coursework report contains the full discussion of data preparation, model validation, ethical considerations, proposed monitoring safeguards, and reflection.</p><div className="detail-document-toolbar"><span>COURSEWORK REPORT · SOURCE DOCUMENT</span><div className="detail-document-actions"><span>Model Validation and Verification · November 24, 2026</span></div></div></section>
 </div><footer className="detail-footer"><span>Clinical ML Model Validation &amp; Governance · Anusha Kallempudi</span><Link href="/#artifacts">Return to Portfolio ↑</Link></footer>
 </main>;
}
