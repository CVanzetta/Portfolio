import React, { useEffect, useId, useRef, useState } from 'react';
import DemoVideo, { demoMedia } from './DemoVideo';
import { cvFile } from './content';
import POCContext from './POCContext';
import AgentLab from './AgentLab';
import BadmintonReplay from './BadmintonReplay';
import WindowBar from './RetroWindow';
import portraitUrl from './portrait-cutout-v2-540.webp';

const tx = (lang, fr, en) => lang === 'en' ? en : fr;
const asset = name => `${import.meta.env.BASE_URL}${name}`;
export function SiteLogo({ lang }) {
  return <a href="#accueil" className="wordmark" aria-label={tx(lang, 'Charles Vanzetta, accueil', 'Charles Vanzetta, home')}>
    <img src={asset('favicon.svg')} alt="" width="42" height="42"/>
  </a>;
}

export function SiteHeader({ lang, onLanguageChange }) {
  const header = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const measure = () => document.documentElement.style.setProperty('--header-height', `${header.current.getBoundingClientRect().height}px`);
    const resize = new ResizeObserver(measure);
    resize.observe(header.current);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { resize.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  return <header ref={header} className={`header editorial-header ${scrolled ? 'is-scrolled' : ''}`}>
    <SiteLogo lang={lang}/>
    <span className="header-label">CHARLES VANZETTA<br/><span>{tx(lang, 'IA APPLIQUÉE', 'APPLIED AI ENGINEERING')}</span></span>
    <nav aria-label={tx(lang, 'Navigation principale', 'Main navigation')}>
      <a href="#agentique">{tx(lang, 'IA agentique', 'Agentic AI')}</a>
      <a href="#projets">{tx(lang, 'Projets', 'Projects')}</a>
      <a href="#apropos">{tx(lang, 'À propos', 'About')}</a>
      <a className="nav-contact" href="#contact">Contact</a>
    </nav>
    <div className="language-switch" role="group" aria-label={tx(lang, 'Langue du site', 'Site language')}>
      <button type="button" lang="fr" aria-label="Français" aria-pressed={lang === 'fr'} onClick={() => onLanguageChange('fr')}>FR</button>
      <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => onLanguageChange('en')}>EN</button>
    </div>
  </header>;
}

export function Hero({ lang }) {
  return <section className="hero agent-hero" id="accueil" aria-labelledby="hero-title">
    <div className="agent-intro">
      <p className="agent-byline"><span aria-hidden="true">▰</span> {tx(lang, 'Charles Vanzetta / IA appliquée · Systèmes agentiques', 'Charles Vanzetta / Applied AI Engineering · Agentic Systems')}</p>
      <h1 id="hero-title">{tx(lang, 'Des agents de code.', 'Coding agents.')}<br/><em>{tx(lang, 'Des résultats vérifiables.', 'Verifiable results.')}</em></h1>
      <p className="agent-lede">{tx(lang, 'J’ai piloté la refonte et co-développé une plateforme de tests en assurance. J’explore comment des agents peuvent reprendre les tâches répétitives et laisser aux ingénieurs les preuves dont ils ont besoin pour décider.', 'I led the refactor and co-built a regression testing platform in insurance. I explore how agents can take on repetitive work and give engineers the evidence they need to decide what ships.')}</p>
      <div className="agent-actions">
        <a className="agent-primary" href="#poc-qa">{tx(lang, 'Voir le cas en entreprise', 'See the workplace case study')}</a>
        <a className="agent-cv" href="#cang-jie">{tx(lang, 'Découvrir Cang Jié', 'Explore Cang Jié')}</a>
        <a className="agent-cv" href={asset(cvFile(lang))} download>{tx(lang, 'Télécharger mon CV', 'Download my CV')}</a>
      </div>
    </div>
    <ReviewWorkbench lang={lang}/>
  </section>;
}

function ReviewWorkbench({ lang }) {
  const en = lang === 'en';
  const entries = en ? [
    ['01', 'Delegate a specific change', 'Add a regression test for duplicate submissions. Reuse an existing fixture and stay within the test files.'],
    ['02', 'Stop at the permission boundary', 'The agent proposes changing application code. I reject the expansion: this task is about reproducing the bug, not fixing it.'],
    ['03', 'Review the evidence, then decide', 'The test fails on the buggy revision and passes against a fixed reference. I can now review the diff before approving the test.'],
  ] : [
    ['01', 'Déléguer une modification précise', 'Ajouter un test de non-régression pour un envoi en double. Réutiliser une fixture et ne modifier que les fichiers de test.'],
    ['02', 'S’arrêter à la limite des droits', 'L’agent propose de toucher au code de l’application. Je refuse : ici, il doit reproduire le défaut, pas le corriger.'],
    ['03', 'Examiner les preuves, puis décider', 'Le test échoue sur la version qui contient le défaut et passe sur une version corrigée de référence. Je peux relire le diff avant de valider le test.'],
  ];
  return <section className="retro-window review-workbench" aria-labelledby="review-title">
    <WindowBar title="review.log" detail={en ? 'Illustrative scenario' : 'Scénario fictif'}/>
    <div className="review-body">
      <h2 id="review-title">{en ? 'The review workbench' : 'Le carnet de contrôle'}</h2>
      <p>{en ? 'A concrete example of what I would delegate, and what I would still decide.' : 'Un exemple de ce que je déléguerais et des décisions que je garderais.'}</p>
      <ol>
        {entries.map(([number, title, description]) => <li key={number}><details>
          <summary><span className="review-pixel" aria-hidden="true">{number}</span><strong>{title}</strong><span className="plus" aria-hidden="true">+</span></summary>
          <p>{description}</p>
        </details></li>)}
      </ol>
      <a href="#agentique">{en ? 'Compare three orchestration strategies ↓' : 'Comparer trois stratégies d’orchestration ↓'}</a>
    </div>
  </section>;
}

export function CangJieProject({ lang }) {
  const en = lang === 'en';
  return <article className="project retro-window" id="cang-jie" aria-labelledby="cang-jie-title">
    <WindowBar title="cang-jie.exe" detail={en ? 'Personal project · local demo' : 'Projet personnel · démo locale'}/>
    <div className="retro-project-body">
      <div>
        <p className="project-kicker">{en ? 'CODING AGENT SUPERVISION' : 'SUPERVISION D’AGENTS DE CODE'}</p>
        <h3 id="cang-jie-title">Cang Jié</h3>
        <p className="project-summary">{en
          ? 'When several agents work in parallel, which task needs my attention? I’m building a console that brings test results, permission requests and review notes together for each task.'
          : 'Quand plusieurs agents travaillent en parallèle, quelle tâche mérite mon attention ? Je construis une console qui regroupe les résultats de tests, les demandes d’autorisation et les notes de revue par tâche.'}</p>
        <ProjectDetails title={en ? 'Three skills for leading a team of agents' : 'Trois compétences pour piloter des agents'}>
          <div className="case-study">
            <p>{en
              ? 'As agents write more code, I expect review time to become the bottleneck. Here’s how I’d decide where to spend it.'
              : 'Si les agents écrivent davantage de code, je pense que le temps de revue deviendra la ressource rare. Voilà comment je choisirais où le consacrer.'}</p>
            <h4>{en ? 'Set boundaries before delegating' : 'Fixer les limites avant de déléguer'}</h4>
            <p>{en ? 'An agent can edit a test. If it needs to change the acceptance criteria to make that test pass, it must stop and ask.' : 'Un agent peut modifier un test. S’il doit changer les critères d’acceptation pour le faire passer, il doit s’arrêter et demander mon accord.'}</p>
            <h4>{en ? 'Check what the tests actually prove' : 'Évaluer ce que les tests prouvent'}</h4>
            <p>{en ? 'I’d run the new test against the old code first. If it already passes, I need to check whether it ever detected the bug.' : 'Je lancerais le nouveau test sur le code avant correction. S’il passe déjà, je dois vérifier qu’il détecte bien le défaut.'}</p>
            <h4>{en ? 'Choose when to take over' : 'Savoir quand reprendre la main'}</h4>
            <p>{en ? 'I’d compare several runs on the same task, counting retries, cost and human review time. Two agents can finish faster yet leave more work for the reviewer.' : 'Je comparerais plusieurs essais sur une même tâche : nombre de reprises, coût et temps de revue humaine. Deux agents peuvent finir plus vite tout en me laissant plus de travail de vérification.'}</p>
          </div>
        </ProjectDetails>
      </div>
      <figure className="task-trace">
        <figcaption>{en ? 'Example from the local demo · synthetic task' : 'Exemple de la démo locale · tâche fictive'}</figcaption>
        <ol>
          <li><strong>1/2</strong><span>{en ? 'First attempt: one test fails.' : 'Premier essai : un test échoue.'}</span></li>
          <li><strong>2/2</strong><span>{en ? 'After the fix: both tests pass.' : 'Après correction : les deux tests passent.'}</span></li>
        </ol>
        <p>{en ? 'The log timestamps each attempt. I can review a permission request and leave a note on the task.' : 'Le journal horodate chaque essai. Je peux traiter une demande d’autorisation et laisser une note sur la tâche.'}</p>
        <p><strong>{en ? 'Next check: ' : 'Prochaine vérification : '}</strong>{en ? 'Can a running agent receive my note and change course? This local example doesn’t demonstrate that.' : 'Un agent en cours d’exécution peut-il recevoir ma note et changer de direction ? Cet exemple local ne le démontre pas.'}</p>
      </figure>
    </div>
  </article>;
}

export function BadmintonProject({ lang }) {
  const en = lang === 'en';
  return <article className="featured-vision retro-window" id="yolo-badminton" aria-labelledby="badminton-title">
    <WindowBar title="badminton.exe" detail={en ? 'Match review · simulation' : 'Analyse de match · simulation'}/>
    <div className="retro-project-body">
      <div className="featured-vision-copy">
        <h3 id="badminton-title">YOLO Badminton</h3>
        <p>{en ? 'Film your match and review the patterns in your own game. The project uses YOLO to track the rally, then groups your shot choices in comparable situations so you can decide what to practise.' : 'Filme ton match pour repérer tes habitudes de jeu. Le projet s’appuie sur YOLO pour suivre les échanges, puis regroupe tes choix de frappe dans des situations comparables pour t’aider à choisir quoi travailler.'}</p>
        <div className="badminton-coaching">
          <h4>{en ? 'Try this in training' : 'À travailler à l’entraînement'}</h4>
          <p>{en ? 'From the backhand rear corner, alternate straight clears with straight drops when you’re balanced. Replay the points to see when you had time to vary the shot.' : 'En revers de fond de court, alterne dégagement droit et amorti droit quand tu es bien placé. Revois les points pour repérer les moments où tu avais le temps de varier.'}</p>
        </div>
      </div>
      <BadmintonReplay lang={lang}/>
    </div>
  </article>;
}

const topics = [
  { id: 'poc-qa', fr: 'Cas en entreprise', en: 'Workplace case study' },
  { id: 'cang-jie', fr: 'Cang Jié', en: 'Cang Jié' },
  { id: 'yolo-badminton', fr: 'YOLO Badminton', en: 'YOLO Badminton' },
  { id: 'pdf-verifier', fr: 'PDF Verifier', en: 'PDF Verifier' },
  { id: 'algovisualizer', fr: 'AlgoVisualizer', en: 'AlgoVisualizer' },
  { id: 'snake-ai', fr: 'Snake AI', en: 'Snake AI' },
  { id: 'enervision', fr: 'ENERVISION', en: 'ENERVISION' },
];

export function TopicNav({ lang }) {
  return <nav className="project-nav" aria-label={tx(lang, 'Accéder à un projet', 'Jump to a project')}>
    {topics.map(topic => <a href={`#${topic.id}`} key={topic.id}>{topic[lang]}</a>)}
  </nav>;
}

export function ProjectDetails({ title, children, className = '' }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const summary = useRef(null);
  function onToggle(event) {
    const expanded = event.currentTarget.open;
    setOpen(expanded);
    if (!expanded) return;
    requestAnimationFrame(() => {
      if (!summary.current) return;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const top = summary.current.getBoundingClientRect().top;
      if (top < offset || top > window.innerHeight - 60) summary.current.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }
  return <details className={`project-details ${className}`} onToggle={onToggle}>
    <summary ref={summary} aria-expanded={open} aria-controls={id}>{title}<span className="plus" aria-hidden="true">+</span></summary>
    <div id={id} className="accordion-content">{children}</div>
  </details>;
}

export function AlgoShowcase({ lang, children }) {
  const [mode, setMode] = useState('sort');
  const id = useId();
  const hasVideo = Boolean(demoMedia.algorithms.video);
  return <div className="algo-showcase">
    <div className="visual-label"><span>{tx(lang, '03 / RENDRE LE CALCUL VISIBLE', '03 / MAKE COMPUTATION VISIBLE')}</span><span>JAVA 21</span></div>
    {hasVideo && <div className="algo-modes" role="group" aria-label={tx(lang, 'Présentation AlgoVisualizer', 'AlgoVisualizer presentation')}>
      <button type="button" aria-pressed={mode === 'sort'} aria-controls={id} onClick={() => setMode('sort')}>{tx(lang, 'Tri interactif', 'Interactive sorting')}</button>
      <button type="button" aria-pressed={mode === 'video'} aria-controls={id} onClick={() => setMode('video')}>{tx(lang, 'Voir la vidéo', 'Watch the video')} <span aria-hidden="true">↗</span></button>
    </div>}
    <div id={id}>
      {mode === 'video' && hasVideo ? <DemoVideo media={demoMedia.algorithms} lang={lang} title="AlgoVisualizer" description={tx(lang, 'Démonstration de l’application originale.', 'Demonstration of the original application.')}/> : children}
    </div>
    <ul className="algo-categories" aria-label={tx(lang, 'Domaines présents dans le projet', 'Areas covered by the project')}><li>{tx(lang, 'TRIS', 'SORTING')}</li><li>{tx(lang, 'GRAPHES', 'GRAPHS')}</li><li>{tx(lang, 'LABYRINTHES', 'MAZES')}</li></ul>
  </div>;
}

export function ProfessionalPOC({ lang }) {
  const en = lang === 'en';
  const steps = en ? ['Request', 'Ticket / intent', 'AI agent', 'Playwright', 'Application', 'Result', 'Report / evidence'] : ['Demande', 'Ticket / intention', 'Agent IA', 'Playwright', 'Application', 'Résultat', 'Rapport / preuve'];
  return <article className="work-poc poc-story retro-window" id="poc-qa" aria-labelledby="poc-title">
    <WindowBar title="playwright-agent.exe" detail={en ? 'Workplace proof of concept' : 'POC en entreprise'}/>
    <div className="poc-overview retro-project-body">
      <div className="poc-overview-copy">
        <h3 id="poc-title">{en ? 'From a test platform to an agent prototype' : 'D’une plateforme de tests à un POC agentique'}</h3>
        <p>{en ? 'I led the refactor and co-built the Playwright and TypeScript platform. The proof of concept explores how an agent can take a tester’s request, reuse the existing architecture, and add or update a test before running it and reporting the result.' : 'J’ai piloté la refonte et co-développé la plateforme en Playwright et TypeScript. Le POC explore comment un agent peut partir d’une demande du testeur, réutiliser l’architecture en place, puis ajouter ou modifier un test avant de le lancer et de rendre compte du résultat.'}</p>
        <p className="poc-transverse">{en ? 'I also contribute to a group of around ten people with a cross-functional view of the proof of concept and its integration into the company.' : 'Je participe aussi à un groupe d’environ dix personnes avec une vision transverse du POC et de son intégration dans l’entreprise.'}</p>
        <details className="agent-skill-preview">
          <summary>{en ? 'Agent architecture · QA skill' : 'Architecture agentique · skill QA'}</summary>
          <dl>
            <div><dt>{en ? 'Instructions' : 'Consignes'}</dt><dd>{en ? 'Reuse existing fixtures and Page Objects. Add the smallest test that covers the request.' : 'Réutiliser les fixtures et les Page Objects. Écrire le plus petit test qui couvre la demande.'}</dd></div>
            <div><dt>{en ? 'Tools' : 'Outils'}</dt><dd>{en ? 'Read the existing suite, write the spec, run the targeted scenario, and inspect the Playwright trace.' : 'Lire la suite existante, écrire le test, lancer le scénario ciblé et consulter la trace Playwright.'}</dd></div>
            <div><dt>{en ? 'Autonomy limits' : 'Limites d’autonomie'}</dt><dd>{en ? 'Cap retries. If the test still fails or the requirement is ambiguous, return the evidence for human review.' : 'Limiter les tentatives. Si le test échoue encore ou si le besoin est ambigu, transmettre les éléments à une personne pour décision.'}</dd></div>
          </dl>
        </details>
      </div>
      <AgentLab lang={lang}/>
    </div>
    <ProjectDetails className="poc-details" title={en ? 'Explore the approach, my role and the scope' : 'Comprendre la démarche, mon rôle et le périmètre'}>
    <div className="poc-story-grid">
      <div className="poc-story-copy">
        <span className="mono">{tx(lang, 'LE BESOIN MÉTIER', 'THE BUSINESS NEED')}</span>
        <p>{tx(lang, 'Avant de vérifier une anomalie ou de lancer une TNR, un testeur doit souvent retrouver un contrat dans le bon état, naviguer dans l’application et préparer son scénario.', 'Before checking a bug or running regression tests, a tester often needs to find a contract in the right state, navigate the application, and prepare the scenario.')}</p>
        <blockquote><span className="mono">{tx(lang, 'EXEMPLE DE DEMANDE VISÉE', 'EXAMPLE OF A TARGET REQUEST')}</span><p>{tx(lang, '« Prépare un contrat dans cet état, reproduis le scénario du ticket et indique ce qui échoue. »', '“Prepare a contract in this state, reproduce the ticket’s scenario, and tell me what fails.”')}</p></blockquote>
        <p className="poc-purpose">{tx(lang, 'L’objectif : formuler le besoin en langage naturel et déléguer la préparation répétitive au système, pour se concentrer sur le résultat.', 'The goal: describe the need in natural language and delegate repetitive preparation to the system, so the tester can focus on the result.')}</p>
      </div>
      <div className="poc-contribution">
        <span className="mono">{tx(lang, 'MA CONTRIBUTION', 'MY CONTRIBUTION')}</span>
        <h4>{tx(lang, 'Le socle Playwright utilisé par l’agent.', 'The Playwright foundation used by the agent.')}</h4>
        <p>{tx(lang, 'J’ai piloté la refonte et co-développé ce socle en Playwright et TypeScript. Le POC s’appuie sur lui pour agir dans l’application et lancer les tests.', 'I led the refactor and co-built this automation foundation in Playwright and TypeScript. The proof of concept uses it to interact with the application and run tests.')}</p>
        <dl className="poc-stack">
          <div><dt>Playwright / TypeScript</dt><dd>{tx(lang, 'Navigation, scénarios de test et intégration CI/CD.', 'Navigation, test scenarios, and CI/CD integration.')}</dd></div>
          <div><dt>Python / FastAPI</dt><dd>{tx(lang, 'Orchestration du POC et couche API autour du dispositif.', 'Proof of concept orchestration and its API layer.')}</dd></div>
          <div><dt>Jira / LLM</dt><dd>{tx(lang, 'Analyse de la demande et travail sur les tests avec OpenCode et les modèles Qwen ou GLM.', 'Request analysis and work on tests using OpenCode and Qwen or GLM models.')}</dd></div>
        </dl>
      </div>
    </div>
    <div className="poc-scope">
      <section><span className="scope-label">{en ? 'EXISTS TODAY' : 'EXISTANT'}</span><h4>{en ? 'An automation foundation.' : 'Un socle d’automatisation.'}</h4><p>{en ? 'The Playwright and TypeScript foundation I co-developed, with test work and CI/CD integration.' : 'Le socle Playwright et TypeScript que j’ai co-développé, le travail sur les tests et leur intégration CI/CD.'}</p></section>
      <section><span className="scope-label">{en ? 'PROTOTYPE' : 'EN POC'}</span><h4>{en ? 'An agent connected to testing.' : 'Un agent relié aux tests.'}</h4><p>{en ? 'Jira analysis, application access via Playwright, test writing or updates, and test execution through Python orchestration.' : 'Analyse Jira, accès à l’application via Playwright, écriture ou modification des tests et lancement via une orchestration Python.'}</p></section>
      <section><span className="scope-label">{en ? 'TARGET' : 'OBJECTIF'}</span><h4>{en ? 'From request to report.' : 'De la demande au compte rendu.'}</h4><p>{en ? 'Prepare or create the right contract, run the scenario, analyze the result, and return evidence. End-to-end autonomy is not claimed.' : 'Préparer ou créer le bon contrat, exécuter le scénario, analyser le résultat et restituer une preuve. L’autonomie de bout en bout n’est pas revendiquée.'}</p></section>
    </div>
    <div className="poc-workflow">
      <div className="poc-workflow-heading"><h4>{en ? 'The intended workflow' : 'Le parcours visé'}</h4><span className="mono">{en ? 'PROOF OF CONCEPT / TARGET FLOW' : 'POC / PARCOURS CIBLE'}</span></div>
      <ol aria-label={en ? 'Intended workflow, not a claim of a fully autonomous system' : 'Parcours cible, sans revendication d’autonomie complète'}>{steps.map((step, index) => <li key={index}><span className="mono">0{index + 1}</span><strong>{step}</strong>{index < steps.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}</li>)}</ol>
    </div>
    <POCContext lang={lang}/>
    </ProjectDetails>
  </article>;
}

export function AboutSection({ lang }) {
  const en = lang === 'en';
  const manifesto = en ? [
    ['Build.', 'Start from a concrete problem and make something that can be tested.'],
    ['Observe.', 'Measure, instrument, and understand what the system actually does.'],
    ['Iterate.', 'Correct, simplify, and improve until the result is robust.'],
  ] : [
    ['Construire.', 'Partir d’un problème concret et produire quelque chose que l’on peut tester.'],
    ['Observer.', 'Mesurer, instrumenter et comprendre ce que fait réellement le système.'],
    ['Recommencer.', 'Corriger, simplifier et améliorer jusqu’à obtenir quelque chose de robuste.'],
  ];
  return <section className="section retro-window profile-window" id="apropos" aria-labelledby="profile-title">
    <WindowBar title="profil.txt" detail={en ? 'About' : 'À propos'}/>
    <div className="profile-grid">
      <div className="profile-identity">
        <h2 id="profile-title">Charles Vanzetta</h2>
        <figure className="profile-portrait">
          <img src={portraitUrl} width="540" height="720" alt={tx(lang, 'Portrait de Charles Vanzetta', 'Portrait of Charles Vanzetta')} decoding="async"/>
        </figure>
      </div>
      <div className="profile-copy">
        <h3>{en ? 'How I work' : 'Ma façon de travailler'}</h3>
        {en
          ? <p>I use AI to explore ideas, automate repetitive tasks, and get feedback quickly. I take time to frame the problem, check the results, and make the decision. I like the principle behind Cal Newport’s <cite>Deep Work</cite> and set aside time without interruptions for problems that need my full attention.</p>
          : <p>J’utilise l’IA pour explorer des idées, automatiser les tâches répétitives et obtenir un premier retour. Je prends le temps de poser le problème, de vérifier les résultats et de décider. Je me retrouve dans l’idée du <cite>Deep Work</cite> de Cal Newport et je réserve du temps sans interruption aux problèmes qui demandent toute mon attention.</p>}
        <ol className="profile-steps">{manifesto.map(([title, description]) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>
        <div className="experience">
          <h3>{en ? 'Automation & AI' : 'Automatisation & IA'}</h3>
          <p>{tx(lang, 'Mission dans le secteur de l’assurance', 'Insurance software engagement')}</p>
          <p>{en ? 'I led the technical refactor and co-developed the regression platform with Playwright, TypeScript, GitLab CI, and ReportPortal. An AI workflow helps the team triage failures from reports and logs; engineers validate the diagnosis.' : 'J’ai piloté la refonte technique et co-développé la plateforme de non-régression avec Playwright, TypeScript, GitLab CI et ReportPortal. Un workflow IA propose un diagnostic à partir des rapports et des logs, que l’équipe vérifie.'}</p>
          <a className="text-link" href={asset(cvFile(lang))} download>{en ? 'Download my CV' : 'Télécharger mon CV'}</a>
        </div>
      </div>
    </div>
  </section>;
}

export function usePageExperience() {
  useEffect(() => {
    const nodes = [...document.querySelectorAll('[data-reveal]')];
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .06 });
    nodes.forEach(node => { node.classList.add('reveal-ready'); observer.observe(node); });
    const revealAll = () => { if (preference.matches) { nodes.forEach(node => node.classList.add('is-visible')); observer.disconnect(); } };
    revealAll();
    preference.addEventListener('change', revealAll);
    return () => { observer.disconnect(); preference.removeEventListener('change', revealAll); };
  }, []);
}
