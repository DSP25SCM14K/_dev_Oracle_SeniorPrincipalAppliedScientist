"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const roles = [
  {
    company: "Sprouts AI", title: "Software Engineer · Computer Vision & Biometrics", date: "MAR 2025 — PRESENT", place: "CHICAGO, IL",
    bullets: [
      "Delivered an end-to-end face recognition and identity verification pipeline covering face detection, landmark alignment, embedding generation, and similarity matching, reaching 99%+ verification accuracy at a calibrated FAR/FRR operating point for 1K+ daily users.",
      "Cut presentation attack success rate 85% by training PyTorch liveness and anti-spoofing classifiers detecting printed photos, replayed video, masks, and manipulated facial media, tuned against spoof-detection precision and recall.",
      "Sustained recognition accuracy under lighting variation, blur, pose change, occlusion, and compression by building OpenCV augmentation and image-quality gating, validated through ablation studies and ROC/AUC threshold sweeps.",
      "Reduced inference latency 60% to sub-second p95 by optimizing production serving with request batching, asynchronous processing, model quantization, and ONNX-style GPU deployment workflows.",
      "Set technical direction for the vision and multimodal GenAI roadmap, defining research objectives, evaluation protocols, and architecture and dataset selection while mentoring engineers and research contributors across cross-functional teams.",
    ],
  },
  {
    company: "Resilience Inc", title: "Software Engineer · Computer Vision & Applied ML", date: "AUG 2023 — MAR 2025", place: "CHICAGO, IL",
    bullets: [
      "Improved downstream classification accuracy 25% by building PyTorch vision models with transfer learning and checkpointed experimentation, benchmarking architectures against reusable evaluation protocols.",
      "Engineered OpenCV video and frame processing pipelines for real-time preprocessing, landmark handling, alignment, and image-quality checks, enabling reliable inference across 10K+ users.",
      "Cut inference and page latency 30% by architecting Python and FastAPI services that served vision and personalization models in production with monitoring and drift detection.",
      "Enabled reproducible training by building data curation, labeling, and augmentation pipelines that consolidated multi-source image and behavioral data into versioned benchmark datasets.",
      "Raised engagement 40% on the Selena platform through controlled experiments and A/B tests, and guided junior engineers through architecture decisions and documentation.",
    ],
  },
  {
    company: "Tata Steel", title: "Software Engineer · Vision Systems & Data Platform", date: "APR 2018 — AUG 2023", place: "INDIA",
    bullets: [
      "Achieved 40% API latency improvement and 99.99% uptime by architecting cloud-native Java and Python microservices powering enterprise image and data pipelines feeding downstream vision and ML use cases.",
      "Cut manual processing time 60% by building high-throughput ingestion and preprocessing pipelines that normalized millions of heterogeneous enterprise images and documents for model consumption.",
      "Led a cross-functional engineering team of 6 through full SDLC, providing technical direction, design and experimental review, and mentorship that delivered enterprise platforms on schedule across five years.",
      "Identified and prototyped automation and computer vision opportunities with stakeholders, converting them into a roadmap that replaced manual Learning & Development, IRIS, and Coaching workflows.",
      "Ensured production reliability at enterprise scale through CI/CD automation, automated test pipelines, deployment monitoring, and incident triage across engineering teams.",
    ],
  },
];

const projects = [
  {name:"MetalCompositor", type:"GPU VISION", copy:"A real-time GPU image processing and compositing pipeline with custom Metal shader kernels sustaining 60 FPS on high-resolution frame buffers.", source:"https://github.com/devthedevil/metal-compositor"},
  {name:"AeroInvoice", type:"MULTIMODAL DOCUMENT AI", copy:"An OCR and layout-aware vision service that extracts structured fields from scanned documents with automated confidence scoring.", source:"https://github.com/devthedevil/aero-invoice-intelligence"},
  {name:"TradeSentinel", type:"AGENTIC AI", copy:"An inspectable market-intelligence agent for converting live signals into structured decision support.", source:"https://github.com/devthedevil/tradesentinel", demo:"https://tradesentinel.vercel.app/"},
  {name:"AskMyStore", type:"LANGGRAPH · RAG", copy:"A graph-orchestrated retrieval system for grounded, data-aware commerce conversations.", source:"https://github.com/devthedevil/AskMyStore", demo:"https://ask-my-store.vercel.app/"},
  {name:"Real-time Stock Market Analysis", type:"STREAMING ML", copy:"An event-driven market pipeline for live ingestion, transformation, and analysis.", source:"https://github.com/devthedevil/Realtime-Stock-Market-Analysis"},
  {name:"CME MDP 3.0 Feed Handler", type:"LOW-LATENCY C++", copy:"A multicast market-data feed handler engineered around deterministic parsing and throughput.", source:"https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"},
  {name:"AgentFlow", type:"LANGCHAIN", copy:"Composable agent orchestration built around explicit tools, state, and execution paths.", source:"https://github.com/devthedevil/openAI-Agent-SDK"},
  {name:"LangChain Chat with Search", type:"LLM · TOOLS", copy:"A grounded conversational system connecting language-model reasoning to search tools.", source:"https://github.com/devthedevil/LangChain-Chat-with-Search"},
  {name:"MCP", type:"AI PROTOCOLS", copy:"Experiments in portable tool discovery and context exchange with Model Context Protocol.", source:"https://github.com/devthedevil/MCP"},
  {name:"oxide-hv", type:"RUST SYSTEMS", copy:"A Rust systems project exploring controlled execution and low-level abstractions.", source:"https://github.com/devthedevil/oxide-hv", demo:"https://oxide-hv.vercel.app/"},
  {name:"Experimental Operating System", type:"OS · SYSTEMS", copy:"An operating system built from first principles across memory, files, processes, and interrupts.", source:"https://github.com/devthedevil/EXPOS"},
  {name:"Character Device Driver", type:"LINUX KERNEL", copy:"A kernel-level character driver exploring the boundary between userspace and the kernel.", source:"https://github.com/devthedevil/Character-Device-Driver"},
  {name:"16-Bit RISC Processor", type:"HARDWARE", copy:"A compact processor design spanning datapaths, control, and instruction execution.", source:"https://github.com/devthedevil/Hardware-lab"},
  {name:"Voting App", type:"KUBERNETES", copy:"A distributed, containerized voting workload deployed across multiple Kubernetes services.", source:"https://github.com/devthedevil/Kubernetes-K8"},
  {name:"STRANGERS", type:"FULL STACK", copy:"A polished React social-discovery experience designed and shipped end to end.", source:"https://github.com/devthedevil/Strangers", demo:"https://strangers-react.vercel.app/"},
  {name:"Hire Loop", type:"PRODUCT", copy:"A recruiting workflow product that makes complex hiring activity operationally clear.", source:"https://github.com/devthedevil/hireloop"},
  {name:"Pitch Perfect", type:"iOS · AUDIO", copy:"A native iOS application for recording and transforming voice.", source:"https://github.com/devthedevil/Pitch_Perfect"},
  {name:"Tic Tac Toe", type:"ANDROID", copy:"A native Android game focused on interaction state, rules, and responsive play.", source:"https://github.com/devthedevil/TicTacToe-Game"},
];

const atlas = [
  {id:"question", index:"01", label:"FRAME", title:"Choose the question that changes the roadmap.", copy:"Customer problems become explicit research objectives, candidate architectures, dataset requirements, and a clear definition of success.", stat:"ROADMAP", detail:"research objective → decision boundary", tags:["CUSTOMER SIGNAL", "SOTA REVIEW", "RISK", "HYPOTHESIS"]},
  {id:"measure", index:"02", label:"MEASURE", title:"Design the benchmark before celebrating the model.", copy:"Reusable protocols expose accuracy, FAR/FRR, ROC/AUC, liveness precision/recall, and robustness under real capture conditions.", stat:"99%+", detail:"verification accuracy at calibrated FAR/FRR", tags:["ABLATION", "THRESHOLD", "ROBUSTNESS", "REPRODUCIBLE"]},
  {id:"system", index:"03", label:"ARCHITECT", title:"Treat inference as part of the science.", copy:"GPU serving, batching, asynchronous processing, ONNX deployment, quantization, and drift signals make performance measurable after the notebook.", stat:"−60%", detail:"inference latency to sub-second p95", tags:["GPU", "ONNX", "BATCHING", "DRIFT"]},
  {id:"multiply", index:"04", label:"MULTIPLY", title:"Set direction that makes the whole team faster.", copy:"Architecture reviews, experimental standards, written rationale, mentoring, and roadmap clarity turn isolated wins into sustained capability.", stat:"6", detail:"engineers led through full SDLC", tags:["MENTOR", "REVIEW", "ALIGN", "DELIVER"]},
];

const domains = [
  ["VISION / BIOMETRICS", "Face recognition · detection · landmark alignment · embeddings · similarity · liveness · presentation-attack detection"],
  ["DEEP LEARNING", "PyTorch · OpenCV · ONNX · CNNs · transformers · transfer learning · fine-tuning · representation learning"],
  ["EVALUATION", "FAR / FRR · ROC / AUC · precision / recall · ablation studies · benchmark design · robustness sweeps"],
  ["MULTIMODAL AI", "Vision-language models · LLM inference · RAG · agent orchestration · vector search · safety guardrails"],
  ["ML SYSTEMS", "GPU serving · batching · asynchronous processing · quantization · registry · monitoring · drift · CI/CD"],
  ["TECHNICAL LEADERSHIP", "Research objectives · architecture selection · experimental review · roadmap · mentorship · cross-functional delivery"],
];

function Arrow(){return <span aria-hidden="true">↗</span>}

export default function Portfolio(){
  const [tab,setTab]=useState(0); const [filter,setFilter]=useState("ALL"); const [menu,setMenu]=useState(false); const [scroll,setScroll]=useState(0);
  useEffect(()=>{const fn=()=>setScroll(window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)*100);fn();window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
  const shown=useMemo(()=>filter==="ALL"?projects:projects.filter(p=>filter==="AI / VISION"?/VISION|AI|ML|LANG|OCR/.test(p.type):filter==="SYSTEMS"?/SYSTEMS|KERNEL|HARDWARE|KUBERNETES|LATENCY/.test(p.type):/FULL|PRODUCT|iOS|ANDROID/.test(p.type)),[filter]);
  const active=atlas[tab];
  return <main>
    <div className="read-progress" style={{width:`${scroll}%`}}/>
    <nav className="nav"><a className="logo" href="#top"><b>DK</b><span>VISION<br/>COMMAND</span></a><button className="menu" onClick={()=>setMenu(!menu)}>{menu?"CLOSE":"INDEX"}</button><div className={`links ${menu?"open":""}`} onClick={()=>setMenu(false)}><a href="#atlas">Atlas</a><a href="#experience">Experience</a><a href="#systems">Systems</a><a href="#research">Research</a></div><a className="nav-mail" href="mailto:devkumar.dklv@gmail.com">CONTACT <Arrow/></a></nav>

    <section className="hero" id="top"><Image src="og.png" alt="Vision command atlas with face landmarks, architecture paths, benchmark curves, and research roadmaps" fill priority unoptimized sizes="100vw" className="hero-img"/><div className="hero-overlay"/><div className="hero-content"><p className="overline">SENIOR PRINCIPAL APPLIED SCIENTIST · COMPUTER VISION · BIOMETRICS</p><h1>Set the direction.<br/><em>Make vision real.</em></h1><p className="lede">I lead the path from ambiguous customer problem to research objective, benchmark, architecture, and production system—then make the path repeatable for the team.</p><div className="hero-cta"><a className="primary" href="#atlas">OPEN THE ATLAS <span>↓</span></a><a href="Dev-Kumar-Resume.docx" download>RÉSUMÉ <Arrow/></a></div></div><div className="hero-band"><div><span>01</span><b>99%+</b><p>VERIFICATION<br/>ACCURACY</p></div><div><span>02</span><b>−85%</b><p>ATTACK<br/>SUCCESS RATE</p></div><div><span>03</span><b>−60%</b><p>INFERENCE<br/>LATENCY</p></div><div><span>04</span><b>6</b><p>ENGINEERS<br/>LED</p></div></div></section>

    <section className="opening"><p className="section-no">00 / PRINCIPLE</p><div><h2>Direction is not a title.<br/>It is a <em>system.</em></h2><p>Find the consequential question. Build the smallest credible experiment. Make the evidence legible. Design the production path. Give others the clarity to move.</p></div></section>

    <section className="atlas" id="atlas"><header><p className="section-no">01 / VISION COMMAND ATLAS</p><h2>Four decisions.<br/>One operating system.</h2></header><div className="atlas-shell"><div className="atlas-tabs" role="tablist">{atlas.map((x,i)=><button key={x.id} role="tab" aria-selected={tab===i} onClick={()=>setTab(i)}><span>{x.index}</span><b>{x.label}</b><i>→</i></button>)}</div><div className="atlas-stage" key={active.id}><div className="atlas-copy"><p className="mono">ACTIVE COORDINATE / {active.index}</p><h3>{active.title}</h3><p>{active.copy}</p><div className="chips">{active.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="radar"><div className="radar-ring r1"/><div className="radar-ring r2"/><div className="radar-ring r3"/><div className="sweep"/><i className="dot d1"/><i className="dot d2"/><i className="dot d3"/><strong>{active.stat}</strong><p>{active.detail}</p></div></div></div></section>

    <section className="experience" id="experience"><header className="light-head"><p className="section-no">02 / FIELD RECORD</p><h2>Leadership that<br/>shows its work.</h2></header>{roles.map((role,ri)=><article className="role" key={role.company}><aside><span>0{ri+1}</span><p>{role.date}<br/>{role.place}</p></aside><div><h3>{role.company}</h3><h4>{role.title}</h4><ol>{role.bullets.map((b,bi)=><li key={b}><span>{String(bi+1).padStart(2,"0")}</span><p>{b}</p></li>)}</ol></div></article>)}</section>

    <section className="domains"><header><p className="section-no">03 / TECHNICAL RANGE</p><h2>Depth where it matters.<br/>Range where it compounds.</h2></header><div className="domain-list">{domains.map(([name,copy],i)=><div key={name}><span>{String(i+1).padStart(2,"0")}</span><h3>{name}</h3><p>{copy}</p></div>)}</div></section>

    <section className="systems" id="systems"><header className="light-head"><p className="section-no">04 / BUILT SYSTEMS</p><h2>Experiments with<br/>an exit velocity.</h2></header><div className="filters">{["ALL","AI / VISION","SYSTEMS","PRODUCT"].map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="cards">{shown.map((p,i)=><article key={p.name}><div className="card-top"><span>{String(i+1).padStart(2,"0")}</span><b>{p.type}</b></div><h3>{p.name}</h3><p>{p.copy}</p><div className="card-links"><a href={p.source} target="_blank" rel="noreferrer">SourceCode <Arrow/></a>{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer">Technical Demo <Arrow/></a>}</div></article>)}</div></section>

    <section className="research" id="research"><div className="paper-visual"><div className="curve c1"/><div className="curve c2"/><div className="curve c3"/><span>IEEE</span><i>LEAD AUTHOR</i></div><div className="paper-copy"><p className="section-no">05 / PUBLISHED RESEARCH</p><p className="paper-kicker">FEATURE ENGINEERING · COMPARATIVE EVALUATION</p><h2>Make comparison<br/><em>scientific.</em></h2><p>Comparative Study of Movie Recommendation Systems using Feature Engineering examines how representation choices change recommendation performance—the same instinct for controlled comparison now applied to vision models, biometric thresholds, and multimodal systems.</p><div><a href="https://ieeexplore.ieee.org/document/10094480" target="_blank" rel="noreferrer">PAPER <Arrow/></a><a href="https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb" target="_blank" rel="noreferrer">SOURCE <Arrow/></a><a href="https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view" target="_blank" rel="noreferrer">CERTIFICATE <Arrow/></a></div></div></section>

    <section className="education"><p className="section-no">06 / FOUNDATION</p><div><h2>Learn deeply.<br/>Lead clearly.</h2><article><span>M.S.</span><div><h3>Computer Science</h3><p>Illinois Institute of Technology</p></div></article><article><span>B.S.</span><div><h3>Computer Science</h3><p>National Institute of Technology Calicut</p></div></article></div></section>

    <section className="contact"><p className="section-no">07 / NEXT FRONTIER</p><p className="contact-kicker">COMPUTER VISION · MULTIMODAL AI · TECHNICAL LEADERSHIP</p><h2>Bring the hard<br/>problem <em>into focus.</em></h2><div className="contact-links"><a className="primary" href="mailto:devkumar.dklv@gmail.com">START A CONVERSATION <Arrow/></a><a href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GITHUB <Arrow/></a><a href="https://leetcode.com/u/dev_kumar_dklv/" target="_blank" rel="noreferrer">LEETCODE <Arrow/></a><a href="https://scholar.google.com/citations?user=VXIu5a4AAAAJ&hl=en" target="_blank" rel="noreferrer">SCHOLAR <Arrow/></a></div></section>
  </main>
}
