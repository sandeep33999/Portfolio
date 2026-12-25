import resumePdf from '../assets/sandeep__Machine_learning_CV.pdf';
import profilePic from '../assets/IMG_20260504_061737.jpg';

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

import qkdRt1 from '../assets/quantum/rt/solar_spectrum.png';
import qkdRt2 from '../assets/quantum/rt/transmittance_regimes.png';
import qkdRt3 from '../assets/quantum/rt/channel_loss.png';
import qkdRt4 from '../assets/quantum/rt/bb84_eval.png';
import qkdRt5 from '../assets/quantum/rt/bbm92_eval.png';

import qkdTurb1 from '../assets/quantum/turb/pdt_comparison.png';
import qkdTurb2 from '../assets/quantum/turb/pdt_down_up.png';
import qkdTurb3 from '../assets/quantum/turb/mean_transmittance.png';
import qkdTurb4 from '../assets/quantum/turb/cubesat_range.png';
import qkdTurb5 from '../assets/quantum/turb/cubesat_qber.png';
import qkdTurb6 from '../assets/quantum/turb/refraction_scintillation.png';

export const portfolioData = {
  personal: {
    name: "Sandeep Prasad Gond",
    shortName: "Sandeep",
    tagline: "Software Developer · ML & Quantum Systems Researcher",
    intro:
      "I engineer scalable software systems, end-to-end machine learning pipelines, and free-space quantum communication simulations grounded in physics and strong algorithmic fundamentals.",
    about:
      "I am a Final-Year BS Physics with Specialization student at the Indian Institute of Technology Jodhpur (IIT Jodhpur). My work bridges full-stack software engineering, applied machine learning, and scientific computation—spanning free-space quantum key distribution, atmospheric radiative transfer, and next-generation photovoltaics.",
    location: "IIT Jodhpur, India",
    email: "sandeep7379025@gmail.com",
    linkedin:
      "https://www.linkedin.com/in/sandeep-prasad-gond-2393b228a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/sandeep33999",
    instagram: "https://instagram.com/",
    resumeLink: resumePdf,
    profilePic: profilePic,
  },

  skillGroups: [
    {
      id: "programming",
      title: "Programming & Databases",
      skills: ["C", "C++", "Python", "MySQL"],
    },
    {
      id: "ml",
      title: "Machine Learning & Quantum",
      skills: ["NumPy", "Pandas", "scikit-learn", "TensorFlow", "Keras", "Qiskit"],
    },
    {
      id: "web",
      title: "Web Technologies",
      skills: ["HTML", "CSS", "JavaScript"],
    },
    {
      id: "tools",
      title: "Developer Tools",
      skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"],
    },
    {
      id: "os",
      title: "Operating Systems",
      skills: ["GNU/Linux", "Windows"],
    },
  ],

  projectCategories: [
    { id: "all", label: "All Work" },
    { id: "data-science", label: "Data Science & AI/ML" },
    { id: "quantum", label: "Quantum Communication" },
    { id: "green-energy", label: "Green Energy (ACS)" },
    { id: "software", label: "Software & Systems" },
  ],

  projects: [
    // === DATA SCIENCE & AI/ML ===
    {
      id: "sentiment-analysis",
      category: "data-science",
      badge: "Self-Learning · Jan–May 2025",
      metric: "80% SVM Accuracy",
      title: "Real-Time Sentiment Analysis Web App",
      description:
        "End-to-end NLP classification pipeline and Flask web application that categorizes user text into positive, negative, or neutral sentiment in real time.",
      tech: ["Python", "Flask", "scikit-learn", "NLTK", "TF-IDF"],
      github: "https://github.com/sandeep33999",
      report: "#",
      features: [
        "Designed an NLP pipeline with tokenization, stopword removal, lemmatization, and TF-IDF vectorization processing 1,000+ text inputs.",
        "Benchmarked Logistic Regression, Naïve Bayes, and SVM—improving performance by 10% via hyperparameter tuning.",
        "Achieved 80% test accuracy with SVM and deployed the optimized model into an interactive Flask interface.",
      ],
    },
    {
      id: "fruit-veg-classification",
      category: "data-science",
      badge: "Self-Learning · Jan–Feb 2025",
      metric: "98% CNN Accuracy",
      title: "Fruits & Vegetable Image Classification",
      description:
        "Multi-paradigm computer vision study comparing classical ensemble learners, multi-layer perceptrons, and augmented deep CNNs / ResNet50 architectures.",
      tech: ["TensorFlow", "scikit-learn", "ResNet50", "SGD Optimizer", "Data Augmentation"],
      github: "https://github.com/sandeep33999",
      report: "#",
      features: [
        "Evaluated KNN, Random Forest, and Logistic Regression, reaching ~97% accuracy with an ensemble Voting Classifier.",
        "Implemented an ANN/MLP using SGD Optimizer and sparse categorical cross-entropy loss (~96% train/val accuracy).",
        "Applied CNN with data augmentation (rescaling, flipping, shearing, rotations, zooms, shifts) to curb overfitting, achieving ~98% accuracy.",
      ],
    },
    {
      id: "stroke-prediction",
      category: "data-science",
      badge: "ML Course Project · Nov 2024",
      metric: "Clinical Risk UI",
      title: "Stroke Prediction Using Machine Learning",
      description:
        "Predictive healthcare modeling pipeline trained on clinical and demographic patient records to estimate stroke risk with an interactive web interface.",
      tech: ["Python", "Pandas", "scikit-learn", "TensorFlow"],
      github: "https://github.com/sandeep33999",
      report: "#",
      features: [
        "Built and evaluated supervised ML models on clinical and demographic datasets to predict stroke risk.",
        "Deployed an interactive web interface for real-time patient risk prediction and model evaluation.",
      ],
    },
    {
      id: "ml-from-scratch",
      category: "data-science",
      badge: "Foundations · Scratch Implementation",
      metric: "Zero High-Level ML Libs",
      title: "ML Models from Scratch",
      description:
        "Implementations of Logistic Regression and Principal Component Analysis (PCA) from first principles without high-level ML libraries.",
      tech: ["Python", "NumPy", "Matplotlib"],
      github: "https://github.com/sandeepusername/ml-from-scratch",
      report: "#",
      image: [ml1, ml2],
      features: [
        "Custom gradient descent optimization and cost convergence tracking",
        "Covariance eigendecomposition for dimensionality reduction & visualization",
        "Benchmarking & comparative analysis against scikit-learn implementations",
      ],
    },

    // === QUANTUM CRYPTOGRAPHY & COMMUNICATION ===
    {
      id: "free-space-qkd-rt",
      category: "quantum",
      badge: "Quantum Specialization Project",
      metric: "libRadtran & ARTDECO",
      title:
        "Free-Space Quantum Communication: Estimation of Key Rates in Various QKD Protocols Using RT Codes",
      description:
        "Cross-code atmospheric radiative transfer and link-budget study comparing BB84, B92, and BBM92 secret key rates across 785 nm and 1550 nm optical windows.",
      tech: ["libRadtran", "ARTDECO", "BB84 / B92 / BBM92", "Python", "Qiskit"],
      report: `${import.meta.env.BASE_URL}docs/free-space-qkd-rt-codes.pptx`,
      image: [qkdRt1, qkdRt2, qkdRt3, qkdRt4, qkdRt5],
      fitMode: "contain",
      features: [
        "Validated libRadtran (REPTRAN) and ARTDECO (GAME SW) across Rayleigh, molecular gas, and Shettle rural aerosol regimes, agreeing within 0.5% on key rate.",
        "Evaluated Single-Photon (SPS) and decoy-state WCP key rates across 0°–70° zenith angles; showed 785 nm delivers ~3.5× higher zenith BB84 key rate than 1550 nm.",
        "Quantified geometric diffraction clipping (7–20 dB) vs atmospheric attenuation (0.2–1.7 dB), identifying B92 WCP key loss at 70° under 1550 nm attenuation.",
      ],
    },
    {
      id: "turbulence-qkd",
      category: "quantum",
      badge: "Quantum Cryptography & Coding (QCL7320)",
      metric: "Elliptic-Beam PDT",
      title: "Effect of Atmospheric Turbulence in Quantum Key Distribution",
      description:
        "Monte Carlo optical channel modeling comparing Standard 30 cm Micius-class LEO satellites and 10 cm CubeSats under beam wandering, elliptic deformation, and fog scattering.",
      tech: ["Elliptic-Beam Model", "Monte Carlo PDT", "Satellite QKD", "Python", "QBER"],
      report: `${import.meta.env.BASE_URL}docs/qkd-atmospheric-turbulence.pptx`,
      image: [qkdTurb1, qkdTurb2, qkdTurb3, qkdTurb4, qkdTurb5, qkdTurb6],
      fitMode: "contain",
      features: [
        "Simulated downlink (-13 dB zenith to -28 dB at 80°) and uplink (-38.7 to -48.6 dB) Probability Distribution of Transmittance (PDT) against Erlangen & Liorni benchmarks.",
        "Computed operational zenith cutoffs: 74° (SP) and 66° (WCP) for 30 cm apertures, plus 5–10 dB loss penalties and 2–6° tighter cutoffs for 10 cm CubeSats.",
        "Modeled atmospheric refraction path elongation (ε_r ≈ 1.08 at 80°) and Huygens–Kirchhoff aperture-averaged scintillation index.",
      ],
    },
    {
      id: "ghz-secret-sharing",
      category: "quantum",
      badge: "Introduction to Quantum Information",
      metric: "Multipartite Entanglement",
      title: "GHZ Correlations & Quantum Secret-Sharing Demonstration",
      description:
        "Theoretical and circuit-level demonstration of Greenberger–Horne–Zeilinger (GHZ) non-local correlations and their application to quantum secret sharing.",
      tech: ["Qiskit", "Quantum Information", "GHZ States", "Quantum Circuits"],
      report: "#",
      features: [
        "Constructed and simulated three-qubit GHZ entangled states to verify non-classical parity correlations.",
        "Demonstrated threshold quantum secret sharing where classical reconstruction requires collaborative measurement.",
      ],
    },

    // === GREEN ENERGY / PHOTOVOLTAICS (ACS SUBMISSIONS) ===
    {
      id: "acs-cascaded-silicon",
      category: "green-energy",
      badge: "ACS Manuscript · Submitted",
      metric: "Submitted to ACS",
      title:
        "Rational Engineering of Cascaded Heterostructures for High-Efficiency Silicon Photovoltaics",
      authors: "Gond, Sandeep Prasad; Tailor, Naveen Kumar",
      description:
        "Research manuscript investigating cascaded heterostructure band-alignment engineering to suppress carrier recombination and elevate power conversion efficiency in silicon photovoltaics.",
      tech: ["Silicon Photovoltaics", "Heterostructures", "Clean Energy", "Device Physics"],
      report: "#",
      features: [
        "Authors: Gond, Sandeep Prasad; Tailor, Naveen Kumar",
        "Publication Venue: American Chemical Society (ACS) — Status: Submitted",
        "Focuses on rational interface & cascaded architecture design for high-efficiency solar cells.",
      ],
    },
    {
      id: "acs-double-perovskite",
      category: "green-energy",
      badge: "ACS Manuscript · Submitted",
      metric: "Submitted to ACS",
      title:
        "From Halide Substitution to Interface Engineering: Understanding Lead-Free Double-Perovskite Photovoltaics",
      authors: "Sharma, Sanskriti; Gond, Sandeep Prasad; Tailor, Naveen Kumar",
      description:
        "Comprehensive study examining halide compositional tuning and interface engineering strategies to unlock stable, non-toxic, lead-free double-perovskite solar cells.",
      tech: ["Lead-Free Perovskites", "Halide Engineering", "Solar Cells", "ACS"],
      report: "#",
      features: [
        "Authors: Sharma, Sanskriti; Gond, Sandeep Prasad; Tailor, Naveen Kumar",
        "Publication Venue: American Chemical Society (ACS) — Status: Submitted",
        "Addresses eco-friendly, lead-free photovoltaic materials and charge-transport optimization.",
      ],
    },

    // === SOFTWARE & SYSTEMS ===
    {
      id: "ecommerce-platform",
      category: "software",
      badge: "Full-Stack System",
      metric: "Payment Gateway Integrated",
      title: "E-Commerce Platform",
      description:
        "A complete end-to-end e-commerce platform featuring integrated Payment Gateways, real-time inventory synchronization, user authentication, and automated invoicing.",
      tech: ["C++", "MySQL", "JavaScript", "Python", "HTML", "CSS", "Payment Gateways"],
      github: "https://github.com/sandeepusername/cpp-shopping",
      report: "#",
      image: [ecom1, ecom2, ecom3, ecom4, ecom5, ecom6, ecom7, ecom8, ecom9],
      features: [
        "Integrated secure Payment Gateways for seamless checkout and order confirmation",
        "Real-time inventory management and product stock synchronization",
        "User authentication, billing, automated invoice generation, and revenue tracking",
      ],
    },
    {
      id: "earthquake-detector",
      category: "software",
      badge: "IoT & Embedded Systems",
      metric: "Real-Time Seismic Trigger",
      title: "Earthquake Detector",
      description:
        "An IoT-based early warning seismic monitoring system built with Arduino and NodeMCU for real-time vibration detection and instant mobile alerts via Blynk.",
      tech: ["Arduino", "NodeMCU", "Blynk", "C++"],
      github: "https://github.com/sandeepusername/earthquake-detector",
      report: "#",
      features: [
        "Real-time triaxial seismic vibration sensing & threshold filtering",
        "Instant push mobile alerts dispatched via Blynk Cloud over Wi-Fi",
        "Low-latency hardware interrupt handling with visual & buzzer warning states",
      ],
    },
  ],

  experience: [
    {
      id: 1,
      role: "Research Intern / Student Researcher",
      company: "IIT Jodhpur",
      duration: "May 2023 - Present",
      description: "Radiative Transfer Simulation",
      achievements: [
        "Implemented Monte Carlo photon transport simulation.",
        "Improved visualization pipeline for experimental comparison.",
        "Worked with libRadtran and atmospheric models.",
      ],
    },
  ],
};
