import resumePdf from '../assets/sandeep__Machine_learning_CV.pdf';
import profilePic from '../assets/IMG_20260504_061737.png';

import ecom1 from '../assets/e-commerce_data/Pasted image.png';
import ecom2 from '../assets/e-commerce_data/Pasted image (2).png';
import ecom3 from '../assets/e-commerce_data/Pasted image (3).png';
import ecom4 from '../assets/e-commerce_data/Pasted image (4).png';
import ecom5 from '../assets/e-commerce_data/Pasted image (5).png';
import ecom6 from '../assets/e-commerce_data/Pasted image (6).png';
import ecom7 from '../assets/e-commerce_data/Pasted image (7).png';
import ecom8 from '../assets/e-commerce_data/Pasted image (8).png';
import ecom9 from '../assets/e-commerce_data/Pasted image (9).png';

import ml1 from '../assets/ML/Pasted image.png';
import ml2 from '../assets/ML/Pasted image (2).png';

import qkdRtCover from '../assets/quantum/rt/free_space.png';
import qkdTurbCover from '../assets/covers/qkd-atmospheric-turbulence.svg';
import sentimentCover from '../assets/covers/sentiment-analysis.png';
import fruitVegCover from '../assets/covers/fruits.png';
import fruitVegDetailImg from '../assets/covers/fruits_inside_description.png';
import ghzCover from '../assets/covers/ghz-secret-sharing.svg';
import strokeCoverLight from '../assets/covers/stroke-prediction-light.jpg';
import strokeCoverDark from '../assets/covers/stroke-prediction-dark.jpg';
import mlScratchCover from '../assets/covers/ml-from-scratch.svg';
import siliconPvCover from '../assets/covers/B23ph1019_SCAPS-1D.svg';
import perovskiteCover from '../assets/covers/Picture1.svg';
import earthquakeCover from '../assets/covers/earth.png';
import qkdRt1 from '../assets/quantum/rt/1st_Free_Space/working_process.svg';
import qkdRt2 from '../assets/quantum/rt/1st_Free_Space/Irradiance.svg';
import qkdRt3 from '../assets/quantum/rt/1st_Free_Space/Molecular.svg';
import qkdRt4 from '../assets/quantum/rt/1st_Free_Space/transmittance_regimes.png';
import qkdRt5 from '../assets/quantum/rt/1st_Free_Space/bb84_eval.png';
import qkdRt6 from '../assets/quantum/rt/1st_Free_Space/bbm92_eval.png';

import qkdTurb1 from '../assets/quantum/turb/pdt_comparison.png';
import qkdTurb2 from '../assets/quantum/turb/pdt_down_up.png';
import qkdTurb3 from '../assets/quantum/turb/mean_transmittance.png';
import qkdTurb4 from '../assets/quantum/turb/cubesat_range.png';
import qkdTurb5 from '../assets/quantum/turb/cubesat_qber.png';
import qkdTurb6 from '../assets/quantum/turb/refraction_scintillation.png';

import ghzCircuit1 from '../assets/quantum/rt/for_GHZ/image.png';
import ghzCircuit2 from '../assets/quantum/rt/for_GHZ/image copy.png';
import ghzCircuit5 from '../assets/quantum/rt/for_GHZ/image copy 5.png';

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
      category: 'quantum',
      badge: 'Quantum Specialization Project',
      date: 'Nov 2026',
      startDate: '2026-11-28',
      metric: '0.5% Cross-Code Match',
      title:
        'Free-Space Quantum Communication: Estimation of Key Rates in Various QKD Protocols Using RT Codes',
      description:
        'Validated of libRadtran and ARTDECO link-budget simulations for BB84, B92, and BBM92 key rates',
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
      title: 'Effect of Atmospheric Turbulence in Quantum Key Distribution',
      description:
        'Monte Carlo PDT optical channel modeling comparing 30 cm Micius-class LEO satellites and 10 cm CubeSats under beam wandering, elliptic deformation, and fog scattering against published benchmarks.',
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
      title: 'Real-Time Sentiment Analysis Web App',
      description:
        'Built and benchmarked an NLP classification pipeline over 1,000+ text inputs (tokenization, lemmatization, TF-IDF), improving accuracy by 10% via tuning to reach 80% with SVM in a live Flask app.',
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
      title: 'Fruits & Vegetable Image Classification',
      description:
        'Comparative computer vision study spanning Voting ensembles (~97%), SGD-trained MLP (~96%), and augmented deep CNN / ResNet50 architectures reaching ~98% test accuracy.',
      tech: ['TensorFlow', 'scikit-learn', 'ResNet50', 'SGD Optimizer', 'Data Augmentation'],
      github: 'https://github.com/sandeep33999/Image-Classification',
      coverImage: fruitVegCover,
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
      title: 'GHZ Correlations & Quantum Secret-Sharing Demonstration',
      description:
        'Circuit-level Qiskit simulation of three-qubit Greenberger–Horne–Zeilinger (GHZ) non-local parity correlations applied to threshold quantum secret sharing.',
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
      metric: 'Clinical Risk UI',
      title: 'Stroke Prediction Using Machine Learning',
      description:
        'Supervised modeling pipeline over clinical and demographic patient datasets to estimate stroke risk, paired with an interactive evaluation interface.',
      tech: ['Python', 'Pandas', 'scikit-learn', 'TensorFlow'],
      github: 'https://github.com/sandeep33999',
      report: '#',
      coverImageLight: strokeCoverLight,
      coverImageDark: strokeCoverDark,
      features: [
        'Built and evaluated supervised ML models on clinical and demographic datasets to predict stroke risk.',
        'Deployed an interactive web interface for real-time patient risk prediction and model evaluation.',
      ],
    },
    {
      id: 'ml-from-scratch',
      category: 'data-science',
      badge: 'First-Principles ML',
      date: '2024',
      startDate: '2024-06',
      metric: 'NumPy Only',
      title: 'ML Models from Scratch',
      description:
        'Implemented Logistic Regression (custom gradient descent) and Principal Component Analysis (covariance eigendecomposition) purely in NumPy and benchmarked against scikit-learn.',
      tech: ['Python', 'NumPy', 'Matplotlib'],
      github: 'https://github.com/sandeepusername/ml-from-scratch',
      report: '#',
      coverImage: mlScratchCover,
      image: [ml1, ml2],
      features: [
        'Custom gradient descent optimization and cost convergence tracking',
        'Covariance eigendecomposition for dimensionality reduction & visualization',
        'Benchmarking & comparative analysis against scikit-learn implementations',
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
      title:
        'Rational Engineering of Cascaded Heterostructures for High-Efficiency Silicon Photovoltaics',
      authors: 'Gond, Sandeep Prasad; Tailor, Naveen Kumar',
      description:
        'Co-authored manuscript analyzing cascaded heterostructure band-alignment engineering to suppress carrier recombination and raise silicon photovoltaic conversion efficiency.',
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
      title:
        'From Halide Substitution to Interface Engineering: Understanding Lead-Free Double-Perovskite Photovoltaics',
      authors: 'Sharma, Sanskriti; Gond, Sandeep Prasad; Tailor, Naveen Kumar',
      description:
        'Co-authored study examining halide compositional tuning and charge-transport interface engineering for stable, non-toxic, lead-free double-perovskite solar cells.',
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
      category: 'software',
      badge: 'Full-Stack System',
      date: '2024',
      startDate: '2024-03',
      metric: 'Payment Gateway Integrated',
      title: 'E-Commerce Platform',
      description:
        'End-to-end transaction platform with payment gateway integration, real-time MySQL inventory synchronization, authentication, and automated invoicing.',
      tech: ['C++', 'MySQL', 'JavaScript', 'Python', 'HTML', 'CSS', 'Payment Gateways'],
      github: 'https://github.com/sandeepusername/cpp-shopping',
      report: '#',
      image: [ecom1, ecom2, ecom3, ecom4, ecom5, ecom6, ecom7, ecom8, ecom9],
      features: [
        'Integrated secure Payment Gateways for seamless checkout and order confirmation',
        'Real-time inventory management and product stock synchronization',
        'User authentication, billing, automated invoice generation, and revenue tracking',
      ],
    },
    {
      id: 'earthquake-detector',
      category: 'software',
      badge: 'Embedded Systems & IoT',
      date: '2024',
      startDate: '2024-01',
      metric: 'Real-Time Trigger',
      title: 'Earthquake Detector',
      description:
        'IoT seismic early-warning prototype on Arduino and NodeMCU with threshold filtering, local alarms, and instant mobile alerts via Blynk.',
      tech: ['Arduino', 'NodeMCU', 'Blynk', 'C++'],
      github: 'https://github.com/sandeepusername/earthquake-detector',
      report: '#',
      coverImage: earthquakeCover,
      features: [
        'Real-time triaxial seismic vibration sensing & threshold filtering',
        'Instant push mobile alerts dispatched via Blynk Cloud over Wi-Fi',
        'Low-latency hardware interrupt handling with visual & buzzer warning states',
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
      highlight: '76.4%',
    },
    {
      id: 'upmsp-10',
      degree: 'Secondary (Class X)',
      institution: 'UPMSP',
      duration: '2020',
      highlight: '82.4%',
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
