import resumePdf from '../assets/sandeep__Machine_learning_CV.pdf';
// Profile portrait kept untouched at full original resolution
import profilePic from '../assets/IMG_20260504_061737.png';

// Dual-theme optimized SARC E-Commerce screenshots
import sarcStoreLight from '../assets/sarc-ecommerce/store-light.webp';
import sarcStoreDark from '../assets/sarc-ecommerce/store-dark.webp';
import sarcAdminLight from '../assets/sarc-ecommerce/admin-light.webp';
import sarcAdminDark from '../assets/sarc-ecommerce/admin-dark.webp';
import sarcLoginLight from '../assets/sarc-ecommerce/login-light.webp';
import sarcLoginDark from '../assets/sarc-ecommerce/login-dark.webp';
import sarcMobileLight from '../assets/sarc-ecommerce/mobile-light.webp';
import sarcMobileDark from '../assets/sarc-ecommerce/mobile-dark.webp';

// Custom dual-theme vector neural-network diagram for ML Models from Scratch
import mlScratchNnLight from '../assets/covers/ml-scratch-nn-light.svg';
import mlScratchNnDark from '../assets/covers/ml-scratch-nn-dark.svg';

import qkdRtCover from '../assets/opt/quantum/rt/free_space.webp';
import qkdTurbCover from '../assets/covers/qkd-atmospheric-turbulence.svg';
import sentimentCover from '../assets/opt/covers/sentiment-analysis.webp';
import fruitVegCoverLight from '../assets/opt/covers/fruits.webp';
import fruitVegCoverDark from '../assets/opt/covers/fruits-dark.webp';
import fruitVegDetailImg from '../assets/opt/covers/fruits_inside_description.webp';
import ghzCover from '../assets/opt/covers/ghz-secret-sharing.webp';
import strokeCoverLight from '../assets/opt/covers/stroke-prediction-light.webp';
import strokeCoverDark from '../assets/opt/covers/stroke-prediction-dark.webp';
import strokePipelineLight from '../assets/covers/stroke-pipeline-light.svg';
import strokePipelineDark from '../assets/covers/stroke-pipeline-dark.svg';
import mlScratchCover from '../assets/opt/covers/ml-from-scratch.webp';
import siliconPvCover from '../assets/covers/B23ph1019_SCAPS-1D.svg';
import perovskiteCover from '../assets/opt/covers/Picture1.webp';
import earthquakeCoverLight from '../assets/opt/covers/earth.webp';
import earthquakeCoverDark from '../assets/opt/covers/earth-dark.webp';
import qkdRt1 from '../assets/quantum/rt/1st_Free_Space/working_process.svg';
import qkdRt2 from '../assets/quantum/rt/1st_Free_Space/Irradiance.svg';
import qkdRt3 from '../assets/opt/quantum/rt/1st_Free_Space/Molecular.webp';
import qkdRt4 from '../assets/opt/quantum/rt/1st_Free_Space/transmittance_regimes.webp';
import qkdRt5 from '../assets/opt/quantum/rt/1st_Free_Space/bb84_eval.webp';
import qkdRt6 from '../assets/opt/quantum/rt/1st_Free_Space/bbm92_eval.webp';

import qkdTurb1 from '../assets/opt/quantum/turb/pdt_comparison.webp';
import qkdTurb2 from '../assets/opt/quantum/turb/pdt_down_up.webp';
import qkdTurb3 from '../assets/opt/quantum/turb/mean_transmittance.webp';
import qkdTurb4 from '../assets/opt/quantum/turb/cubesat_range.webp';
import qkdTurb5 from '../assets/opt/quantum/turb/cubesat_qber.webp';
import qkdTurb6 from '../assets/opt/quantum/turb/refraction_scintillation.webp';

import ghzCircuit1 from '../assets/opt/quantum/rt/for_GHZ/image.webp';
import ghzCircuit2 from '../assets/opt/quantum/rt/for_GHZ/image copy.webp';
import ghzCircuit5 from '../assets/opt/quantum/rt/for_GHZ/image copy 5.webp';

/**
 * Centralized category metadata.
 * Adding a new category here automatically populates filters, icons,
 * Further Reading labels, and timeline graph color coding across the site.
 */
export const categoryMeta = {
  quantum: {
    label: 'Quantum Cryptography & QKD',
    shortLabel: 'Quantum QKD',
    color: '#0ea5e9',
    icon: 'radio',
  },
  'data-science': {
    label: 'Data Science & ML/DL',
    shortLabel: 'ML/DL',
    color: '#3b82f6',
    icon: 'cpu',
  },
  'green-energy': {
    label: 'Green Energy (Article)',
    shortLabel: 'Green Energy',
    color: '#10b981',
    icon: 'sun',
  },
  software: {
    label: 'Engineering & IoT',
    shortLabel: 'Engineering',
    color: '#8b5cf6',
    icon: 'layers',
  },
  research: {
    label: 'Research Work',
    shortLabel: 'Research',
    color: '#d97706',
    icon: 'compass',
  },
  education: {
    label: 'Academic Milestones',
    shortLabel: 'Milestone',
    color: '#ec4899',
    icon: 'award',
  },
};

export const portfolioData = {
  personal: {
    name: 'Sandeep Prasad Gond',
    shortName: 'Sandeep',
    sidebarTagline: 'Believe That Everything Is Possible',
    tagline: '※ Data Science\n\n\n ※ Machine Learning ※ Quantum Technology',
    intro:
      'Building production ML/DL pipelines, statistical data-analysis workflows, and physics-grounded quantum key distribution simulations.',
    about:
      "I'm a final-year BS Physics with Specialization student at IIT Jodhpur with interests spanning Data Science, Artificial Intelligence, and Quantum Technologies.  I enjoy exploring complex problems, building computational solutions, and leveraging data, algorithms, and emerging technologies to develop practical and impactful applications.\n\nMy experience includes data analysis, computational modeling, and simulation-based research, alongside exploring free-space Quantum Key Distribution (QKD), link-budget analysis, BB84/B92/BBM92 key-rate evaluation, and Monte Carlo modeling of atmospheric turbulence. I am also a co-author of two research manuscripts in the Green Energy domain.",
    location: 'IIT Jodhpur, India',
    email: 'sandeep7379025[at]gmail[dot]com',
    linkedin:
      'https://www.linkedin.com/in/sandeep-prasad-gond-2393b228a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    github: 'https://github.com/sandeep33999',
    instagram: 'https://instagram.com/',
    resumeLink: resumePdf,
    profilePic: profilePic,
  },

  /**
   * Skill groups ordered to foreground Data Science/ML/DL and Quantum Cryptography first.
   * Renders in a balanced 2×2 grid on desktop.
   */
  skillGroups: [
    {
      id: 'data-science',
      title: 'Data Science, ML & DL',
      skills: [
        'Python',
        'NumPy',
        'Pandas',
        'SciPy',
        'scikit-learn',
        'PyTorch',
        'TensorFlow',
        'Keras',
        'OpenCV',
        'CUDA',
        'Matplotlib',
        'TF-IDF',
        'NLTK',
        'Apache Spark',
        'Apache Hadoop',
      ],
    },
    {
      id: 'quantum',
      title: 'Quantum Cryptography & Simulation',
      skills: [
        'Qiskit',
        'libRadtran',
        'ARTDECO',
        'BB84 / B92 / BBM92',
        'Monte Carlo PDT',
        'Elliptic-Beam Model',
        'QBER Analysis',
      ],
    },
    {
      id: 'programming',
      title: 'Programming & Data Systems',
      skills: [
        'C++',
        'C',
        'Scala',
        'MySQL',
        'Microsoft SQL Server',
        'MongoDB',
        'Amazon DynamoDB',
        'JavaScript',
        'HTML',
        'CSS',
        '.NET',
        'PowerShell',
      ],
    },
    {
      id: 'tools',
      title: 'Deployment, Cloud & Tools',
      skills: [
        'FastAPI',
        'Flask',
        'JWT',
        'AWS',
        'Apache',
        'Anaconda',
        'Git',
        'GitHub',
        'Jupyter Notebook',
        'Google Colab',
        'LaTeX',
        'Markdown',
        'GNU/Linux',
        'VS Code',
      ],
    },
  ],

  projectCategories: [
    { id: 'all', label: 'All Work' },
    { id: 'quantum', label: categoryMeta.quantum.label },
    { id: 'data-science', label: categoryMeta['data-science'].label },
    { id: 'green-energy', label: categoryMeta['green-energy'].label },
    { id: 'software', label: categoryMeta.software.label },
  ],

  /**
   * Ordered so flagship Quantum Cryptography and Data Science/ML/DL work leads immediately.
   * Date fields (`date`, `startDate`, optional `endDate`) drive cards, detail headers,
   * Further Reading ordering, and the Profile Timeline Graph.
   */
  projects: [
    // === QUANTUM CRYPTOGRAPHY & QKD (FLAGSHIP) ===
    {
      id: 'free-space-qkd-rt',
      featured: true,
      category: 'quantum',
      badge: 'Quantum Specialization Project',
      date: 'Nov 2026',
      startDate: '2026-11-28',
      metric: '0.5% Cross-Code Match',
      shortTitle: 'Free-Space QKD Key-Rate Simulation',
      summary: 'libRadtran & ARTDECO link-budget modeling for BB84, B92, and BBM92.',
      title:
        'Free-Space Quantum Communication: Estimation of Key Rates in Various QKD Protocols Using RT Codes',
      description:
        'Validated of libRadtran and ARTDECO link-budget simulations for BB84, B92, and BBM92 key rates',
      purpose:
        'Satellite-to-ground quantum encryption depends on photons surviving hundreds of kilometers of shifting air, moisture, and aerosols—yet most textbook links plug in a single hand-picked attenuation number. I built this study to replace guesswork with two independent radiative-transfer physics solvers and find out honestly whether atmospheric chemistry or plain beam diffraction actually sets the secret key rate on a real LEO pass.',
      tech: ['libRadtran', 'ARTDECO', 'BB84 / B92 / BBM92', 'Python', 'Qiskit'],
      github:
        'https://github.com/sandeep33999/Free-Space-Quantum-Communication--Estimation-Of-Key-Rates-In-Various-QKD-Protocols-Using-RT-Codes',
      coverImage: qkdRtCover,
      image: [qkdRt1, qkdRt2, qkdRt3, qkdRt4, qkdRt5, qkdRt6],
      fitMode: 'contain',
      features: [
        'Cross-Validated Radiative-Transfer Pipeline: Coupled libRadtran (REPTRAN) and ARTDECO (GAME SW) into a 500 km LEO satellite-to-ground QKD link model across Rayleigh, molecular gas, and Shettle rural aerosol regimes, achieving under 0.1% transmittance and within 0.5% secret key rate agreement across solvers.',
        'Spectral Screening & Dominant Loss Budget: Screened five optical wavelengths (785–1550 nm) across AFGL climate profiles—excluding 1310 nm due to severe water-vapor absorption (0.8–1.2 dB)—and showed that geometric diffraction clipping (7–20 dB) dominates over atmospheric attenuation (0.2–1.7 dB), with aerosols accounting for 87–96% of total atmospheric optical depth.',
        'Multi-Protocol & Wavelength Benchmarking (0°–70° Zenith): Modeled BB84, B92, and entanglement-based BBM92 for Single-Photon (SPS) and decoy-state Weak Coherent Pulse (WCP) sources; demonstrated that 785 nm delivers ~3.5× higher zenith BB84 key rates than 1550 nm due to tighter beam divergence (w(L) of 1.56 m vs. 3.08 m at zenith) and higher Si-SPAD efficiency.',
        'Noise Resilience & Link Failure Thresholds: Established BBM92 as the highest-performing protocol (highest key rate, QBER locked near ~1.0% via coincidence gating, and no trusted satellite node required), while pinpointing B92 (WCP, 1550 nm) key-rate collapse (R = 0) at 70° zenith as diffraction loss and background noise drive QBER (5.0–5.3%) past its 4.8% security limit.',
      ],
      conclusion: {
        title: 'Conclusion & Future Scope',
        keyFindings: [
          'This study systematically explored → Sensitivity of atmosphere and their effect on QKD Protocols.',
          'Geometry beats atmosphere: diffraction costs 7–20 dB, the atmosphere 0.2–1.7 dB.',
          '785 nm ≈ 3.5× the key rate of 1550 nm (BB84 SPS, zenith).',
          'Aerosol is the dominant atmospheric loss: ≈ 10% key-rate loss at 785 nm, ≈ 4% at 1550 nm.',
          'libRadtran and ARTDECO agree within 0.5% on key rate.',
          'Rates fall ×5–11 from 0° to 70°; only B92 (1550 nm, WCP) loses its key.',
        ],
        futureScope: {
          intro:
            'Extend the model to turbulence, finite-key effects and comparison with real satellite-link data.',
          items: [
            { text: 'Turbulence, scintillation and beam wander;', tone: 'teal' },
            { text: 'Cloud and other aerosol models', tone: 'teal' },
            { text: 'Daytime operation with solar background; uplink geometry', tone: 'teal' },
            { text: 'Finite-key analysis', tone: 'magenta' },
            { text: 'Integrate over a full satellite pass for total key per pass', tone: 'magenta' },
          ],
        },
        efficiencyRanking: [
          { text: 'BBM92 highest rate, QBER ≈ 1%, no trusted node', tone: 'ink' },
          { text: 'BB84 robust baseline, rate within 2% of BBM92 at zenith', tone: 'magenta' },
          { text: 'B92 ≈ 0.4× BB84; fails first under noise', tone: 'emerald' },
        ],
        finalRemarks:
          'Linking radiative-transfer codes to QKD formulas gives a transparent, reproducible way to rank protocols and wavelengths for LEO downlinks. Within this model, channel geometry rather than atmospheric composition sets the key rate, and two independent RT codes give the same answer.',
      },
    },
    {
      id: 'turbulence-qkd',
      category: 'quantum',
      badge: 'Quantum Cryptography & Coding (QCL7320)',
      date: 'Nov 2026',
      startDate: '2026-11-20',
      metric: '74° / 66° Cutoffs',
      shortTitle: 'Atmospheric Turbulence in QKD',
      summary: 'Monte Carlo PDT modeling comparing 30 cm satellites and 10 cm CubeSats.',
      darkInvertCover: true,
      title: 'Effect of Atmospheric Turbulence in Quantum Key Distribution',
      description:
        'Monte Carlo PDT optical channel modeling comparing 30 cm Micius-class LEO satellites and 10 cm CubeSats under beam wandering, elliptic deformation, and fog scattering against published benchmarks.',
      purpose:
        'Even on a clear night, tiny pockets of atmospheric turbulence wander and stretch a laser beam until it misses a ground telescope entirely. This project asked a practical engineering question: if space agencies want affordable 10 cm CubeSat quantum nodes instead of massive Micius-class satellites, how steep is the turbulence loss penalty and at what elevation angle does the link stop producing usable keys?',
      tech: ['Elliptic-Beam Model', 'Monte Carlo PDT', 'Satellite QKD', 'Python', 'QBER'],
      github: 'https://github.com/sandeep33999',
      coverImage: qkdTurbCover,
      image: [qkdTurb1, qkdTurb2, qkdTurb3, qkdTurb4, qkdTurb5, qkdTurb6],
      fitMode: 'contain',
      features: [
        'Simulated downlink (-13 dB zenith to -28 dB at 80°) and uplink (-38.7 to -48.6 dB) Probability Distribution of Transmittance (PDT) against Erlangen & Liorni benchmarks.',
        'Computed operational zenith cutoffs: 74° (SP) and 66° (WCP) for 30 cm apertures, plus 5–10 dB loss penalties and 2–6° tighter cutoffs for 10 cm CubeSats.',
        'Modeled atmospheric refraction path elongation (ε_r ≈ 1.08 at 80°) and Huygens–Kirchhoff aperture-averaged scintillation index.',
      ],
    },

    // === DATA SCIENCE & ML/DL (FLAGSHIP) ===
    {
      id: 'sentiment-analysis',
      category: 'data-science',
      badge: 'NLP Pipeline · IIT Jodhpur',
      date: 'Jan – May 2025',
      startDate: '2025-01',
      endDate: '2025-05',
      metric: '80% SVM Accuracy',
      shortTitle: 'Real-Time Sentiment Analysis',
      summary: 'Negation-aware TF-IDF + tuned SVM deployed with Flask.',
      darkInvertCover: true,
      coverFitMode: 'contain',
      title: 'Real-Time Sentiment Analysis Web App',
      description:
        'Built and benchmarked an NLP classification pipeline over 1,000+ text inputs (tokenization, lemmatization, TF-IDF), improving accuracy by 10% via tuning to reach 80% with SVM in a live Flask app.',
      purpose:
        'Off-the-shelf stopword lists routinely throw away tiny words like "not" and "never"—silently flipping a negative review into a positive prediction. I built this web app to learn how linguistic choices during preprocessing change real model accuracy, compare classical classifiers side by side, and turn a notebook experiment into a live service anyone can test sentence by sentence.',
      tech: ['Python', 'Flask', 'scikit-learn', 'NLTK', 'TF-IDF'],
      github: 'https://github.com/sandeep33999/Sentiment-Analysis',
      report: '#',
      coverImage: sentimentCover,
      hideVisualStage: true,
      features: [
        'Negation-Aware NLP Preprocessing: Built textprocessing() in text_preprocessing.py to lowercase input, strip URLs, brackets, XML/HTML tags, punctuation, digits, and @mentions, then tokenize via NLTK and remove stopwords while explicitly preserving negations (not, no, never) prior to SnowballStemmer normalization.',
        'Model Benchmarking & Tuning: Evaluated Logistic Regression, Naïve Bayes, and Support Vector Machine (SVM) classifiers in Proj.ipynb on 1,000+ labeled text samples, boosting performance by ~10% via hyperparameter tuning to achieve 80% test accuracy with SVM.',
        'Serialized Inference Artifacts: Saved the fitted TF-IDF vectorizer (vector.pkl) and trained classifier (model.pkl) with joblib so the Flask server performs low-latency inference without retraining at runtime.',
        'Real-Time Flask API & Browser UI: Implemented app.py with GET / serving index.html and POST /predict calling finalOutput() in output.py, returning JSON sentiment labels (negative, neutral, positive) asynchronously via XMLHttpRequest.',
        'Reproducible Setup & Defensive Handling: Added nltk_modules.py for one-time punkt/stopwords corpus downloads, pinned requirements.txt dependencies, and wrapped prediction logic with try/except fallback handling.',
      ],
    },
    {
      id: 'fruit-veg-classification',
      category: 'data-science',
      badge: 'Computer Vision · Deep Learning',
      date: 'Jan – Feb 2025',
      startDate: '2025-01',
      endDate: '2025-02',
      metric: '98% CNN Accuracy',
      shortTitle: 'Fruit & Vegetable Classification',
      summary: 'Ensemble, MLP, and augmented CNN / ResNet50 benchmark study.',
      title: 'Fruits & Vegetable Image Classification',
      description:
        'Comparative computer vision study spanning Voting ensembles (~97%), SGD-trained MLP (~96%), and augmented deep CNN / ResNet50 architectures reaching ~98% test accuracy.',
      purpose:
        'When people start with image classification, it is tempting to jump straight to a heavy deep network without knowing whether simpler models would already suffice. This project tested that assumption directly—walking step by step from classical ensembles to a custom MLP and finally augmented CNN / ResNet50—to see where each extra layer of complexity genuinely earns its accuracy gain.',
      tech: ['TensorFlow', 'scikit-learn', 'ResNet50', 'SGD Optimizer', 'Data Augmentation'],
      github: 'https://github.com/sandeep33999/Image-Classification',
      coverImageLight: fruitVegCoverLight,
      coverImageDark: fruitVegCoverDark,
      image: fruitVegDetailImg,
      fitMode: 'contain',
      features: [
        'Evaluated KNN, Random Forest, and Logistic Regression, reaching ~97% accuracy with an ensemble Voting Classifier.',
        'Implemented an ANN/MLP using SGD Optimizer and sparse categorical cross-entropy loss (~96% train/val accuracy).',
        'Applied CNN with data augmentation (rescaling, flipping, shearing, rotations, zooms, shifts) to curb overfitting, achieving ~98% accuracy.',
      ],
    },

    // === QUANTUM INFORMATION ===
    {
      id: 'ghz-secret-sharing',
      category: 'quantum',
      badge: 'Quantum Information Protocol',
      date: 'Nov 2026',
      startDate: '2026-11-26',
      metric: '3-Qubit Entanglement',
      shortTitle: 'GHZ Quantum Secret Sharing',
      summary: 'Qiskit simulation of 3-qubit parity correlations and attack bounds.',
      darkInvertCover: true,
      title: 'GHZ Correlations & Quantum Secret-Sharing Demonstration',
      description:
        'Circuit-level Qiskit simulation of three-qubit Greenberger–Horne–Zeilinger (GHZ) non-local parity correlations applied to threshold quantum secret sharing.',
      purpose:
        'In classical cryptography, splitting a secret among two teammates relies on computational assumptions; with three-qubit entanglement, nature itself enforces cooperation. I built this simulation to turn the GHZ paradox from equations on paper into an auditable quantum circuit—verifying both why neither receiver alone can cheat and how quickly an eavesdropper betrays themselves through rising parity errors.',
      tech: ['Qiskit', 'Quantum Information', 'GHZ States', 'Quantum Circuits'],
      github:
        'https://github.com/sandeep33999/GHZ-Correlations-and-a-Quantum-Secret-Sharing-Demonstration',
      report:
        'https://github.com/sandeep33999/GHZ-Correlations-and-a-Quantum-Secret-Sharing-Demonstration/blob/main/Group_12.pdf',
      coverImage: ghzCover,
      staticImages: [
        { src: ghzCircuit1, caption: '(a) GHZ state preparation' },
        { src: ghzCircuit2, caption: '(b) Honest protocol (XYY basis)' },
        { src: ghzCircuit5, caption: '(c) Classical-mixture comparison' },
      ],
      features: [
        'GHZ Correlators & Parity Rule: Derived ⟨M⟩ = cos(kπ/2) across all 8 {X, Y}³ settings (⟨XXX⟩ = +1, ⟨XYY⟩ = ⟨YXY⟩ = ⟨YYX⟩ = −1), giving deterministic parity a = b ⊕ c ⊕ s on the 4 even-k sifted settings (50% sifted fraction).',
        'Two-Party Independence Proof: Verified via partial trace (ρAB = ρAC = (|00⟩⟨00| + |11⟩⟨11|)/2) that P(a, b | α, β) = 1/4 and mutual information I(a; b) = 0 bits, confirming neither receiver alone gains information about Alice’s bit.',
        'Reproducible Qiskit Simulation: Simulated 2,000 protocol rounds per run (master SEED = 2025, Qiskit 2.6.2 / Aer 0.18.4) using StatevectorSampler for honest circuits and SamplerV2 classical feedforward (reset, if_test) for attack and mixture circuits.',
        'Intercept–Resend & Detection Bounds: Derived a 25% expected parity-error rate under Charlie’s uniform X/Y attack on Bob’s qubit (0% when κ = βB, 50% when κ ≠ βB), quantifying detection via 1 − (3/4)^m, a >12.5% threshold rule, Hoeffding bounds, and 95% Wilson intervals.',
        'n-Qubit Generalization & Coherence Test: Extended the parity and vanishing proper-subset correlator checks to n = 3, 4, 5 (requiring n − 1 cooperating receivers) and contrasted |GHZ⟩ against ρmix via phase-scan ⟨M⟩ = cos(ϕ − kπ/2) analysis.',
      ],
      conclusion: {
        title: 'Key Findings & Limitations',
        keyFindings: [
          'Honest run (2,000 rounds, 980 sifted, 245 test): 0/245 parity errors (95% Wilson CI [0, 0.0154]) and 735/735 (100%) joint bit recovery by Bob + Charlie.',
          'Single parties performed at chance level: Bob 51.7% / 52.8%, Charlie 47.8% / 52.7% (all 8 chi-square tests above Bonferroni threshold 0.00625).',
          'Intercept–resend attack: 71/260 (27.3%) errors in one test run and 24.9% ± 1.4% averaged across 200 runs (matching theoretical 25.0%); split diagnostics gave 0/516 when κ = βB and 248/524 (47.3%) when κ ≠ βB.',
          'Finite-sample detection is probabilistic: m = 5 misses ~25% of attacks (Pdet ≈ 0.763); m = 20 achieves ~91% under the 12.5% rule; m ≈ 250 reaches near-certain detection.',
          'GHZ vs. classical mixture: Z-basis statistics are indistinguishable (p = 0.336), while X/Y parity yields 51.0% error for ρmix versus 0% for GHZ.',
          'Scaling (n = 3, 4, 5): exactly half of the 2^n settings are retained, with 0 nonzero proper-subset X/Y correlators and n − 1 required receivers.',
        ],
        futureScope: {
          intro:
            'This demonstration validates ideal-model correlations and one attack model rather than providing a general security proof.',
          items: [
            { text: 'Noiseless simulation only; real hardware introduces gate, decoherence, and readout errors', tone: 'teal' },
            { text: 'Covers uniform intercept–resend on Bob’s qubit, not general malicious collusion', tone: 'teal' },
            { text: 'Assumes authenticated public discussion and a trusted GHZ state source', tone: 'teal' },
            { text: 'Add error correction, privacy amplification, and finite-key security bounds', tone: 'magenta' },
            { text: 'Benchmark on photonic or trapped-ion hardware with X/Y source certification', tone: 'magenta' },
          ],
        },
        finalRemarks:
          'Deterministic three-body X/Y parity relies on genuine GHZ coherence rather than classical Z-basis correlation. Bob and Charlie reconstruct Alice’s secret perfectly only by collaborating, while single-party marginals carry zero information and intercept–resend tampering pushes the test error rate toward 25%.',
      },
    },

    // === TABULAR ML & FOUNDATIONS ===
    {
      id: 'stroke-prediction',
      category: 'data-science',
      badge: 'Clinical Tabular ML',
      date: 'Nov 2024',
      startDate: '2024-11',
      metric: 'Kaggle · 5,110 Rows',
      shortTitle: 'Stroke Risk Prediction',
      summary: 'Supervised tabular ML on Kaggle’s imbalanced 5,110-patient clinical cohort.',
      title: 'Stroke Prediction Using Machine Learning',
      description:
        'Supervised risk-screening pipeline built on the public Kaggle Stroke Prediction Dataset (fedesoriano/stroke-prediction-dataset) covering 5,110 patient records and 10 clinical/demographic predictors (12 columns total, id dropped) under severe 95.1% / 4.9% class imbalance.',
      purpose:
        'Medical screening datasets break naive machine learning intuition: with only 249 stroke cases among 5,110 patients, a useless model that always predicts "no stroke" still scores 95.1% accuracy. The purpose of this project was to confront real-world data flaws—missing BMI entries, skewed classes, and misleading metrics—and build a pipeline focused on catching actual high-risk patients through recall, F1, and ROC-AUC.',
      tech: ['Python', 'Pandas', 'scikit-learn', 'TensorFlow', 'Kaggle Dataset'],
      github: 'https://github.com/sandeep33999',
      report: '#',
      coverImageLight: strokeCoverLight,
      coverImageDark: strokeCoverDark,
      imageLight: [strokePipelineLight],
      imageDark: [strokePipelineDark],
      fitMode: 'contain',
      features: [
        'Kaggle Cohort & Features (5,110 records): Drops unique patient id and models 10 clinical and demographic predictors—gender, age, hypertension, heart_disease, ever_married, work_type, Residence_type, avg_glucose_level, bmi (~201 missing values imputed), and smoking_status—against binary target stroke.',
        'Severe Class Imbalance (95.1% vs. 4.9%): Only 249 rows represent positive stroke events versus 4,861 non-stroke rows; addresses majority-class bias using class weighting / resampling strategies rather than chasing raw accuracy.',
        'Clinical Evaluation Metrics: Prioritizes Recall (Sensitivity), Precision, F1-score, and ROC-AUC over raw accuracy so missed positive cases are penalized explicitly.',
        'Interactive Screening Interface: Wraps preprocessing and trained estimators inside a clean browser interface for exploring how individual clinical factors shift predicted stroke risk.',
      ],
    },
    {
      id: 'ml-from-scratch',
      category: 'data-science',
      badge: 'First-Principles ML',
      date: '2024',
      startDate: '2024-06',
      metric: '6 Models · NumPy Only',
      shortTitle: 'ML Models from Scratch',
      summary: 'Linear, Logistic, SVM, PCA, Decision Tree & Random Forest implemented purely in NumPy.',
      darkInvertCover: true,
      title: 'ML Models from Scratch',
      description:
        'From-scratch NumPy implementations of six foundational machine learning algorithms—Linear Regression, Logistic Regression, Support Vector Machine (SVM), Principal Component Analysis (PCA), Decision Tree, and Random Forest—written without high-level ML estimators and benchmarked against scikit-learn.',
      purpose:
        'Calling model.fit() teaches you an API, not how learning actually happens. I wrote all six core algorithms directly in NumPy—gradients, margins, eigenvalues, split impurities, and bootstrap forests—to build permanent mathematical intuition before relying on production libraries, and to verify my own derivations directly against scikit-learn.',
      tech: ['Python', 'NumPy', 'Matplotlib', 'Linear Algebra', 'scikit-learn'],
      github: 'https://github.com/sandeepusername/ml-from-scratch',
      report: '#',
      coverImage: mlScratchCover,
      imageLight: [mlScratchNnLight],
      imageDark: [mlScratchNnDark],
      fitMode: 'contain',
      features: [
        'Linear Regression: Closed-form Normal Equation solver and batch gradient descent optimizer minimizing Mean Squared Error (MSE), with cost-curve convergence and residual diagnostics.',
        'Logistic Regression: Sigmoid probability mapping trained with binary cross-entropy loss via gradient descent, complete with threshold tuning and decision-boundary plots.',
        'Support Vector Machine (SVM): Maximum-margin linear classifier optimizing regularized hinge loss via sub-gradient descent, comparing margin width across regularization strengths.',
        'Principal Component Analysis (PCA): Mean centering, sample covariance matrix eigendecomposition, explained-variance ratio ranking, and low-dimensional projection.',
        'Decision Tree: Recursive greedy binary splitting using Gini impurity / information gain with configurable max-depth and min-samples stopping criteria to curb overfitting.',
        'Random Forest: Bootstrap aggregation (bagging) combining decorrelated decision trees with random feature subsampling and majority-vote / mean-prediction ensembling.',
        'Benchmarking vs. scikit-learn: Verified numerical equivalence, runtime behavior, and test accuracy/R² parity across synthetic and standard benchmark datasets.',
      ],
    },

    // === PEER-REVIEWED RESEARCH MANUSCRIPTS (ACS SUBMISSIONS) ===
    {
      id: 'acs-cascaded-silicon',
      category: 'green-energy',
      badge: 'ACS Manuscript · Submitted',
      date: 'Jan 2026',
      startDate: '2026-01',
      metric: 'Submitted to ACS',
      shortTitle: 'Cascaded Silicon Photovoltaics',
      summary: 'Co-authored ACS manuscript on heterostructure band alignment.',
      darkInvertCover: true,
      title:
        'Rational Engineering of Cascaded Heterostructures for High-Efficiency Silicon Photovoltaics',
      authors: 'Gond, Sandeep Prasad; Tailor, Naveen Kumar',
      description:
        'Co-authored manuscript analyzing cascaded heterostructure band-alignment engineering to suppress carrier recombination and raise silicon photovoltaic conversion efficiency.',
      purpose:
        'Silicon solar cells already power most of today’s grid, so squeezing out extra efficiency requires solving subtle losses at the interfaces where light turns into current. This co-authored study investigates how carefully cascaded heterostructure stacks can steer electrons and holes apart cleanly before they recombine—moving practical clean-energy devices closer to their physical limits.',
      confidentialNote:
        'This manuscript is currently under submission with the American Chemical Society (ACS). To respect peer-review confidentiality, detailed simulation curves, raw datasets, and final quantitative results are withheld for now and will be uploaded publicly after publication.',
      hideVisualStage: true,
      tech: ['Silicon Photovoltaics', 'Heterostructures', 'Clean Energy', 'Device Physics'],
      report: '#',
      coverImage: siliconPvCover,
      features: [
        'Authors: Gond, Sandeep Prasad; Tailor, Naveen Kumar',
        'Publication Venue: American Chemical Society (ACS) — Status: Submitted',
        'Focuses on rational interface & cascaded architecture design for high-efficiency solar cells.',
      ],
    },
    {
      id: 'acs-double-perovskite',
      category: 'green-energy',
      badge: 'ACS Manuscript · Submitted',
      date: '2026',
      startDate: '2026-03',
      metric: 'Submitted to ACS',
      shortTitle: 'Lead-Free Double-Perovskite PV',
      summary: 'Co-authored ACS manuscript on halide tuning and interfaces.',
      darkInvertCover: true,
      title:
        'From Halide Substitution to Interface Engineering: Understanding Lead-Free Double-Perovskite Photovoltaics',
      authors: 'Sharma, Sanskriti; Gond, Sandeep Prasad; Tailor, Naveen Kumar',
      description:
        'Co-authored study examining halide compositional tuning and charge-transport interface engineering for stable, non-toxic, lead-free double-perovskite solar cells.',
      purpose:
        'Conventional halide perovskites deliver remarkable solar efficiency, yet their dependence on toxic lead remains a serious barrier to large-scale adoption. This co-authored manuscript examines how swapping halides and engineering transport interfaces can make non-toxic, lead-free double-perovskite solar cells more stable and efficient for sustainable energy deployment.',
      confidentialNote:
        'This manuscript is currently under submission with the American Chemical Society (ACS). To respect peer-review confidentiality, experimental/simulation data, figures, and final results are withheld for now and will be shared once the manuscript is published.',
      hideVisualStage: true,
      tech: ['Lead-Free Perovskites', 'Halide Engineering', 'Solar Cells', 'ACS'],
      report: '#',
      coverImage: perovskiteCover,
      features: [
        'Authors: Sharma, Sanskriti; Gond, Sandeep Prasad; Tailor, Naveen Kumar',
        'Publication Venue: American Chemical Society (ACS) — Status: Submitted',
        'Addresses eco-friendly, lead-free photovoltaic materials and charge-transport optimization.',
      ],
    },

    // === SUPPORTING ENGINEERING & IOT ===
    {
      id: 'ecommerce-platform',
      featured: true,
      category: 'software',
      badge: 'Full-Stack Production System',
      date: '2024 – 2026',
      startDate: '2024-03',
      endDate: '2026-12',
      metric: '49–61 req/s · 97% Lighter Media',
      shortTitle: 'SARC E-Commerce',
      summary: 'Hybrid C++17, FastAPI & MySQL commerce platform with analytics and security hardening.',
      title: 'SARC E-Commerce',
      description:
        'Take a tour through a full-stack commerce platform pairing a compiled C++17 inventory and routing engine with FastAPI, MySQL 8.0, role-isolated cookie authentication, and a responsive monochrome storefront and operations console.',
      purpose:
        'Most student web stores stop at CRUD screens and skip security, performance, and data integrity. SARC E-Commerce started as a systems challenge: connect a real C++17 data-structure engine to a live relational backend, harden every login and payment path against common web attacks, measure throughput under real load, and wrap it in a storefront fast enough for everyday shoppers on any device.',
      acknowledgments: {
        summary:
          'Grateful to the contributors who collaborated on building SARC E-Commerce, and to the AI tools that helped design its visual theme.',
        contributors: [
          { name: 'Amit', role: 'Contributor' },
          { name: 'Ram', role: 'Contributor' },
          { name: 'Chirag', role: 'Contributor' },
        ],
        aiTools: [
          { name: 'Claude Code', role: 'Theme design assistance' },
          { name: 'Gemini', role: 'Theme design assistance' },
        ],
      },
      tech: ['C++17', 'FastAPI', 'MySQL 8.0', 'Pybind11', 'JavaScript', 'JWT & bcrypt'],
      github: 'https://github.com/sandeep33999/SARC-E-Commerce',
      report: 'https://github.com/sandeep33999/SARC-E-Commerce/blob/main/README.md',
      coverImageLight: sarcStoreLight,
      coverImageDark: sarcStoreDark,
      imageLight: [sarcStoreLight, sarcAdminLight, sarcLoginLight, sarcMobileLight],
      imageDark: [sarcStoreDark, sarcAdminDark, sarcLoginDark, sarcMobileDark],
      fitMode: 'contain',
      hideDetailMeta: true,
      hideDetailDescription: true,
      features: [],
      tour: {
        galleryStops: [
          {
            id: 'storefront',
            label: 'Storefront',
            tag: 'Discovery & Bag',
            title: 'Editorial catalog built for fast browsing',
            imageLight: sarcStoreLight,
            imageDark: sarcStoreDark,
            caption:
              'A two-row navigation shell separates account actions and live search from category browsing, opening directly onto a counter-scrolling trending showcase reel.',
            callouts: [
              'Live debounced search across product names, categories, and descriptions.',
              'Decimal-accurate discounts (-1.2%, -2.4%, -25%) and real-time stock status.',
              'Guest bags persist locally and merge seamlessly after sign-in.',
            ],
            note: 'Zero frontend build step — semantic HTML, CSS custom properties, and vanilla JavaScript.',
          },
          {
            id: 'admin',
            label: 'Admin Analytics',
            tag: 'Operations Console',
            title: 'Five theme-reactive charts in one workspace',
            imageLight: sarcAdminLight,
            imageDark: sarcAdminDark,
            caption:
              'Behind an isolated administrator cookie sits an analytics dashboard tracking revenue velocity, category mix, stock health, customer ratings, and top performers.',
            callouts: [
              'Sales trend area line with instant Revenue vs. Orders toggle.',
              'Category revenue share, stock health doughnut, and 1–5 star ratings bar.',
              'Low-stock watchlist, product CRUD with WebP uploads, UPI brackets, and coupons.',
            ],
            note: 'Displayed with anonymized sample showcase metrics so no real customer records appear publicly.',
          },
          {
            id: 'auth',
            label: 'Auth & Legal',
            tag: 'Trust Boundary',
            title: 'Role-isolated sign-in with built-in policy controls',
            imageLight: sarcLoginLight,
            imageDark: sarcLoginDark,
            caption:
              'Customers and administrators authenticate through distinct flows with segmented Sign in / Create account tabs, clear conflict recovery, and legal consent banners.',
            callouts: [
              'Duplicate email registration returns 409 Conflict with a direct Sign in action.',
              'Signing into one role immediately revokes any existing cookie from the other.',
              'Cookie consent banner plus Privacy, Terms, and Cookie policy dialogs.',
            ],
            note: 'Passwords are never sent in URLs — POST JSON payloads keep credentials out of access logs.',
          },
          {
            id: 'mobile',
            label: 'Mobile Experience',
            tag: '320px to 1920px+',
            title: 'Responsive commerce on phones and tablets',
            imageLight: sarcMobileLight,
            imageDark: sarcMobileDark,
            caption:
              'Layouts adapt fluidly from 320px phones to wide desktops using adaptive 2/3/4-column grids, horizontally scrollable category rails, and container-query stacked tables.',
            callouts: [
              'Follows the operating system light/dark preference before first paint.',
              'Touch-safe drawers, native modal dialogs, and Escape/keyboard navigation.',
              'All catalog media compressed to lightweight WebP (~97% smaller).',
            ],
            note: 'Respects reduced-motion preferences across marquee reels and transitions.',
          },
        ],
        metrics: [
          { value: '49–61 req/s', label: 'Live search throughput', detail: 'Single production worker (p50 189 ms)' },
          { value: '97%', label: 'Lighter product media', detail: '26.38 MB compressed to 0.83 MB WebP' },
          { value: '150–300', label: 'Concurrent shoppers', detail: 'Comfortable browsing & bag capacity' },
          { value: '162 req/s', label: 'WebP asset delivery', detail: 'Measured on 69 KB product thumbnails' },
        ],
        architecture: [
          {
            icon: 'browser',
            title: 'Responsive Browser UI',
            summary: 'System-adaptive monochrome storefront, split auth views, checkout flow, and five-chart admin console.',
            stack: 'HTML5 · CSS light-dark() · Vanilla JS · Chart.js',
          },
          {
            icon: 'proxy',
            title: 'TLS Reverse Proxy',
            summary: 'Terminates HTTPS in production so session cookies automatically activate the Secure transport flag.',
            stack: 'HTTPS / TLS · Forwarded Headers',
          },
          {
            icon: 'api',
            title: 'FastAPI Service Layer',
            summary: 'Enforces rate limits, CSRF origin checks, strict CSP headers, payload validation, and server-side pricing.',
            stack: 'Python 3.10+ · FastAPI · Pydantic · slowapi',
          },
          {
            icon: 'cpp',
            title: 'Native C++17 Core',
            summary: 'Handles in-memory AVL inventory trees, cart ops, UPI amount-bracket routing, and Dijkstra delivery paths.',
            stack: 'C++17 · Pybind11 Compiled Extension',
          },
          {
            icon: 'db',
            title: 'Relational Persistence',
            summary: 'Pooled ORM storage (10 base + 20 overflow connections) with idempotent startup schema and index migrations.',
            stack: 'MySQL 8.0 · SQLAlchemy ORM · PyMySQL',
          },
          {
            icon: 'media',
            title: 'Hardened Media Pipeline',
            summary: 'Verifies magic bytes, strips metadata/EXIF payloads, and re-encodes uploads into max-800px WebP assets.',
            stack: 'Pillow · 5 MB Cap · Strict Allowlist',
          },
        ],
        chapters: [
          {
            icon: 'store',
            eyebrow: 'Shopping Flow',
            title: 'Storefront & Discovery',
            summary: 'Built to feel instantaneous on every viewport while keeping pricing and stock authoritative.',
            points: [
              'Trending-only dual-column counter-scrolling marquee that pauses on hover.',
              'Sorting by Featured, Price (Low/High), Biggest Savings, and Highest Rated.',
              'Product modal with full descriptions, stock-capped steppers, and verified reviews.',
              'Automatic guest-to-account cart merge immediately after signing in.',
            ],
          },
          {
            icon: 'checkout',
            eyebrow: 'Payments & Routing',
            title: 'Checkout & Campus Delivery',
            summary: 'Every total, item discount, and promo code is recomputed on the server before payment intent generation.',
            points: [
              'Strict UPI intent QR codes rendered inside a dark-mode-safe white frame.',
              'Optional campus drop-off routing powered by Dijkstra shortest-path graphs.',
              'Case-insensitive promo code validation backed by the database.',
              'Internal receipt storage locations are completely hidden from APIs and UI.',
            ],
          },
          {
            icon: 'admin',
            eyebrow: 'Operations',
            title: 'Accounts & Admin Console',
            summary: 'Dedicated tools for catalog curation, customer transparency, and sales diagnostics.',
            points: [
              'Order history with fulfillment mode (Pickup / Delivery) and one verified review per purchase.',
              'Interactive 5-star accessible rating picker limited to genuinely purchased items.',
              'Inventory manager with descriptions, decimal discounts, visibility toggle, and photo preview.',
              'Dynamic UPI bracket routing and alphanumeric coupon rules.',
            ],
          },
          {
            icon: 'ux',
            eyebrow: 'Craft & Accessibility',
            title: 'Design System & Native Primitives',
            summary: 'Clean monochrome aesthetics engineered without heavy frameworks or visual clutter.',
            points: [
              'Zero emojis and zero native alerts — custom 1.6px SVG icons, toasts, and modal dialogs.',
              'Cross-tab synchronized theme preference with inline pre-paint flash prevention.',
              'Keyboard-friendly focus trapping, Escape dismissal, and accessible live announcements.',
              'Cookie consent banner paired with Privacy, Terms, and Cookie policy modals.',
            ],
          },
        ],
        trust: {
          security: [
            {
              title: 'Salted Password Hashing',
              detail: 'Irreversible bcrypt hashes with a 72-character input cap preventing CPU exhaustion attacks.',
              method: 'bcrypt (cost 12)',
            },
            {
              title: 'Timing-Equalized Logins',
              detail: 'Runs a dummy hash verification for unknown accounts to block email-enumeration timing leaks.',
              method: 'Constant-time defense',
            },
            {
              title: 'Dual-Layer CSRF Defense',
              detail: 'Combines SameSite=Lax cookies with strict Origin and Referer host checks on mutating routes.',
              method: '403 on mismatch',
            },
            {
              title: 'Per-IP Rate Limiting',
              detail: 'Throttles sensitive endpoints: admin login 5/min, signup 8/min, login & checkout 10/min, coupons 20/min.',
              method: 'slowapi throttles',
            },
            {
              title: 'XSS, Clickjacking & CSP',
              detail: 'Input stripping, output HTML escaping, strict CSP, nosniff, DENY framing, and no-store API headers.',
              method: 'Hardened HTTP headers',
            },
            {
              title: 'Upload & SQL Injection Guards',
              detail: 'Parameterized ORM queries everywhere; magic-byte verification and WebP re-encoding strip hidden payloads.',
              method: 'ORM + Pillow re-encode',
            },
          ],
          authAndSessions: [
            {
              title: 'Strict Role-Based Cookies',
              detail: 'Customer and administrator JWTs embed explicit role claims and live in separate HttpOnly cookies, blocking role-confusion swaps.',
            },
            {
              title: 'Zero Dual-Login Overlap',
              detail: 'Signing in as a customer revokes any admin cookie and vice versa. Requests carrying both cookies simultaneously are rejected outright.',
            },
            {
              title: 'Immediate Logout Revocation',
              detail: 'Every session token carries a unique identifier added to an in-process revocation list on sign-out to reject cookie replays.',
            },
            {
              title: 'Verified Resource Ownership',
              detail: 'Cart, order, and checkout identity derive strictly from the verified token subject. Reviews require an exact matching order and item purchased by that user.',
            },
            {
              title: 'Canonical Email Uniqueness',
              detail: 'Lowercases, trims, validates, checks case/whitespace-insensitive uniqueness, and returns 409 Conflict with a direct Sign in prompt.',
            },
            {
              title: 'Transparent Cart Hydration',
              detail: 'Valid cookies gracefully recreate an empty in-memory cart session after restarts instead of forcing sudden logouts.',
            },
          ],
          cryptoTruth: [
            {
              layer: 'User Passwords',
              kind: 'One-way hash (irreversible)',
              detail: 'Stored as salted bcrypt hashes. Neither administrators nor the database can recover plaintext passwords.',
            },
            {
              layer: 'Session Tokens (JWT)',
              kind: 'Signed (not encrypted)',
              detail: 'Signed with HMAC-SHA256 using a 48-byte secret so claims cannot be forged. Payloads are Base64URL-encoded and hidden from JavaScript via HttpOnly.',
            },
            {
              layer: 'Network Traffic',
              kind: 'TLS / HTTPS encryption',
              detail: 'Behind a TLS proxy, credentials, emails, cookies, and API payloads are encrypted in transit and Secure cookie flags engage automatically.',
            },
            {
              layer: 'Database & Local Storage',
              kind: 'Host-level permissions',
              detail: 'Operational rows and local backups are not application-layer encrypted at rest; access is guarded by DB credentials and restricted OS permissions (0600/0700).',
            },
          ],
          privacyGuards: [
            'Public product reviews display masked reviewer names instead of email addresses.',
            'Public trending endpoints return catalog metadata only — sales volume and revenue stay admin-only.',
            'Interactive API explorer schemas and raw stack traces are disabled in production.',
            'Environment secrets, database backups, logs, and local receipt data are strictly excluded from source control.',
          ],
        },
        benchmarkMeta:
          'Measured live against the production-mode server (no auto-reload) on a 16-core, 15 GB RAM host running MySQL 8.0.46 (max_connections = 151, pool 10 + 20 overflow).',
        benchmarks: [
          { label: 'WebP Media Delivery', context: '69 KB · concurrency 20', throughput: '161.9 req/s', p50: '124 ms', p95: '159 ms', pct: 100 },
          { label: 'Catalog Search (peak)', context: 'concurrency 30', throughput: '61.0 req/s', p50: '483 ms', p95: '599 ms', pct: 38 },
          { label: 'Catalog Search (steady)', context: 'concurrency 10', throughput: '49.3 req/s', p50: '189 ms', p95: '334 ms', pct: 30 },
          { label: 'Trending Feed', context: 'concurrency 15', throughput: '41.2 req/s', p50: '367 ms', p95: '455 ms', pct: 25 },
          { label: 'bcrypt Auth Check', context: 'CPU-bound · concurrency 1', throughput: '~3.3 / s', p50: '300 ms', p95: '', pct: 6 },
        ],
        limitations: [
          'In-memory carts and C++ inventory trees currently constrain deployment to a single worker process.',
          'Logout revocation lists and rate-limit counters reset on server restart.',
          'Synchronous bcrypt runs on async login routes, capping burst login speed near ~3/sec.',
          'Catalog reads hit MySQL without a short-TTL cache layer yet.',
          'UPI checkout records orders without automated bank/PSP webhook confirmation.',
          'No email verification, forgot-password flow, or encryption at rest yet.',
        ],
        scalability: [
          'Offload bcrypt verification to a thread pool so login bursts never stall sibling requests.',
          'Add a 10–30s catalog and review cache invalidated on edits (projected 50 → 500+ req/s).',
          'Serve static WebP imagery directly from the reverse proxy with immutable cache headers.',
          'Move carts, token revocation, and rate limits to Redis to unlock multi-worker scaling.',
          'Tune database buffer pool memory and add automated off-site encrypted backup rotation.',
          'Containerize the full stack with automated unit and end-to-end browser testing.',
        ],
        futureScope: [
          'OTP / signed-link email verification and self-service password reset.',
          'Signed payment gateway webhooks with idempotency keys and pending states.',
          'Full order lifecycle tracking from placement through delivery confirmation.',
          'Checkout stock reservation locks to prevent last-unit race conditions.',
          'Granular staff/owner/analyst roles with immutable audit trails.',
          'Fuzzy typo-tolerant search, wishlists, on-demand PDF invoices, and installable PWA mode.',
        ],
      },
    },
    {
      id: 'earthquake-detector',
      category: 'software',
      badge: 'Embedded Systems & IoT',
      date: '2024',
      startDate: '2024-01',
      metric: 'CoAP · Real-Time Alert',
      shortTitle: 'IoT Earthquake Detector',
      summary: 'MEMS accelerometer & NodeMCU node streaming CoAP seismic alerts to Blynk IoT.',
      title: 'Earthquake Detector',
      description:
        'Real-time IoT seismic early-warning system built around triaxial MEMS accelerometers, NodeMCU (ESP8266), lightweight CoAP UDP messaging, and live alerting inside the Blynk IoT App.',
      purpose:
        'During an earthquake, even a few seconds of warning before peak ground shaking arrives can give people time to protect themselves. I built this prototype to explore how an inexpensive edge sensor node—using local threshold filtering and low-overhead CoAP packets instead of heavy HTTP polling—can detect sudden triaxial tremor spikes and deliver immediate mobile alerts.',
      tech: ['CoAP', 'NodeMCU', 'Blynk IoT App', 'Accelerometers', 'Arduino', 'C++'],
      github: 'https://github.com/sandeepusername/earthquake-detector',
      report: '#',
      coverImageLight: earthquakeCoverLight,
      coverImageDark: earthquakeCoverDark,
      imageLight: [earthquakeCoverLight],
      imageDark: [earthquakeCoverDark],
      fitMode: 'contain',
      features: [
        'Triaxial MEMS Accelerometer Sensing: Continuously samples X/Y/Z ground acceleration to distinguish sharp P-wave and S-wave seismic bursts from ambient floor vibration.',
        'NodeMCU Edge Processing: Runs lightweight threshold filtering and debouncing directly on ESP8266 hardware to minimize false alarms and trigger immediate local buzzer/beacon warnings.',
        'CoAP Lightweight Telemetry: Streams compact event payloads over CoAP (UDP port 5683) instead of verbose HTTP overhead, lowering bandwidth and power consumption for IoT alert nodes.',
        'Blynk IoT App Alerts: Dispatches instant push notifications and live acceleration telemetry dashboards straight to mobile devices when sustained tremor thresholds are exceeded.',
      ],
    },
  ],

  /**
   * Framed around concrete deliverables in Quantum Cryptography (QKD/channel modeling)
   * and Applied Data Science (ML/DL pipelines and statistical validation).
   */
  experience: [
    {
      id: 'qkd-research-iitj',
      role: 'Undergraduate Researcher — Quantum Cryptography & Channel Modeling',
      company: 'IIT Jodhpur',
      duration: 'May 2023 – Present',
      description: 'Free-Space QKD · Radiative Transfer · Monte Carlo Simulation',
      achievements: [
        'Cross-validated BB84, B92, and BBM92 secret key rates between libRadtran and ARTDECO within 0.5% across 785 nm and 1550 nm optical channels.',
        'Built Monte Carlo PDT and elliptic-beam turbulence simulations quantifying QBER, path elongation, and operational zenith cutoffs (74° SPS / 66° WCP) for LEO and CubeSat links.',
        'Engineered automated Python analysis and visual benchmarking pipelines comparing numerical transmittance models against Erlangen and Liorni benchmarks.',
      ],
    },
    {
      id: 'applied-ml-track',
      role: 'Applied Data Science & Machine Learning Work',
      company: 'IIT Jodhpur · Coursework & Research Builds',
      duration: '2024 – 2025',
      description: 'NLP · Computer Vision · Tabular Modeling · First-Principles ML',
      achievements: [
        'Shipped an end-to-end NLP pipeline (TF-IDF + tuned SVM, 80% test accuracy on 1,000+ inputs) deployed in a Flask interface for real-time inference.',
        'Benchmarked ensemble classifiers (~97%), MLP (~96%), and augmented CNN / ResNet50 architectures (~98% test accuracy) for multi-class image recognition.',
        'Implemented Logistic Regression and PCA from scratch in NumPy—tracking gradient descent convergence and covariance eigendecomposition against scikit-learn.',
      ],
    },
  ],

  education: [
    {
      id: 'iitj-bs',
      degree: 'B.S. Physics with Specialization',
      institution: 'Indian Institute of Technology Jodhpur',
      duration: '2023 – Present',
      highlight: 'Final Year',
    },
    {
      id: 'upmsp-12',
      degree: 'Senior Secondary (Class XII)',
      institution: 'UPMSP',
      duration: '2022',
      highlight: '76.40%',
    },
    {
      id: 'upmsp-10',
      degree: 'Secondary (Class X)',
      institution: 'UPMSP',
      duration: '2020',
      highlight: '82.66%',
    },
  ],

  coursework: [
    'Quantum Cryptography & Coding',
    'Quantum Computing',
    'Machine Learning',
    'Big Data Management',
    'Data Structures & Algorithms',
    'Applied Computational Labs',
    'Introduction to Computer Science',
    'Electronics & Communication Systems',
    'Embedded Systems & IoT',
  ],

  /**
   * Non-project activities, research tracks, and milestones.
   * Automatically merged with `projects` inside the Profile Timeline Graph.
   */
  activities: [
    {
      id: 'bs-physics-iitj',
      category: 'education',
      kind: 'Education',
      title: 'B.S. Physics with Specialization',
      organization: 'IIT Jodhpur',
      date: '2023 – Present',
      startDate: '2023-08',
      endDate: 'Present',
      highlight: 'Undergraduate Degree',
      description:
        'Specializing in quantum cryptography, computational physics, machine learning, and data-driven simulation.',
      tags: ['Quantum Computing', 'Machine Learning', 'Physics'],
    },
    {
      id: 'jee-advanced-2023',
      category: 'education',
      kind: 'Achievement',
      title: 'JEE Advanced — Top 1% Nationally',
      organization: 'National Examination',
      date: 'Jul 2023',
      startDate: '2023-07',
      highlight: 'Top 1% / 1.1M',
      description:
        'Ranked in the top 1% among approximately 1.1 million aspirants in the Joint Entrance Examination (Advanced).',
      tags: ['Mathematics', 'Physics', 'Quantitative Aptitude'],
    },
    {
      id: 'senior-secondary-2022',
      category: 'education',
      kind: 'Education',
      title: 'Senior Secondary Completed',
      organization: 'UPMSP',
      date: '2022',
      startDate: '2022-05',
      highlight: '76.4%',
      description: 'Completed higher secondary schooling with a focus on science and mathematics.',
      tags: ['Science', 'Mathematics'],
    },
    {
      id: 'secondary-2020',
      category: 'education',
      kind: 'Education',
      title: 'Secondary School Completed',
      organization: 'UPMSP',
      date: '2020',
      startDate: '2020-05',
      highlight: '82.4%',
      description: 'Completed secondary education with distinction.',
      tags: ['Foundations'],
    },
  ],
};
