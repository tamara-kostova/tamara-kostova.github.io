/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTrophy } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

const projectsData = [
  ['Multi-Agent Medical Classifier', 'Multi Agent · LangGraph · MCP · Thesis', 'A LangGraph system for brain MRI and CT with MedGemma, a CNN, SAM3 and BiomedCLIP as its agents, run three ways: a fixed pipeline, an advocate–judge debate, and a forest of role-prompted voters. Comes with a Gradio app, saliency maps, FHIR R4 reports and an MCP server.', 'https://github.com/tamara-kostova/MultiAgentMedClassifier/'],
  ['SAM3 Linear Probing', 'SAM3 · Best Student Paper · DeLTA 2026', 'Linear probing and zero-shot evaluation of SAM-3 for brain tumor segmentation on BraTS, comparing frozen-encoder features, multimodal prompting and MedGemma diagnosis.', 'https://github.com/tamara-kostova/SAM-3-Linear-probing/'],
  ['Hybrid RAG for Medical Literature', 'Research · RAG', 'Hybrid retrieval system developed for Alzheimer\'s research at the Macedonian Academy of Sciences and Arts. Combines BM25, dense embeddings, and knowledge-graph retrieval to find relevant medical literature across different terminology and context.', 'https://github.com/tamara-kostova/HybridRAG'],
  ['Medical PDF Summarization', 'NLP · Transformers', 'FastAPI system for extractive, abstractive and hybrid scientific-PDF summarization, evaluated with ROUGE, BLEU and BERTScore.', 'https://github.com/tamara-kostova/AI-med-summarization'],
  ['Quick Chef', 'RAG · MCP', 'AI recipe platform using retrieval and tool calling around available ingredients and dietary constraints.', 'https://github.com/tamara-kostova/QuickChef'],
  ['LangGraph Helper Agent', 'LLM Agent · LangChain', 'Coding assistant for LangGraph and LangChain developers.', 'https://github.com/tamara-kostova/LangGraph-Helper-Agent'],
];
// One mark per featured project, in the same dots-and-edges language as SystemDiagram.
// Indexes line up with projectsData; `hollow` nodes render as outlines rather than fills.
const projectGlyphs = [
  { nodes: { a:[5,4], b:[5,13], c:[5,22], hub:[24,13], out:[39,13] }, edges:[['a','hub'],['b','hub'],['c','hub'],['hub','out']], hollow:['a','b','c'] },
  { nodes: { s1:[8,3], s2:[8,10], s3:[8,17], s4:[8,24], probe:[37,13] }, edges:[['s1','s2'],['s2','s3'],['s3','s4'],['s2','probe'],['s3','probe']], hollow:['s1','s2','s3','s4'] },
  { nodes: { k1:[14,3], k2:[4,13], k3:[14,23], k4:[24,13], out:[39,13] }, edges:[['k1','k2'],['k2','k3'],['k3','k4'],['k4','k1'],['k1','k3'],['k4','out']], hollow:['k1','k3'] },
  { lines:[[4,4,40,4],[4,11,33,11],[4,18,25,18],[4,25,15,25]] },
  { nodes: { src:[4,13], core:[19,13], t1:[36,4], t2:[40,13], t3:[36,22] }, edges:[['src','core'],['core','t1'],['core','t2'],['core','t3']], hollow:['t1','t2','t3'] },
  { nodes: { n1:[11,4], n2:[11,22], n3:[27,13], out:[40,13] }, edges:[['n1','n2'],['n2','n3'],['n3','n1'],['n3','out']], hollow:['n2'] },
];

const moreProjectsData = [
  ['Smart Vitals', 'Time series · Anomaly detection', 'https://github.com/tamara-kostova/Smart-Vitals'],
  ['EEG Seizure Prediction', 'Signal processing · ML', 'https://github.com/tamara-kostova/EEG-epilepsy-seizure-prediction'],
  ['Bitcoin Price Prediction', 'Forecasting · Deep learning', 'https://github.com/tamara-kostova/BitcoinPrediction-ML'],
  ['AI Football', 'RL · Multi-agent', 'https://github.com/tamara-kostova/RoboMac2023_AIFootball'],
  ['ecoGrad', 'Web · Sustainability', 'https://github.com/tamara-kostova/ecoGrad'],
  ['Super Mario The Plumber', 'Game · 48-hour build', 'https://github.com/tamara-kostova/supermariotheplumber'],
  ['Hot and Cold', 'Pygame · Procedural generation', 'https://github.com/tamara-kostova/Hot-and-cold'],
  ['BlackJack', 'Windows Forms · Probability', 'https://github.com/tamara-kostova/BlackJack'],
];
const experienceData = [
  ['Software Engineer', 'ITQuarks, Skopje', '10/2024 – Present', 'Mentored two interns: I design their three-month learning path, set their tasks and review their work.'],
  ['Student Researcher', 'Macedonian Academy of Sciences and Arts, Skopje', '09/2024 – 04/2025'],
  ['Machine Learning Intern', 'ITQuarks, Skopje', '07/2024 – 09/2024'],
  ['Software Engineering Intern', 'MCA.mk, Skopje', '08/2023 – 10/2023'],
];
const workProjectsData = [
  { title: 'Document compliance platform', date: '11/2025 – Present', tech: 'Python · FastAPI · LLMs · AWS · Azure · PostgreSQL · Next.js · TypeScript', lead: 'Companies upload documents and get back a compliance report: which criteria are met, with the evidence for each one.', points: [
    'Built the asynchronous processing pipeline (API Gateway → Lambda → SQS → Fargate worker → PostgreSQL) with Textract OCR for Latin and Cyrillic scans, and the GitHub Actions deployments to AWS and an Azure enterprise environment',
    'Built a two-pass LLM pipeline that turns a policy PDF into a DMN decision model, so the business rules live as data people can review and edit, not in code',
    "Linked each criterion's verdict to the page and passage it came from, with a PDF viewer that highlights the evidence",
  ] },
  { title: 'AI-governance certification platform', date: '07/2026 – Present', tech: 'Python · FastAPI · Agno · DBOS · LiveKit · Langfuse · Supabase · pgvector · GCP · React · TypeScript', lead: 'A training platform that generates personalised AI-governance courses and board simulations for executives.', points: [
    'Backend features for LLM-generated courses: validation and repair of generated content, source grounding for claims, and versioned course editions',
    'Built the knowledge library the courses cite: a registry of sources with licences and trust tiers, crawling, sandboxed PDF and HTML extraction, chunking, and hybrid search (full-text and vector, reranked), with review before anything is published',
    "Company research from SEC filings: retrieval and an LLM adjudication step pull out governance evidence, so a course is about the learner's own company",
    'Board simulations: the realtime voice agents for the meeting, and the video pipeline for AI avatar characters, with recovery for failed renders',
    'Frontend work across the learning screens, and the handoffs with the client and the design team',
  ] },
  { title: 'Multi-agent financial advisor app', date: '09/2025 – 04/2026', tech: 'Python · Strands Agents · MCP · Claude and OpenAI models · Docker', lead: 'Led the backend of an iOS and Android advisor: a multi-agent system that answers questions and sends portfolio insights in the background.', points: [
    'Built the orchestrator: a conversational agent that calls market-data, financial-news, user-management and notification agents, each exposed as an MCP server',
    'Background jobs that watch portfolios and the news, use an LLM step to judge what is worth sending, and push personalised insights',
    'Production hardening: streaming and polling APIs, keeping the answer when a client disconnects, recovering from invalid tool calls',
  ], link: ['Read the design write-up ↗', 'https://www.itquarks.com/post/advisory-2-0-ai-investing-stack-that-requests-its-own-tools'] },
  { title: 'Writing-style R&D sprint and MVP', date: '05/2026 – 10/2026', tech: 'Python · scikit-learn · spaCy · FastAPI · Next.js · pytest', lead: 'A time-boxed sprint testing whether AI can measurably write in a specific person\'s style, decided by Go/No-Go thresholds agreed up front.', points: [
    'Built and evaluated the style scorer, persona extraction and best-of-N generation, with frozen data splits and versioned models so results can be reproduced',
    'Built the MVP web app: auth, billing, a public API and MCP server integration, with tests and CI',
  ] },
  { title: 'Earlier', tech: '', lead: '', points: [
    'An MCP server that gives an agent the database schema, so users can search a vehicle marketplace in plain language',
    'Internship (2024): RAG pipelines over thousands of market-analysis articles for automated trading content; automated multilingual content generation and translation for dozens of WordPress sites',
  ] },
];
const educationData = [
  {
    degree: 'MSc Data Science in Computer Science and Engineering',
    school: 'Faculty of Computer Science & Engineering, Skopje',
    date: '10/2025 – Present',
    courses: 'Data Science · Data Engineering · Deep Learning for NLP · Applied Machine Learning · Medical Informatics · Advanced Data Science',
  },
  {
    degree: 'BSc Computer Science and Engineering',
    school: 'Faculty of Computer Science & Engineering, Skopje',
    date: '10/2021 – 06/2025',
    gpa: '9.72 / 10',
    courses: 'Algorithms and Data Structures · Web Programming · Databases · Artificial Intelligence · Machine Learning · Deep Learning · Linear Algebra and its Applications · Probability and Statistics · Bioinformatics',
  },
  {
    degree: 'High School Diploma',
    school: "Gymnasium 'Josip Broz - Tito', Bitola",
    date: '09/2017 – 06/2021',
  },
];
const awardsData = [
  ['2022 – 2025', 'Top Student Award, four years running', 'FCSE Skopje, every year with a GPA above 9.5'],
  ['12/2023', '3rd place', 'ITLabs & BEST Web Development Hackathon · Spring Boot, PostgreSQL, JavaScript'],
  ['05/2023', '2nd place', 'RoboMac 2023 · Deep Q-learning agent in PyTorch for 3v3 football'],
  ['2021', 'Best student of the generation', "Gymnasium 'Josip Broz - Tito', Bitola"],
  ['02/2020', '1st place', 'Global Game Jam · a game built in 48 hours'],
  ['2017 – 2021', '2 bronze medals', 'National Mathematics Olympiad; 30 prizes in national and regional competitions in mathematics, physics, informatics and English'],
];
const publicationsData = [
  ['Role-Diverse Agent Forests for Neuroimaging Triage: When Does Prompt-Induced Role Diversity Help?', 'Accepted – REALM Workshop, EMNLP 2026', 'With Sonja Gievska. To appear in the REALM 2026 Workshop Proceedings', 'https://realm-workshop.github.io/accepted_papers/'],
  ['Evaluating SAM3 and MedGemma for Brain Tumor MRI: Zero-Shot Segmentation, Linear Probing, and Multimodal Diagnosis', 'Accepted & Presented – DeLTA 2026, Porto', 'To appear in DeLTA 2026 Conference Proceedings, Springer CCIS Series', 'https://chatmed-project.eu/wp-content/uploads/2026/08/delta_2026_29_cr.pdf', 'Best Student Paper – DeLTA 2026'],
  ['Optimizing Visual Feature Extraction in Multimodal Transformers for Neuroimaging Classification', 'Accepted & Presented – MIPRO 2026, Opatija', 'Published in MIPRO 2026 Conference Proceedings / IEEE Xplore', 'https://ieeexplore.ieee.org/abstract/document/11591941'],
  ['Application of Large Language Models for Summarization of Medical Papers', 'Accepted & Presented – ICT Innovations 2025, Ohrid', 'To appear in ICT Innovations 2025 Proceedings, Springer CCIS Series', 'https://link.springer.com/book/9783032303202'],
];
const skillGroups = [
  ['AI / ML', ['RAG Systems', 'Strands Agents', 'Agno', 'LangChain', 'LangGraph', 'MCP', 'Langfuse', 'Transformers']],
  ['ML Tooling', ['PyTorch', 'TensorFlow', 'scikit-learn', 'Pandas', 'NumPy']],
  ['Languages', ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'C', 'SQL']],
  ['Backend', ['FastAPI', '.NET', 'Spring Boot', 'REST APIs', 'Django']],
  ['Frontend', ['Next.js', 'React', 'React Native', 'Tailwind CSS']],
  ['Data & Infra', ['PostgreSQL', 'pgvector', 'TimescaleDB', 'Supabase', 'Redis', 'Docker', 'AWS', 'Azure', 'GCP', 'Git']],
];
const navSections = [
  ['work', 'Work'], ['projects', 'Projects'], ['stack', 'Skills'], ['research', 'Research'],
  ['education', 'Education'], ['awards', 'Awards'], ['contact', 'Contact'],
];
const systems = [
  ['A', 'Pipeline', 'A fixed, auditable path: MedGemma triage → task-specific CNN → SAM3 lesion segmentation → BiomedCLIP probe, then MedGemma checks the evidence and writes the report.', 'Fixed order, nothing to negotiate', 'The reference point. On identical images, neither multi-agent variant beat it consistently.'],
  ['B', 'Debate', "Three advocates, each arguing from one tool's output (CNN, BiomedCLIP, SAM3), make their case to a judge over one to three rounds. Every agent is the same frozen MedGemma.", 'Tools get advocates, a judge decides', 'Significantly worse than the other two on all four tasks. The first-round verdict is good; the revision round discards it.'],
  ['C', 'Agent forest', 'Four role-prompted MedGemma agents read the same scan independently, and a majority vote replaces the single triage call.', 'No coordinator, just a majority', 'No consistent gain over one agent. The roles are wrong on the same images, and four samples of a single prompt do just as well.'],
];
const marqueeWords = ['Multi-agent systems', 'Retrieval & RAG', 'Medical imaging', 'MCP servers', 'LLM pipelines', 'Evaluation', 'Production backends', 'Research papers'];
// What the hero clock guesses I am up to, by Skopje day and hour.
const guessActivity = (day, hour) => {
  if (hour < 7) return 'asleep';
  if (day === 'Sat' || day === 'Sun') return hour < 19 ? 'up a mountain' : 'planning the next hike';
  if (hour < 9) return 'on a first coffee';
  if (hour < 18) return 'shipping';
  return 'writing a thesis';
};

function Portfolio() {
  const [system, setSystem] = useState(0);
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const section = document.getElementById('systems');
    // the intro scrolls away before the diagram pins, so only the sticky span drives the walkthrough
    let lead = 0;
    let frame = 0;
    const read = () => {
      frame = 0;
      // written straight to CSS rather than state: this runs every frame while scrolling,
      // and re-rendering the whole page for a 3px bar is not worth it
      const ratio = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty('--scroll', String(ratio));
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const span = rect.height - window.innerHeight - lead;
      // below 700px the section is no longer pinned, so the A/B/C buttons drive it instead
      if (span <= 0) return;
      const progressInSection = Math.min(1, Math.max(0, (-rect.top - lead) / span));
      setSystem(progressInSection < 0.34 ? 0 : progressInSection < 0.68 ? 1 : 2);
    };
    const measure = () => { lead = section?.querySelector('.systems-intro')?.offsetHeight ?? 0; read(); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', measure); };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    navSections.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  const active = systems[system];
  const scrollToSection = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return <div className="portfolio-redesign">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="scroll-progress" />
    <header className="site-header"><div className="shell nav-shell"><a href="#top" onClick={(event) => scrollToSection(event, 'top')} className="brand">Tamara Kostova</a><nav>{navSections.map(([id, label]) => <a key={id} href={`#${id}`} className={current === id ? 'current' : undefined} aria-current={current === id ? 'true' : undefined} onClick={(event) => scrollToSection(event, id)}>{label}</a>)}<Link to="/about">About</Link></nav><div className="nav-socials"><a href="https://github.com/tamara-kostova" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a><a href="https://www.linkedin.com/in/tamara-kostova/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a></div><ThemeToggle /></div></header>
    <main id="top">
      <section className="hero shell"><div className="hero-top"><span className="hero-eyebrow">I build</span><SkopjeClock /></div><h1><span>AI systems</span><span>that do</span><i>real work</i></h1><div className="hero-bottom"><p>Multi-agent systems, medical AI pipelines and RAG. <br />Research prototypes through to software running in production.<br />Software engineer at ITQuarks, MSc Data Science at FCSE.</p><div className="hero-links"><a href="https://github.com/tamara-kostova" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/tamara-kostova/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:tamarakostova.bt@gmail.com">Email ↗</a></div></div></section>
      <div className="marquee" aria-hidden="true"><div>{[0, 1].map((copy) => <span key={copy}>{marqueeWords.map((word) => <b key={word}>{word}<i>✳</i></b>)}</span>)}</div></div>
      <section id="work" className="shell split-section"><aside><h2>Work</h2></aside><div className="list compact">{experienceData.map(([title, company, date, note]) => <article key={title}><header><h3>{title}</h3><time>{date}</time></header><div className="accent">{company}</div>{note && <p>{note}</p>}</article>)}</div></section>
      <section id="projects" className="shell split-section"><aside><h2>Projects</h2><p>Production systems, and my part in each one.</p></aside><div className="list">{workProjectsData.map(({ title, date, tech, lead, points, link }) => <article key={title}><header><h3>{title}</h3>{date && <time>{date}</time>}</header>{tech && <div className="accent tech">{tech}</div>}{lead && <p>{lead}</p>}<ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>{link && <a href={link[1]} target="_blank" rel="noreferrer">{link[0]}</a>}</article>)}</div></section>
      <section id="stack" className="shell skills-section"><div className="skills-intro"><h2>The tools<br /><i>I reach for.</i></h2><p>Languages, frameworks, infrastructure, and the building blocks behind the systems above.</p></div><div className="skill-groups">{skillGroups.map(([group, items]) => <div className="skill-group" key={group}><h3>{group}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></section>
      <section id="research" className="research-wrap">
      <section id="systems" className="systems">
        <div className="shell systems-intro">
          <div className="systems-heading"><span className="kicker">MSc thesis</span><span className="kicker">FCSE Skopje</span></div>
          <h2>Same scans,<br /><i>three architectures</i></h2>
          <div className="systems-intro-grid">
            <p>Four neuroimaging tasks: tumour detection, tumour subtyping, stroke and multiple sclerosis. Same images, same frozen models; the only thing that changes is how the agents are arranged: a fixed pipeline, a debate settled by a judge, a forest of independent voters. Running all three on identical scans is how the thesis measures what the extra machinery buys. Mostly less than you would hope, unless a component brings evidence the system did not already have.</p>
            <ol className="systems-legend">{systems.map(([key, name, , gist], i) => <li key={key} className={i === system ? 'current' : ''}><b>{key}</b><span>{name}</span><small>{gist}</small></li>)}</ol>
          </div>
          <span className="systems-cue">Keep scrolling — the diagram builds each one ↓</span><span className="systems-tap">Tap A · B · C below to compare the three</span>
        </div>
        <div className="shell systems-inner">
          <div className="systems-rail"><span>System {active[0]} · {active[1]} · {system + 1} of 3</span><div className="rail-track">{systems.map((item, i) => <i key={item[0]} className={i === system ? 'on' : ''} />)}</div></div>
          <div className="systems-grid"><div className="diagram-window"><div className="window-bar"><i /><i /><i /><span>system-{active[0].toLowerCase()} / {active[1].toLowerCase()}</span></div><SystemDiagram index={system} name={active[1]} /></div><div><div className="system-title"><strong>{active[0]}</strong><h3>{active[1]}</h3></div><p>{active[2]}</p><p className="system-finding" key={active[0]}><span>What it showed</span>{active[4]}</p><div className="system-actions">{systems.map((item, i) => <button className={i === system ? 'selected' : ''} onClick={() => setSystem(i)} key={item[0]} aria-pressed={i === system} aria-label={`Show system ${item[0]}: ${item[1]}`}>{item[0]}</button>)}<a className="pill" href="https://github.com/tamara-kostova/MultiAgentMedClassifier" target="_blank" rel="noreferrer">Repository ↗</a></div></div></div>
        </div>
      </section>
      <section className="shell research"><h2>Research &amp; writing</h2><div className="research-grid"><div className="publication-list">{publicationsData.map(([title, conference, published, link, award]) => <article key={title}>{award && <span className="award">{award}</span>}<h3>{title}</h3><p>{conference}. {published}</p><a href={link} target="_blank" rel="noreferrer">Read the paper ↗</a></article>)}</div><div className="conferences"><span className="conferences-label">Presented at</span>{[['2026','DeLTA','Porto, PT'],['2026','MIPRO','Opatija, HR'],['2025','ICT Innovations','Ohrid, MK'],['2024','KSER','Zlatibor, RS'],['2024','Science@FEIT','Skopje, MK']].map(row => <div key={row[1]}><span>{row[0]}</span><b>{row[1]}</b><small>{row[2]}</small></div>)}<span className="conferences-label">Writing</span><a href="https://www.itquarks.com/post/advisory-2-0-ai-investing-stack-that-requests-its-own-tools" target="_blank" rel="noreferrer">Advisory 2.0: AI Investing Stack That Requests Its Own Tools <span>ITQuarks Blog ↗</span></a></div></div><div className="repos"><span className="repos-label">Repositories</span><div className="project-list">{projectsData.map(([title, tag, description, link], i) => <a href={link} target="_blank" rel="noreferrer" key={title}><small>{String(i + 1).padStart(2, '0')}</small><ProjectGlyph index={i} /><div><h3>{title}</h3><span className="tag">{tag}</span></div><p>{description}</p><b>↗</b></a>)}</div><div className="more-projects"><span className="more-projects-label">Other Projects:</span><div className="more-projects-list">{moreProjectsData.map(([title, tag, link]) => <a href={link} target="_blank" rel="noreferrer" key={title}><span>{title}</span><small>{tag}</small></a>)}</div><a className="more-projects-all" href="https://github.com/tamara-kostova" target="_blank" rel="noreferrer">All on GitHub ↗</a></div></div></section>
      </section>
      <section id="education" className="shell split-section education"><aside><h2>Education</h2><p>BSc and MSc at FCSE Skopje.</p></aside><div className="list">{educationData.map(({ degree, school, date, gpa, courses }) => <article key={degree}><header><h3>{degree}</h3><time>{date}</time></header><div className="accent">{school}</div>{gpa && <div className="gpa"><b>GPA {gpa}</b></div>}{courses && <p className="courses">{courses}</p>}</article>)}<h3 className="certificate-heading">Certifications</h3><a className="certificate" href="https://learn.microsoft.com/api/credentials/share/en-gb/TamaraKostova-0989/1A1288009E6F3DBF?sharingId=BA860F445F708AE9" target="_blank" rel="noreferrer">Azure AI Fundamentals (AI-900) ↗ <span>Microsoft · Sept 2025</span></a></div></section>
      <section id="awards" className="shell split-section"><aside><h2>Awards</h2></aside><div className="list compact">{awardsData.map(([date, result, detail]) => <article key={result + date}><header><h3><FaTrophy />{result}</h3><time>{date}</time></header><div className="accent">{detail}</div></article>)}</div></section>
      <section id="contact" className="contact"><div className="shell"><figure className="contact-portrait"><img src="/assets/img/me-full.jpg" width="420" height="630" loading="lazy" alt="Tamara Kostova" /><figcaption>Tamara Kostova<span>Skopje, Macedonia</span></figcaption></figure><div className="contact-main"><h2>Have a hard problem?<br /><i>Let&apos;s talk.</i></h2><a className="email" href="mailto:tamarakostova.bt@gmail.com">tamarakostova.bt@gmail.com</a><div className="contact-links"><a href="https://github.com/tamara-kostova" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/tamara-kostova/" target="_blank" rel="noreferrer">LinkedIn ↗</a><Link to="/about">The longer version →</Link></div></div><footer>© 2026 Tamara Kostova · Skopje</footer></div></section>
    </main>
  </div>;
}
export default Portfolio;

const graphLayouts = [
  { box: '0 18 100 28', nodes: { scan:[7,30], triage:[24,30], cls:[41,30], seg:[58,30], rank:[75,30], out:[93,30] }, edges:[['scan','triage'],['triage','cls'],['cls','seg'],['seg','rank'],['rank','out']] },
  { nodes: { scan:[7,30], cls:[36,9], rank:[36,30], seg:[36,51], judge:[66,30], out:[92,30] }, edges:[['scan','cls'],['scan','rank'],['scan','seg'],['cls','judge'],['rank','judge'],['seg','judge'],['judge','out']] },
  { nodes: { scan:[7,30], ag1:[36,6], ag2:[36,22], ag3:[36,38], ag4:[36,54], vote:[66,30], out:[92,30] }, edges:[['scan','ag1'],['scan','ag2'],['scan','ag3'],['scan','ag4'],['ag1','vote'],['ag2','vote'],['ag3','vote'],['ag4','vote'],['vote','out']] },
];
const graphLabels = { scan:'MRI / CT', triage:'MedGemma', seg:'SAM3', cls:'CNN', rank:'BiomedCLIP', judge:'Judge', vote:'Majority', out:'Diagnosis' };

function ProjectGlyph({ index }) {
  const glyph = projectGlyphs[index];
  if (!glyph) return null;
  return <svg className="project-glyph" viewBox="0 0 44 26" aria-hidden="true" focusable="false">
    {glyph.lines?.map(([x1, y1, x2, y2]) => <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />)}
    {glyph.edges?.map(([from, to]) => <line key={`${from}-${to}`} x1={glyph.nodes[from][0]} y1={glyph.nodes[from][1]} x2={glyph.nodes[to][0]} y2={glyph.nodes[to][1]} />)}
    {glyph.nodes && Object.entries(glyph.nodes).map(([id, [x, y]]) => <circle key={id} cx={x} cy={y} r="2.5" className={glyph.hollow?.includes(id) ? 'hollow' : undefined} />)}
  </svg>;
}

function SystemDiagram({ index, name }) {
  const graph = graphLayouts[index];
  // edges are listed source-first, so one pass gives each node its distance from the scan;
  // a pulse crosses its edge during that step of the loop and waits out the rest
  const depth = { scan: 0 };
  graph.edges.forEach(([from, to]) => { depth[to] = Math.max(depth[to] ?? 0, depth[from] + 1); });
  const steps = Math.max(...Object.values(depth));
  return <svg key={index} className="system-diagram" viewBox={graph.box ?? '0 0 100 60'} role="img" aria-label={`Architecture diagram: ${name}`}>
    <g className="graph-edges">{graph.edges.map(([from, to]) => <line key={`${from}-${to}`} x1={graph.nodes[from][0]} y1={graph.nodes[from][1]} x2={graph.nodes[to][0]} y2={graph.nodes[to][1]} />)}</g>
    <g>{graph.edges.map(([from, to]) => <circle key={`${from}-${to}`} className="pulse" r="1"><animateMotion dur={`${steps * 0.75}s`} repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes={`0;${depth[from] / steps};${(depth[from] + 1) / steps};1`} path={`M${graph.nodes[from].join(',')} L${graph.nodes[to].join(',')}`} /></circle>)}</g>
    <g className="graph-nodes">{Object.entries(graph.nodes).map(([id, [x, y]], order) => <g key={id} className={graphLabels[id] ? 'graph-node labeled' : 'graph-node'} style={{ animationDelay: `${order * 70}ms` }}><circle className="graph-halo" cx={x} cy={y} r={graphLabels[id] ? 5.2 : 3.6} /><circle className="graph-dot" cx={x} cy={y} r={graphLabels[id] ? 2.6 : 2.2} />{graphLabels[id] && <text x={x} y={y + 8}>{graphLabels[id]}</text>}</g>)}</g>
  </svg>;
}

function SkopjeClock() {
  const read = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Skopje', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).reduce((parts, part) => ({ ...parts, [part.type]: part.value }), {});
  const [now, setNow] = useState(read);
  useEffect(() => { const timer = setInterval(() => setNow(read()), 20000); return () => clearInterval(timer); }, []);
  return <span className="hero-now"><i />Skopje {now.hour}:{now.minute}<span> · probably {guessActivity(now.weekday, Number(now.hour))}</span></span>;
}
