'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Dna,
  BookOpen,
  Calculator,
  Home,
  User,
  Download,
  CheckCircle2,
  Circle,
  Sparkles,
  Lock,
  ChevronRight,
  Clock,
  Award,
  FlaskConical,
  Beaker,
  Microscope,
  Search,
  FileText,
  Briefcase,
  TrendingUp,
  Bot,
  X,
  LogOut,
  RotateCcw,
  AlertTriangle,
  Info,
  Check,
  Play,
  Pause,
  ShieldCheck,
  GraduationCap,
  Layers,
  ArrowRight,
  Zap,
  Smartphone,
  Compass,
  Bookmark,
  BookmarkCheck,
  Loader2,
  Send,
  ShieldAlert,
  ClipboardList,
  Lightbulb,
  Library,
  ExternalLink,
  Copy,
  Quote,
  BarChart3,
  Trash2,
  Plus,
  Globe
} from 'lucide-react';

// ============================================================================
// DATA: 6 CONCEPT LESSONS (SCIENTIFICALLY ACCURATE FOR INDIAN BIOTECH EXAMS)
// ============================================================================
const LESSONS_DATA = [
  {
    id: 'pcr-fundamentals',
    title: 'PCR & Primer Design Fundamentals',
    category: 'Molecular Biology',
    readTime: '6 min read',
    examTags: ['GATE-BT', 'CSIR-NET', 'JAM-BT'],
    summary:
      'Master thermal cycling stages, Taq vs. proofreading DNA polymerases, Mg2+ cofactor dynamics, and rules for designing specific, dimer-free primers.',
    sections: [
      {
        heading: '1. The Three Core Thermal Cycling Steps',
        content:
          'Polymerase Chain Reaction (PCR) amplifies a target DNA segment exponentially (2^n) across 25–35 cycles:\n• Denaturation (94–95°C, 30 s): Breaks hydrogen bonds between complementary strands to yield single-stranded DNA (ssDNA).\n• Annealing (50–65°C, 30 s): Forward and reverse primers hybridize to flanking target sequences. Typically set 3–5°C below the lower primer Tm.\n• Extension (72°C, ~1 min per kb for Taq): Thermostable DNA polymerase synthesizes the new strand in the 5′→3′ direction.'
      },
      {
        heading: '2. Taq vs. Proofreading Polymerases (Pfu / Q5)',
        content:
          '• Taq Polymerase (Thermus aquaticus): High processivity (~1 kb/min), possesses 5′→3′ exonuclease activity, lacks 3′→5′ proofreading exonuclease (error rate ~10⁻⁴), and leaves a 3′ A-overhang (ideal for TA cloning).\n• Pfu / Phusion / Q5: Possess 3′→5′ proofreading activity (10–100× higher fidelity) and generate blunt ends. Essential for site-directed mutagenesis and expression cloning.'
      },
      {
        heading: '3. Role of Mg²⁺ Concentration',
        content:
          'Mg²⁺ ions act as essential cofactors for DNA polymerase and stabilize primer-template duplexes. Too little Mg²⁺ reduces yield; too much Mg²⁺ increases non-specific binding and lowers fidelity (typically 1.5–2.5 mM).'
      }
    ],
    formulas: [
      { label: 'Exponential Amplification', value: 'N = N₀ × 2ⁿ  (where n = number of cycles)' },
      { label: 'Wallace Rule Tm (<14 nt)', value: 'Tm (°C) = 2(A + T) + 4(G + C)' },
      { label: 'Salt-Adjusted Tm', value: 'Tm = 81.5 + 16.6 log₁₀([Na⁺]) + 0.41(%GC) − 675/L' }
    ],
    examTip:
      'GATE-BT & CSIR-NET frequently test the difference between 3′→5′ exonuclease (proofreading) and 5′→3′ exonuclease (used in TaqMan qPCR probes). Remember: Taq has 5′→3′ exo, NOT 3′→5′ exo!'
  },
  {
    id: 'rdna-cloning',
    title: 'Recombinant DNA Technology & Cloning',
    category: 'rDNA Technology',
    readTime: '7 min read',
    examTags: ['GATE-BT', 'CSIR-NET', 'JAM-BT'],
    summary:
      'Understand Type II restriction endonucleases, plasmid vector features, DNA ligase catalysis, and blue-white screening via α-complementation.',
    sections: [
      {
        heading: '1. Type II Restriction Endonucleases',
        content:
          'Type II enzymes (e.g., EcoRI, BamHI, HindIII) recognize 4–8 bp palindromic sequences (with 2-fold rotational symmetry) and cleave within or immediately adjacent to the recognition site, requiring only Mg²⁺ (no ATP). Sticky (cohesive) ends ligate much more efficiently than blunt ends.'
      },
      {
        heading: '2. Essential Features of a Cloning Plasmid (e.g., pUC19)',
        content:
          '• Origin of Replication (ori): Controls copy number (e.g., ColE1-derived high-copy ori in pUC19).\n• Selectable Marker: Confers antibiotic resistance (e.g., ampR / bla gene) to identify transformed cells.\n• Multiple Cloning Site (MCS / Polylinker): Cluster of unique restriction sites located inside the lacZ′ gene.'
      },
      {
        heading: '3. Blue-White Screening (α-Complementation)',
        content:
          'When host E. coli (carrying lacZΔM15) is transformed with empty pUC19, the plasmid-encoded α-peptide complements the host ω-fragment to form active β-galactosidase. In the presence of IPTG (inducer) and X-gal (chromogenic substrate), colonies turn BLUE. Insertion of foreign DNA into the MCS disrupts lacZ′ (insertional inactivation), yielding WHITE recombinant colonies.'
      }
    ],
    formulas: [
      { label: 'Average Cutting Frequency', value: '1 site every 4ⁿ bp (n = recognition site length)' },
      { label: 'Insert:Vector Molar Ratio', value: 'Insert mass (ng) = [Ratio × Insert kb / Vector kb] × Vector mass (ng)' }
    ],
    examTip:
      'Alkaline phosphatase (CIP / SAP) is used to remove 5′-phosphate groups from linearized vector DNA to prevent self-ligation (re-circularization) during cloning.'
  },
  {
    id: 'bioprocess-kinetics',
    title: 'Bioprocess Engineering: Microbial Growth Kinetics',
    category: 'Bioprocess Engg',
    readTime: '8 min read',
    examTags: ['GATE-BT', 'JAM-BT'],
    summary:
      'Analyze exponential growth, Monod substrate kinetics, biomass yield coefficients, and operational modes (batch, fed-batch, and chemostat).',
    sections: [
      {
        heading: '1. Exponential Growth & Specific Growth Rate (μ)',
        content:
          'During the log (exponential) phase in batch culture, biomass concentration (X) increases proportionally to existing biomass: dX/dt = μX. The doubling time (td) is inversely proportional to μ.'
      },
      {
        heading: '2. Monod Equation',
        content:
          'Relates specific growth rate (μ) to the limiting substrate concentration (S). Ks is the substrate affinity constant — the substrate concentration at which μ = μmax / 2. Lower Ks indicates higher affinity for the substrate.'
      },
      {
        heading: '3. Continuous Culture (Chemostat) & Washout',
        content:
          'In a steady-state chemostat (dX/dt = 0), the specific growth rate equals the dilution rate (μ = D = F/V). If the dilution rate exceeds the critical dilution rate (D > Dcrit ≈ μmax), cells are washed out faster than they can divide.'
      }
    ],
    formulas: [
      { label: 'Monod Equation', value: 'μ = μmax · S / (Ks + S)' },
      { label: 'Doubling Time', value: 'td = ln(2) / μ ≈ 0.693 / μ' },
      { label: 'Biomass Yield (Yx/s)', value: 'Yx/s = ΔX / (−ΔS) = (X − X₀) / (S₀ − S)' },
      { label: 'Chemostat Dilution Rate', value: 'D = F / V = μ  (at steady state)' }
    ],
    examTip:
      'GATE-BT numericals love Chemostat productivity (D·X) and Monod calculations. Always check units: convert min⁻¹ to h⁻¹ consistently before calculating td or D!'
  },
  {
    id: 'enzyme-kinetics',
    title: 'Enzyme Kinetics & Inhibition',
    category: 'Biochemistry',
    readTime: '7 min read',
    examTags: ['GATE-BT', 'CSIR-NET', 'JAM-BT'],
    summary:
      'Decode Michaelis-Menten kinetics, kcat/Km catalytic efficiency, Lineweaver-Burk double-reciprocal plots, and reversible inhibition mechanisms.',
    sections: [
      {
        heading: '1. Michaelis-Menten Kinetics',
        content:
          'Assumes steady-state [ES] formation (Briggs-Haldane). Vmax is the maximum velocity at saturating [S], and Km is the substrate concentration at which v₀ = Vmax / 2. Turnover number kcat = Vmax / [Et]. Catalytic efficiency is given by kcat / Km (diffusion limit ~10⁸–10⁹ M⁻¹s⁻¹).'
      },
      {
        heading: '2. Reversible Inhibition Signatures',
        content:
          '• Competitive Inhibition: Inhibitor binds free enzyme (E) at active site. Apparent Km INCREASES (αKm); Vmax remains UNCHANGED. Lines intersect on the y-axis in a Lineweaver-Burk plot.\n• Uncompetitive Inhibition: Inhibitor binds only the ES complex. Both apparent Km and Vmax DECREASE by the same factor (α′). Lines are PARALLEL.\n• Pure Non-Competitive Inhibition: Inhibitor binds E and ES with equal affinity. Km is UNCHANGED; Vmax DECREASE. Lines intersect on the x-axis.'
      }
    ],
    formulas: [
      { label: 'Michaelis-Menten', value: 'v₀ = (Vmax · [S]) / (Km + [S])' },
      { label: 'Lineweaver-Burk', value: '1/v₀ = (Km / Vmax)(1/[S]) + 1/Vmax' },
      { label: 'Turnover Number', value: 'kcat = Vmax / [E]total' }
    ],
    examTip:
      'Quick memory hack for Lineweaver-Burk intersections: Competitive = Y-axis (Vmax same), Non-competitive = X-axis (Km same), Uncompetitive = Parallel (slope Km/Vmax stays constant).'
  },
  {
    id: 'gene-regulation',
    title: 'Prokaryotic Gene Regulation: Lac & Trp Operons',
    category: 'Molecular Biology',
    readTime: '6 min read',
    examTags: ['CSIR-NET', 'GATE-BT', 'JAM-BT'],
    summary:
      'Compare inducible vs. repressible operons, positive regulation via CAP-cAMP catabolite repression, and transcriptional attenuation in the trp operon.',
    sections: [
      {
        heading: '1. The Lac Operon (Inducible, Negative + Positive Control)',
        content:
          'Encodes lacZ (β-galactosidase), lacY (permease), and lacA (transacetylase). Normally repressed by the LacI tetramer binding the operator (O). Allolactose (true inducer) binds LacI, causing derepression.\n• Positive Control (Catabolite Repression): When glucose is LOW, cAMP levels are HIGH. The cAMP-CAP (CRP) complex binds upstream of the lac promoter and recruits RNA polymerase for high-level transcription.'
      },
      {
        heading: '2. Merozygote (Partial Diploid) Genetics',
        content:
          '• lacI⁺ is trans-dominant over lacI⁻ (repressor is diffusible).\n• lacIˢ (super-repressor) is trans-dominant over lacI⁺ (cannot bind inducer, permanently off).\n• lacOᶜ (operator constitutive) is cis-dominant (affects only genes on the same DNA molecule).'
      },
      {
        heading: '3. The Trp Operon (Repressible + Attenuation)',
        content:
          'When tryptophan is HIGH, Trp acts as a corepressor, activating TrpR to shut down transcription. Additionally, attenuation uses coupled transcription-translation of a leader peptide (trpL with two tandem Trp codons): high Trp causes rapid translation and formation of a 3–4 terminator hairpin; low Trp stalls the ribosome at Trp codons, forming the 2–3 anti-terminator hairpin.'
      }
    ],
    formulas: [
      { label: 'Max Lac Expression', value: 'Lactose Present (+)  AND  Glucose Absent (−) → High cAMP-CAP' },
      { label: 'Trp Attenuation', value: 'High Trp → 3:4 Terminator Hairpin | Low Trp → 2:3 Anti-terminator' }
    ],
    examTip:
      'CSIR-NET Part C almost always includes a partial diploid (F′ lacI⁻ lacOᶜ lacZ⁺ / lacI⁺ lacO⁺ lacZ⁻) question. Always check cis-acting elements (O, P) locally on each chromosome first!'
  },
  {
    id: 'immunology-basics',
    title: 'Immunology Fundamentals: Antibodies, ELISA & Hybridoma',
    category: 'Immunology',
    readTime: '6 min read',
    examTags: ['CSIR-NET', 'GATE-BT', 'JAM-BT'],
    summary:
      'Review the 5 immunoglobulin classes, ELISA assay formats, and monoclonal antibody production using HAT medium selection.',
    sections: [
      {
        heading: '1. Five Immunoglobulin (Ig) Isotypes',
        content:
          '• IgG: Most abundant in serum (~75%), monomer, ONLY class that crosses the placenta, strong opsonization & complement activation.\n• IgM: First antibody produced in primary immune response, pentamer (with J-chain) in serum, highest avidity & strongest classical complement activator.\n• IgA: Predominant in mucosal secretions (dimer with secretory component + J-chain).\n• IgE: Mediates Type I hypersensitivity (allergy) and anti-helminth defense via FcεRI on mast cells/basophils.\n• IgD: Co-expressed with IgM on mature naive B cells as BCR.'
      },
      {
        heading: '2. ELISA Formats',
        content:
          '• Indirect ELISA: Detects antibodies in patient serum (e.g., HIV screening).\n• Sandwich ELISA: Captures antigen between two antibodies (high specificity; ideal for cytokines/hormones).\n• Competitive ELISA: Signal is inversely proportional to antigen concentration.'
      },
      {
        heading: '3. Monoclonal Antibodies & HAT Selection',
        content:
          'Kohler & Milstein fused antigen-primed B cells (HGPRT⁺, short-lived) with myeloma cells (HGPRT⁻, immortal) using PEG. In HAT medium (Hypoxanthine, Aminopterin, Thymidine), Aminopterin blocks de novo purine/pyrimidine synthesis. Unfused myeloma cells die (cannot use salvage pathway); unfused B cells die naturally; only hybridomas survive.'
      }
    ],
    formulas: [
      { label: 'HAT Medium Logic', value: 'Aminopterin blocks de novo pathway → Requires HGPRT⁺ (from B cell) + Immortality (from Myeloma)' }
    ],
    examTip:
      'Remember: Papain cleaves IgG ABOVE the disulfide hinge into 2 Fab + 1 Fc fragment, whereas Pepsin cleaves BELOW the hinge into 1 F(ab′)₂ + degraded Fc fragments.'
  }
];

// ============================================================================
// DATA: 15 AUTHENTIC EXAM PRACTICE QUESTIONS (GATE-BT / CSIR-NET / JAM-BT)
// ============================================================================
const QUIZ_QUESTIONS = [
  {
    id: 1,
    exam: 'GATE-BT',
    topic: 'Bioprocess Engineering',
    isNumerical: true,
    question:
      'A bacterial culture grows exponentially with a specific growth rate (μ) of 0.3465 h⁻¹. What is the doubling time (td) of this culture?',
    options: ['1.0 hour', '2.0 hours', '2.5 hours', '3.5 hours'],
    correctIndex: 1,
    explanation:
      'Doubling time td = ln(2) / μ = 0.693 / 0.3465 = 2.0 hours. This is a classic GATE-BT numerical check.'
  },
  {
    id: 2,
    exam: 'CSIR-NET',
    topic: 'Molecular Biology',
    question:
      'Which enzymatic activity is ABSENT in native Taq DNA polymerase, making it unsuitable for high-fidelity cloning without proofreading?',
    options: [
      '5′→3′ DNA polymerase activity',
      '5′→3′ exonuclease activity',
      '3′→5′ exonuclease activity',
      'Terminal transferase (A-tailing) activity'
    ],
    correctIndex: 2,
    explanation:
      'Taq DNA polymerase lacks 3′→5′ proofreading exonuclease activity, resulting in a higher error rate (~10⁻⁴). It does possess 5′→3′ exonuclease activity.'
  },
  {
    id: 3,
    exam: 'JAM-BT',
    topic: 'rDNA Technology',
    question:
      'In blue-white screening using pUC19 vector and E. coli host on X-gal + IPTG + Ampicillin agar plates, recombinant colonies containing an insert in the MCS appear:',
    options: [
      'Blue, due to active β-galactosidase',
      'White, due to insertional inactivation of lacZ′',
      'Red, due to fermentation of lactose',
      'Unable to grow due to ampR disruption'
    ],
    correctIndex: 1,
    explanation:
      'Insertion of foreign DNA into the MCS disrupts the lacZ′ α-peptide, preventing α-complementation. Without active β-galactosidase, X-gal is not cleaved, yielding white colonies.'
  },
  {
    id: 4,
    exam: 'GATE-BT',
    topic: 'Biochemistry',
    isNumerical: true,
    question:
      'An enzyme obeys Michaelis-Menten kinetics with Vmax = 100 μmol/min and Km = 5 mM. What is the initial reaction velocity (v₀) when the substrate concentration [S] is 15 mM?',
    options: ['25 μmol/min', '50 μmol/min', '75 μmol/min', '80 μmol/min'],
    correctIndex: 2,
    explanation:
      'Using v₀ = (Vmax × [S]) / (Km + [S]) = (100 × 15) / (5 + 15) = 1500 / 20 = 75 μmol/min.'
  },
  {
    id: 5,
    exam: 'CSIR-NET',
    topic: 'Biochemistry',
    question:
      'In a Lineweaver-Burk double-reciprocal plot, an uncompetitive enzyme inhibitor produces lines that are:',
    options: [
      'Intersecting on the Y-axis',
      'Intersecting on the X-axis',
      'Parallel to the uninhibited line',
      'Intersecting in the second quadrant'
    ],
    correctIndex: 2,
    explanation:
      'Uncompetitive inhibitors bind only to the ES complex, decreasing both apparent Km and Vmax by the same factor (α′). Thus, the slope (Km/Vmax) stays constant, giving parallel lines.'
  },
  {
    id: 6,
    exam: 'CSIR-NET',
    topic: 'Gene Regulation',
    question:
      'In the E. coli lac operon, which of the following conditions results in MAXIMUM transcription of lacZ?',
    options: [
      'High glucose, high lactose',
      'Low glucose, low lactose',
      'Low glucose, high lactose',
      'High glucose, low lactose'
    ],
    correctIndex: 2,
    explanation:
      'High lactose (allolactose) removes the LacI repressor, while low glucose elevates intracellular cAMP, enabling the cAMP-CAP complex to strongly activate RNA polymerase.'
  },
  {
    id: 7,
    exam: 'JAM-BT',
    topic: 'Immunology',
    question:
      'Which immunoglobulin class is the FIRST to be secreted during a primary immune response and exists primarily as a pentamer in human serum?',
    options: ['IgG', 'IgA', 'IgM', 'IgE'],
    correctIndex: 2,
    explanation:
      'IgM is the first isotype produced in a primary humoral response. Its pentameric structure (held by a J-chain) gives it 10 antigen-binding sites and potent complement activation.'
  },
  {
    id: 8,
    exam: 'GATE-BT',
    topic: 'Bioprocess Engineering',
    question:
      'In a continuous stirred-tank bioreactor (chemostat) operating at steady state with sterile feed, washout of microbial cells occurs when:',
    options: [
      'Dilution rate D = 0',
      'Dilution rate D < μmax',
      'Dilution rate D > Dcrit (≈ μmax)',
      'Substrate concentration S = Ks'
    ],
    correctIndex: 2,
    explanation:
      'At steady state, μ = D. If the dilution rate D exceeds the maximum specific growth rate (Dcrit), cells are removed from the reactor faster than they can divide, causing washout.'
  },
  {
    id: 9,
    exam: 'CSIR-NET',
    topic: 'Immunology',
    question:
      'During hybridoma technology for monoclonal antibody production, why do unfused myeloma cells die in HAT medium?',
    options: [
      'They lack the ability to divide indefinitely',
      'Aminopterin blocks de novo nucleotide synthesis and myeloma cells lack HGPRT',
      'Hypoxanthine is directly toxic to myeloma cell membranes',
      'Thymidine induces apoptosis in B-cell derived tumors'
    ],
    correctIndex: 1,
    explanation:
      'Aminopterin blocks de novo purine/pyrimidine synthesis. Myeloma cells are engineered to be HGPRT⁻, so they cannot use the salvage pathway (Hypoxanthine + Thymidine) and die.'
  },
  {
    id: 10,
    exam: 'JAM-BT',
    topic: 'Molecular Biology',
    question:
      'A Type II restriction endonuclease with a 6-base-pair palindromic recognition sequence (like EcoRI) will statistically cut random DNA (50% GC) approximately once every:',
    options: ['256 bp', '1,024 bp', '4,096 bp', '65,536 bp'],
    correctIndex: 2,
    explanation:
      'For a 6-bp recognition site in random DNA, the average cutting frequency is 4⁶ = 4,096 base pairs.'
  },
  {
    id: 11,
    exam: 'CSIR-NET',
    topic: 'Gene Regulation',
    question:
      'In an E. coli merozygote with genotype F′ (lacI⁻ lacOᶜ lacZ⁺) / (lacI⁺ lacO⁺ lacZ⁻), how will β-galactosidase (lacZ) be expressed?',
    options: [
      'Inducible (only in presence of lactose)',
      'Constitutive (expressed with or without lactose)',
      'Uninducible (never expressed)',
      'Expressed only in presence of glucose'
    ],
    correctIndex: 1,
    explanation:
      'lacOᶜ is cis-dominant! Because lacOᶜ is on the same DNA molecule as the functional lacZ⁺ gene, the trans-acting LacI⁺ repressor cannot bind lacOᶜ, causing constitutive lacZ⁺ expression.'
  },
  {
    id: 12,
    exam: 'GATE-BT',
    topic: 'rDNA Technology',
    question:
      'Before ligating a foreign DNA insert into a single-enzyme-digested plasmid vector, treating the linearized vector with Calf Intestinal Alkaline Phosphatase (CIP) prevents:',
    options: [
      'Restriction star activity',
      'Self-ligation (re-circularization) of the vector',
      'Degradation of the insert by exonucleases',
      'Transformation into competent E. coli'
    ],
    correctIndex: 1,
    explanation:
      'CIP removes the 5′-phosphate groups from the linearized vector ends. Without 5′-phosphates, DNA ligase cannot circularize the empty vector, drastically reducing background colonies.'
  },
  {
    id: 13,
    exam: 'JAM-BT',
    topic: 'Microbiology',
    question:
      'Which component is uniquely found in the outer membrane of Gram-negative bacteria and acts as an endotoxin?',
    options: [
      'Teichoic acid',
      'Peptidoglycan',
      'Lipopolysaccharide (LPS)',
      'Mycolic acid'
    ],
    correctIndex: 2,
    explanation:
      'Lipopolysaccharide (LPS), specifically its Lipid A moiety, is unique to the outer membrane of Gram-negative bacteria and triggers strong innate immune responses (endotoxin).'
  },
  {
    id: 14,
    exam: 'GATE-BT',
    topic: 'Immunology',
    question:
      'Digestion of an IgG antibody molecule with the protease Pepsin yields:',
    options: [
      'Two separate Fab fragments and one intact Fc fragment',
      'One divalent F(ab′)₂ fragment and degraded Fc peptides',
      'Two heavy chains and two light chains',
      'One monovalent Fab fragment and one Fc fragment'
    ],
    correctIndex: 1,
    explanation:
      'Pepsin cleaves IgG below the inter-heavy-chain disulfide bonds in the hinge region, yielding one bivalent F(ab′)₂ fragment and small degraded Fc fragments. Papain cleaves above the hinge.'
  },
  {
    id: 15,
    exam: 'CSIR-NET',
    topic: 'Molecular Biology',
    question:
      'In the E. coli trp operon, under conditions of LOW intracellular tryptophan, what happens during transcription of the trpL leader region?',
    options: [
      'The ribosome stalls at the tandem Trp codons, allowing formation of the 2–3 anti-terminator hairpin',
      'The ribosome translates rapidly, forming the 3–4 rho-independent terminator hairpin',
      'TrpR repressor binds tightly to the operator',
      'RNA polymerase dissociates before reaching trpE'
    ],
    correctIndex: 0,
    explanation:
      'When Trp is scarce, charged tRNA-Trp is low, stalling the ribosome at the two tandem Trp codons in region 1. This allows region 2 to pair with region 3 (anti-terminator), letting transcription continue.'
  }
];

// ============================================================================
// DATA: ROADMAP MODULES (COMING IN NEXT PHASES)
// ============================================================================
const ROADMAP_MODULES = [
  {
    phase: 'Phase 2',
    title: 'Lab Equipment & AI Troubleshooter',
    icon: Microscope,
    desc: 'Interactive SOPs for autoclave, centrifuge, micropipette & PCR machine, plus AI-powered troubleshooting ("My PCR has no band — why?").',
    tags: ['Protocols', 'Gemini AI']
  },
  {
    phase: 'Phase 2',
    title: 'Bioinformatics Sandbox',
    icon: Compass,
    desc: 'Guided hands-on workflows for NCBI BLAST, multiple sequence alignment (MSA), and RNA-seq basics with step-by-step AI explanations.',
    tags: ['BLAST', 'RNA-seq']
  },
  {
    phase: 'Phase 3',
    title: 'Literature & Thesis Library',
    icon: FileText,
    desc: 'Unified search across PubMed, Europe PMC, OpenAlex & Shodhganga. AI summaries, "Explain this method simply", personal shelf & citation export.',
    tags: ['PubMed', 'Shodhganga']
  },
  {
    phase: 'Phase 3',
    title: 'Indian Biotech Opportunities Board',
    icon: Briefcase,
    desc: 'Curated workshops, summer internships (IASc, IISc, IITs, CSIR labs), fellowships & PhD openings with city/field filters and deadline alerts.',
    tags: ['Internships', 'PhD']
  },
  {
    phase: 'Phase 4',
    title: 'Career Skill Tracker & Badges',
    icon: TrendingUp,
    desc: 'Track wet-lab and dry-lab competencies, earn verified skill badges, and run AI skill-gap analysis for R&D and industry roles.',
    tags: ['Skill Gap', 'Badges']
  },
  {
    phase: 'Phase 4',
    title: 'Unified BioPath AI Assistant',
    icon: Bot,
    desc: 'One persistent AI mentor that remembers your exam progress, weak topics, and lab protocols to recommend your next step.',
    tags: ['Memory', 'Personalized']
  }
];

// ============================================================================
// REAGENT & BUFFER PRESETS FOR CALCULATORS
// ============================================================================
const REAGENT_PRESETS = [
  { name: 'NaCl', mw: 58.44 },
  { name: 'Tris Base', mw: 121.14 },
  { name: 'EDTA', mw: 292.24 },
  { name: 'Glucose', mw: 180.16 },
  { name: 'IPTG', mw: 238.30 },
  { name: 'SDS', mw: 288.38 },
  { name: 'Ampicillin', mw: 349.41 }
];

const DILUTION_PRESETS = [
  { label: '10X TAE → 1X (500 mL)', c1: '10', c1Unit: 'X', c2: '1', c2Unit: 'X', v2: '500', v2Unit: 'mL' },
  { label: '50X TAE → 1X (1 L)', c1: '50', c1Unit: 'X', c2: '1', c2Unit: 'X', v2: '1', v2Unit: 'L' },
  { label: '1000X Ampicillin → 1X (50 mL)', c1: '1000', c1Unit: 'X', c2: '1', c2Unit: 'X', v2: '50', v2Unit: 'mL' }
];

// ============================================================================
// PHASE 2 DATA: 10 LAB EQUIPMENT ITEMS
// ============================================================================
const EQUIPMENT_CATEGORIES = [
  'All',
  'Sterilisation',
  'Measurement',
  'Molecular biology',
  'Culture',
  'Liquid handling'
];

const EQUIPMENT_DATA = [
  {
    id: 'autoclave',
    name: 'Autoclave',
    category: 'Sterilisation',
    categories: ['Sterilisation'],
    summary: 'Moist-heat steam steriliser operating at 121 °C and ~15 psi for 15–20 min to destroy microbes and endospores.',
    whatItDoes:
      'Uses pressurized saturated steam (121 °C at ~15 psi / 103 kPa for 15–20 minutes for standard liquid media and glassware) to denature microbial proteins and eliminate heat-resistant bacterial endospores.',
    steps: [
      'Check distilled water level in the chamber so the heating element is fully submerged.',
      'Load media bottles and glassware loosely; keep screw caps slightly loosened (never sealed tight) and fill flasks to ≤ 60–70% capacity.',
      'Close and lock the lid securely, then set the cycle to 121 °C at ~15 psi for 15–20 minutes (longer for large volumes >1 L).',
      'Wait until the cycle finishes and the chamber pressure gauge drops completely to 0 psi before cracking the lid open slowly.',
      'Wear heat-resistant autoclave gloves to remove hot glassware and allow liquids to cool before tightening caps.'
    ],
    mistakes: [
      'Tightly sealing screw-cap bottles, which causes dangerous pressure buildup and glass explosion.',
      'Overfilling flasks or packing bags too tightly so steam cannot penetrate the center of the load.',
      'Opening the lid before pressure reaches 0 psi or before superheated liquids settle, causing boil-over.'
    ],
    safetyNote:
      'Always wear heat-resistant gloves, lab coat, and eye protection. Stand back when cracking the door open to avoid steam burns, and never autoclave bleach, volatile solvents, or sealed containers.'
  },
  {
    id: 'laminar-flow',
    name: 'Laminar Flow Cabinet',
    category: 'Sterilisation',
    categories: ['Sterilisation', 'Culture'],
    summary: 'HEPA-filtered sterile air clean bench that protects the SAMPLE from contamination — NOT the user.',
    whatItDoes:
      'Passes room air through a HEPA filter in a smooth, unidirectional (laminar) stream across the work surface to keep non-hazardous cultures, agar plates, and sterile media free from airborne contaminants. Importantly, it protects only the sample, NOT the operator.',
    steps: [
      'Turn on the UV lamp for 15–20 minutes before work (with sash closed and no one in front) to surface-sterilise the bench, then switch UV OFF.',
      'Turn on the blower and fluorescent light, and let airflow stabilize for 5 minutes.',
      'Wipe the interior work surface and all items entering the hood thoroughly with 70% ethanol.',
      'Arrange materials cleanly without blocking the HEPA filter grille, and perform aseptic work near the center of the bench.',
      'After finishing, clear all items, wipe the deck with 70% ethanol, and close the sash.'
    ],
    mistakes: [
      'Using a laminar flow clean bench for pathogens, human samples, or toxic chemicals (it blows air directly toward the user).',
      'Working with the UV lamp switched on, causing severe eye and skin burns.',
      'Cluttering the workspace or blocking the HEPA filter, which disrupts laminar airflow and introduces contamination.'
    ],
    safetyNote:
      'A laminar flow clean bench protects ONLY the sample, NOT the user. Never use it for infectious agents, clinical specimens, or hazardous chemicals—use a certified Biosafety Cabinet (BSC) instead.'
  },
  {
    id: 'centrifuge',
    name: 'Centrifuge',
    category: 'Molecular biology',
    categories: ['Molecular biology'],
    summary: 'Separates cells, organelles, and nucleic acids by density using high-speed centrifugal force (RCF / ×g).',
    whatItDoes:
      'Spins sample tubes at controlled speeds to generate relative centrifugal force (RCF, measured in ×g), pelleting denser particles like bacterial cells, precipitated DNA, or cellular debris at the bottom of the tube.',
    steps: [
      'Verify that the rotor is clean, dry, and properly seated, and check whether your protocol specifies RCF (×g) or RPM.',
      'Balance tubes strictly by equal weight/volume in directly opposite positions across the rotor (use a water balance tube if needed).',
      'Secure the inner rotor lid tightly and close the main centrifuge lid until it latches.',
      'Set the required speed (×g or RPM), time, and temperature (e.g., 4 °C for refrigerated runs), then press Start.',
      'Wait until the rotor comes to a complete stop (0 RPM) before opening the lid and gently removing tubes.'
    ],
    mistakes: [
      'Running an unbalanced rotor, which causes violent vibration, rotor damage, or tube breakage.',
      'Confusing RPM with RCF (×g)—the same RPM produces different ×g on rotors with different radii.',
      'Forgetting to fasten the inner rotor lid, creating loud noise and aerosol hazards.'
    ],
    safetyNote:
      'Never attempt to open the lid or slow the rotor by hand while spinning. If you hear unusual banging or excessive vibration, press Stop immediately and step back.'
  },
  {
    id: 'micropipette',
    name: 'Micropipette',
    category: 'Liquid handling',
    categories: ['Liquid handling'],
    summary: 'Precision air-displacement instrument for accurately transferring microlitre (µL) volumes using first and second stops.',
    whatItDoes:
      'Measures and transfers small liquid volumes (typically 0.2 µL to 1000 µL across P2, P10, P20, P200, and P1000 models) with high accuracy and reproducibility for PCR, cloning, and enzymatic assays.',
    steps: [
      'Select the micropipette whose calibrated range covers your target volume, dial the volume, and attach a matching sterile tip firmly.',
      'Press the plunger down to the FIRST STOP before immersing the tip just 2–3 mm below the liquid surface.',
      'Hold the pipette vertically and release the plunger slowly and smoothly to aspirate the liquid (pre-wet the tip once for viscous/volatile liquids).',
      'Place the tip against the inner wall of the receiving tube and press smoothly to the FIRST STOP, then push through to the SECOND STOP (blow-out) to expel all liquid.',
      'Withdraw the tip while keeping the plunger depressed, then eject the used tip into a biohazard/tip waste container.'
    ],
    mistakes: [
      'Pressing to the second stop during aspiration, which draws up significantly more volume than set.',
      'Dialing the volume above or below the pipette’s rated range, which damages the internal calibration piston.',
      'Laying the pipette flat or tilting it upside down with liquid in the tip, allowing liquid to enter and corrode the barrel.'
    ],
    safetyNote:
      'Always use filtered (barrier) tips when handling PCR reagents, RNA, or biohazardous samples to prevent aerosol cross-contamination and protect the pipette shaft.'
  },
  {
    id: 'spectrophotometer',
    name: 'Spectrophotometer',
    category: 'Measurement',
    categories: ['Measurement'],
    summary: 'Measures light absorbance (e.g., OD600 for bacterial growth or A260/A280 for nucleic acids) via Beer-Lambert law.',
    whatItDoes:
      'Passes a specific wavelength of light through a sample cuvette to measure absorbance. Commonly used to monitor bacterial culture density at OD600 and quantify DNA/RNA/protein concentrations.',
    steps: [
      'Switch on the instrument, allow the lamp to warm up, and select the target wavelength (e.g., 600 nm for bacterial OD600).',
      'Fill a clean cuvette with the exact matching blank (e.g., sterile uninoculated LB broth or elution buffer), holding only the frosted/ribbed sides.',
      'Insert the blank cuvette with the clear optical window aligned to the light path and press "Blank" / "Zero".',
      'Replace with your well-mixed sample cuvette and read the absorbance. For OD600, keep readings between 0.1 and 1.0 (dilute the sample if >1.0 and multiply by the dilution factor).',
      'Dispose of sample properly, rinse reusable cuvettes thoroughly with distilled water, and turn off when finished.'
    ],
    mistakes: [
      'Trusting OD600 readings above 1.0 without diluting—the Beer-Lambert linear relationship breaks down above ~1.0.',
      'Blanking with distilled water instead of the actual growth medium or buffer used for the sample.',
      'Touching the clear optical faces of the cuvette with bare fingers or leaving air bubbles in the light path.'
    ],
    safetyNote:
      'Never pour liquids over the instrument. Wipe any spills in the cuvette holder immediately, and use quartz cuvettes (not standard plastic) for UV wavelengths like 260/280 nm.'
  },
  {
    id: 'thermocycler',
    name: 'Thermocycler (PCR Machine)',
    category: 'Molecular biology',
    categories: ['Molecular biology'],
    summary: 'Automated thermal block with heated lid (~105 °C) that cycles DNA through denaturation, annealing, and extension.',
    whatItDoes:
      'Rapidly heats and cools PCR tubes or 96-well plates through programmed temperature cycles to amplify specific DNA sequences exponentially using thermostable DNA polymerase.',
    steps: [
      'Briefly spin down your sealed PCR tubes/strips so all liquid collects at the bottom with no air bubbles.',
      'Load tubes evenly across the thermal block (balanced symmetrically) so the heated lid applies uniform pressure.',
      'Close and latch the heated lid (typically set to 105 °C to prevent sample evaporation and condensation on tube caps).',
      'Select or program the thermal profile: Initial denaturation (95 °C), 25–35 cycles of Denaturation / Annealing / Extension, Final extension (72 °C), and a 4 °C or 10 °C hold.',
      'Start the run, verify the lid reaches temperature, and retrieve samples promptly once the hold step begins.'
    ],
    mistakes: [
      'Forgetting to spin down tubes before loading, leaving droplets of enzyme or template stuck on the tube walls.',
      'Placing a single tube in one corner without dummy balance tubes, causing uneven lid pressure and sample evaporation.',
      'Setting the annealing temperature without checking primer Tm values, resulting in no bands or non-specific smears.'
    ],
    safetyNote:
      'The heated lid and metal block reach 95–105 °C during operation—never touch the block immediately after a run, and keep the lid closed when idle to prevent dust accumulation.'
  },
  {
    id: 'gel-tank',
    name: 'Gel Tank & Gel Documentation',
    category: 'Molecular biology',
    categories: ['Molecular biology'],
    summary: 'Horizontal electrophoresis chamber and UV/blue-light imager used to separate and visualize DNA fragments by size.',
    whatItDoes:
      'Applies an electric field across an agarose gel submerged in conductive buffer (TAE/TBE). Negatively charged DNA migrates from the cathode (black, −) toward the anode (red, +), separating fragments by length for imaging on a gel doc.',
    steps: [
      'Place the solidified agarose gel into the electrophoresis tank with the wells positioned at the CATHODE (black / negative electrode) end.',
      'Pour matching 1× running buffer (TAE or TBE) until the gel is submerged by 2–3 mm.',
      'Carefully load DNA ladder and samples mixed with loading dye into the wells without piercing the bottom of the gel.',
      'Close the safety lid, connect leads correctly (black-to-black, red-to-red), and run at 80–100 V until the tracking dye migrates ~70–80% of the gel length.',
      'Turn off the power supply, transfer the gel carefully to the gel documentation system, and capture the image under UV or blue light.'
    ],
    mistakes: [
      'Connecting the electrodes backwards (running DNA toward the top of the gel and out into the buffer).',
      'Using water instead of 1× TAE/TBE buffer to cast or run the gel, causing melting or smeared bands.',
      'Running at excessively high voltage, which overheats the gel and causes smiling/distorted DNA bands.'
    ],
    safetyNote:
      'High-voltage shock hazard: never touch the buffer or remove the lid while power is ON. Wear nitrile gloves when handling stained gels and use UV-blocking face shields or closed gel-doc doors to protect eyes and skin.'
  },
  {
    id: 'incubator-shaker',
    name: 'Incubator Shaker',
    category: 'Culture',
    categories: ['Culture'],
    summary: 'Temperature-controlled orbital shaker that provides uniform aeration and mixing for liquid microbial cultures.',
    whatItDoes:
      'Maintains a constant incubation temperature (e.g., 37 °C for E. coli) while shaking flasks orbitally (e.g., 180–220 rpm) to keep cells suspended and maximize oxygen transfer.',
    steps: [
      'Inspect the shaking platform to ensure it is clean and free of broken glass or spilled broth.',
      'Verify that liquid culture volume does not exceed 20–25% of the Erlenmeyer flask’s total capacity to ensure proper aeration.',
      'Seat each flask firmly inside a properly sized spring clamp (or sticky pad) and distribute weight evenly across the platform.',
      'Close the door securely, set the target temperature and shaking speed (RPM), and start the shaker.',
      'Pause shaking completely before opening the door to sample or remove flasks.'
    ],
    mistakes: [
      'Overfilling flasks (>25% volume), which severely limits oxygen transfer and slows bacterial growth.',
      'Placing loose flasks or mismatched clamp sizes on the platform, leading to shattered glass at high RPM.',
      'Leaving spilled broth uncleaned, which promotes fungal contamination inside the warm chamber.'
    ],
    safetyNote:
      'Always stop the shaker before reaching inside. If a culture flask breaks inside, turn off the unit, wear gloves, and disinfect the chamber thoroughly with 70% ethanol or appropriate disinfectant.'
  },
  {
    id: 'ph-meter',
    name: 'pH Meter',
    category: 'Measurement',
    categories: ['Measurement'],
    summary: 'Potentiometric instrument for precise solution pH measurement; requires 2–3 point buffer calibration.',
    whatItDoes:
      'Measures the hydrogen ion activity (pH) of buffers and media using a sensitive glass electrode. Accurate readings depend on regular calibration with standard buffers bracketing the target pH.',
    steps: [
      'Remove the electrode from its storage solution, rinse gently with distilled water, and blot (do not wipe) dry with a lint-free tissue.',
      'Calibrate using 2–3 fresh standard buffers (typically pH 4.0, 7.0, and 10.0) that bracket your expected sample pH, rinsing between each buffer.',
      'Immerse the electrode bulb and reference junction fully into your stirred sample solution (keep clear of the magnetic stir bar).',
      'Wait for the reading to stabilize, adjust pH dropwise with dilute HCl or NaOH if needed, and record the final value.',
      'Rinse the electrode with distilled water, blot gently, and return it immediately to proper electrode storage solution (e.g., 3 M KCl).'
    ],
    mistakes: [
      'Skipping calibration or doing only a 1-point calibration before preparing critical biological buffers.',
      'Storing the glass electrode in distilled water or letting it dry out, which permanently ruins the junction.',
      'Wiping the glass bulb vigorously with tissue (creates static charge) or letting the spinning stir bar strike and shatter the bulb.'
    ],
    safetyNote:
      'Handle concentrated acids (HCl) and bases (NaOH) used for pH adjustment with gloves and eye protection. Always add acid to water, never water to acid.'
  },
  {
    id: 'analytical-balance',
    name: 'Analytical Balance',
    category: 'Measurement',
    categories: ['Measurement'],
    summary: 'High-precision balance (0.1 mg readability) enclosed in a draft shield for weighing small reagent masses.',
    whatItDoes:
      'Measures small masses of chemical reagents (down to 0.0001 g / 0.1 mg) with high accuracy, essential for preparing exact molarity buffers, antibiotics, and standards.',
    steps: [
      'Check that the balance is clean and the leveling bubble is centered inside the target ring.',
      'Place a clean weigh boat or weighing paper on the pan, close the glass draft shield doors, and press "Tare" (Zero).',
      'Open a side door and carefully transfer reagent onto the weigh boat using a clean spatula (never return excess reagent to the stock bottle).',
      'Close all draft shield doors and wait for the stability indicator before recording the final mass.',
      'Remove the weigh boat, gently brush off any spilled powder from the pan and chamber, and close the doors.'
    ],
    mistakes: [
      'Reading the weight while the draft shield doors are open—air currents cause fluctuating readings.',
      'Weighing hot or cold flasks/objects directly, which creates convection currents and inaccurate readings.',
      'Leaving corrosive salts (like NaCl or NaOH) spilled on the pan, which damages the sensitive load cell.'
    ],
    safetyNote:
      'Wear gloves and a mask when weighing toxic, irritating, or fine-powder reagents (e.g., SDS, acrylamide, antibiotics). Clean up any spills immediately with a soft brush and damp tissue.'
  }
];

// ============================================================================
// PHASE 2 DATA: 5 WET-LAB PROTOCOLS
// ============================================================================
const PROTOCOLS_DATA = [
  {
    id: 'lb-medium',
    title: 'LB Medium and Agar Plates (1 L)',
    category: 'Culture & Media',
    duration: '~45 min (incl. autoclave)',
    materials: [
      'Tryptone — 10 g',
      'Yeast extract — 5 g',
      'Sodium chloride (NaCl) — 10 g',
      'Agar (for solid plates only) — 15 g',
      'Distilled / deionized water — up to 1 L',
      '1 M NaOH (for pH adjustment to ~7.0)',
      'Antibiotic stock (optional, e.g., Ampicillin 100 mg/mL)',
      '1 L or 2 L autoclavable flask & sterile Petri dishes'
    ],
    steps: [
      'Add 10 g Tryptone, 5 g Yeast extract, and 10 g NaCl to ~800 mL of distilled water in a 2 L flask and stir until completely dissolved.',
      'Check the pH and adjust to ~7.0 using 1 M NaOH, then make up the final volume to 1 L with distilled water.',
      'For LB agar plates, add 15 g of bacteriological agar (it will not dissolve until autoclaved).',
      'Loosely cap or foil-cover the flask and autoclave at 121 °C at ~15 psi for 15–20 minutes.',
      'For agar plates, cool the autoclaved medium in a water bath to ~50–55 °C (comfortable to hold briefly) before adding heat-sensitive antibiotics.',
      'Swirl gently to mix without creating bubbles, and pour ~20–25 mL per sterile Petri dish inside a laminar flow hood. Allow plates to solidify, then store inverted at 4 °C.'
    ],
    tip: 'Never add antibiotics like Ampicillin or Kanamycin when the agar is hotter than 55 °C—heat degrades the antibiotic and leads to satellite/background colonies.'
  },
  {
    id: 'gram-staining',
    title: 'Gram Staining',
    category: 'Microbiology',
    duration: '~10 min',
    materials: [
      'Clean glass microscope slide & inoculating loop',
      'Fresh bacterial culture (18–24 hours old)',
      'Crystal violet (primary stain)',
      'Gram’s iodine (mordant)',
      '95% Ethanol or Acetone-Alcohol (decolorizer)',
      'Safranin (counterstain)',
      'Wash bottle with distilled water, bibulous paper & immersion oil'
    ],
    steps: [
      'Prepare a thin bacterial smear on a clean glass slide, air-dry completely, and heat-fix by passing briefly through a flame 2–3 times.',
      'Flood the smear with Crystal violet for 1 minute, then rinse gently with a slow stream of distilled water.',
      'Flood with Gram’s iodine for 1 minute to form the crystal violet–iodine (CV-I) complex, then rinse gently with water.',
      'Tilt the slide and apply 95% ethanol/acetone decolorizer dropwise for 5–15 seconds until the runoff just turns clear, then IMMEDIATELY rinse with water.',
      'Counterstain with Safranin for 45–60 seconds, rinse gently with water, and blot dry carefully with bibulous paper.',
      'Examine under a light microscope starting at low power and finishing at 100× oil immersion: Gram-positive cells appear purple/violet; Gram-negative cells appear pink/red.'
    ],
    tip: 'Decolorization is the most critical step—even 10 seconds too long can strip stain from Gram-positive bacteria and make them appear falsely Gram-negative. Always use fresh (<24 h) cultures.'
  },
  {
    id: 'plasmid-miniprep',
    title: 'Plasmid Miniprep (Alkaline Lysis)',
    category: 'Molecular Biology',
    duration: '~30 min',
    materials: [
      'Overnight E. coli culture (1.5–5 mL) grown with appropriate antibiotic',
      'Buffer P1 (Resuspension buffer: Tris, EDTA, RNase A — stored at 4 °C)',
      'Buffer P2 (Lysis buffer: NaOH + SDS)',
      'Buffer P3 / N3 (Neutralization buffer: Potassium acetate, acidic)',
      'Silica spin columns, wash buffer (with ethanol added), and elution buffer (EB/TE/water)',
      'Microcentrifuge & 1.5 mL microcentrifuge tubes'
    ],
    steps: [
      'Pellet 1.5–5 mL of overnight bacterial culture by centrifuging at ~10,000 ×g for 1–2 minutes and discard the supernatant completely.',
      'Resuspend the cell pellet thoroughly in 250 µL of Buffer P1 (containing RNase A) by pipetting or vortexing until no cell clumps remain.',
      'Add 250 µL of Buffer P2 (SDS/NaOH) and mix GENTLY by inverting 4–6 times (DO NOT vortex). Incubate for no longer than 5 minutes until the lysate clears.',
      'Add 350 µL of Buffer P3/N3 and invert gently 4–6 times immediately to neutralize; a cloudy white precipitate (genomic DNA + proteins) will form.',
      'Centrifuge at maximum speed (~13,000–16,000 ×g) for 10 minutes to pellet debris, then transfer the clear supernatant to a silica spin column.',
      'Centrifuge 1 min to bind DNA, wash with ethanol-containing wash buffer, perform an extra 1 min dry spin to remove residual ethanol, and elute plasmid DNA in 30–50 µL of EB or nuclease-free water.'
    ],
    tip: 'Never vortex after adding Buffer P2! Vigorous mixing shears bacterial genomic DNA into small fragments that co-purify with your plasmid.'
  },
  {
    id: 'pcr-setup',
    title: 'PCR Setup (25 µL Reaction)',
    category: 'Molecular Biology',
    duration: '~20 min setup + ~1.5 h run',
    materials: [
      'Nuclease-free water (to 25 µL final volume)',
      '10× Taq Buffer (2.5 µL) OR 2× Master Mix (12.5 µL)',
      'dNTP mix (10 mM each) — 0.5 µL (final 200 µM)',
      'Forward primer (10 µM) — 1.0 µL (final 0.4 µM)',
      'Reverse primer (10 µM) — 1.0 µL (final 0.4 µM)',
      'Template DNA (e.g., 10–50 ng plasmid or 50–100 ng genomic DNA)',
      'Taq or high-fidelity DNA polymerase (added LAST, kept on ice)',
      '0.2 mL PCR tubes, ice bucket & micropipettes with barrier tips'
    ],
    steps: [
      'Thaw all PCR reagents on ice (keep DNA polymerase in a cold block or −20 °C freezer until the very last step), mix gently, and spin down briefly.',
      'Calculate a Master Mix for (N + 1) reactions—always include a Positive Control and a No-Template Control (NTC, water instead of DNA).',
      'Combine nuclease-free water, buffer, dNTPs, forward primer, and reverse primer in a chilled 1.5 mL tube, then add DNA polymerase last.',
      'Mix gently by pipetting (avoid foaming) and aliquot the master mix into labelled 0.2 mL PCR tubes on ice.',
      'Add template DNA to each sample tube (and water to the NTC tube), cap tightly, and spin down briefly.',
      'Place in the thermocycler and run: 95 °C for 3 min; 30 cycles of [95 °C 30 s, Annealing Ta 30 s, 72 °C 1 min/kb]; Final extension 72 °C for 5 min; Hold at 4 °C.'
    ],
    tip: 'Always include a No-Template Control (NTC). If a band appears in the NTC lane on your gel, your reagents or pipettes are contaminated with DNA.'
  },
  {
    id: 'agarose-gel',
    title: 'Agarose Gel Electrophoresis',
    category: 'Molecular Biology',
    duration: '~45–60 min',
    materials: [
      'Molecular biology-grade agarose (0.8%–1.5% w/v)',
      '1× TAE or 1× TBE running buffer',
      'Safe nucleic acid stain (e.g., SYBR Safe / GelRed) or EtBr (with proper PPE)',
      '6× DNA loading dye & DNA molecular weight ladder',
      'Casting tray, comb, gel tank, power supply & gel doc system'
    ],
    steps: [
      'Weigh agarose for your target percentage (e.g., 0.5 g in 50 mL of 1× TAE for a 1.0% gel) in a microwave-safe flask.',
      'Heat in a microwave in short 20–30 second bursts, swirling gently between bursts, until the solution is completely clear with no undissolved specks.',
      'Cool the molten agarose to ~55–60 °C, add nucleic acid stain at the recommended dilution, and swirl gently without bubbles.',
      'Pour into a sealed casting tray with the comb inserted and let solidify for 20–30 minutes at room temperature.',
      'Remove the comb gently, place the gel in the tank with wells at the cathode (black, −), and submerge with matching 1× running buffer.',
      'Mix DNA samples with 6× loading dye (to 1× final), load the DNA ladder and samples, run at 80–100 V until dye travels ~75% of the gel, and image on the gel doc.'
    ],
    tip: 'Use 0.8% agarose for large fragments (>3 kb), 1.0% for standard 0.5–3 kb PCR products, and 1.5–2.0% for small fragments (100–500 bp).'
  }
];

// ============================================================================
// PHASE 2 DATA: LAB TROUBLESHOOTER EXPERIMENTS & RULE-BASED FALLBACKS
// ============================================================================
const TROUBLESHOOTER_EXPERIMENTS = [
  'PCR',
  'Agarose gel',
  'Transformation and cloning',
  'Plasmid miniprep',
  'Gram stain'
];

const TROUBLESHOOTER_EXAMPLES = {
  PCR: 'No band in my PCR, positive control worked.',
  'Agarose gel': 'My DNA ladder looks sharp, but my PCR sample lane is completely blank.',
  'Transformation and cloning': 'No colonies on my ligation plate, but uncut plasmid control has many colonies.',
  'Plasmid miniprep': 'Very low DNA yield and A260/A230 ratio is below 1.5.',
  'Gram stain': 'Known Gram-positive Bacillus culture is appearing pink instead of purple.'
};

const TROUBLESHOOTER_FALLBACKS = {
  PCR: [
    {
      cause: 'Template problem (degraded, too little, too much, or contains PCR inhibitors)',
      fix: 'Check template integrity on a gel, dilute template 1:10 to dilute inhibitors, or use freshly purified DNA.',
      control: 'Run a reaction with a known working template or spike your template into the positive control to test for inhibitors.'
    },
    {
      cause: 'Annealing temperature too high (primers cannot bind efficiently)',
      fix: 'Lower the annealing temperature by 2–5 °C or run a gradient PCR spanning the calculated primer Tm range.',
      control: 'Run a gradient PCR across several annealing temperatures with the same master mix.'
    },
    {
      cause: 'Primer problem (wrong sequence, degraded stock, dimer formation, or mismatched Tm)',
      fix: 'Verify primer orientation (reverse primer must be reverse-complement), check stock concentration, and re-dilute fresh working aliquots.',
      control: 'Test the primer pair on a known positive plasmid or genomic template containing the target sequence.'
    },
    {
      cause: 'Missing component (e.g., polymerase, Mg2+, dNTPs, or one primer accidentally omitted)',
      fix: 'Prepare a fresh master mix on ice using a checklist and add DNA polymerase last.',
      control: 'Include a positive control reaction prepared from the exact same master mix.'
    },
    {
      cause: 'Too few cycles or insufficient extension time for amplicon length',
      fix: 'Increase cycle count (e.g., from 25 to 30–35 cycles) and allow ~1 minute per kb of product for Taq polymerase.',
      control: 'Compare 25 vs. 35 cycles on the same sample to see if a faint band becomes visible.'
    }
  ],
  'Agarose gel': [
    {
      cause: 'Wrong buffer, degraded buffer, or voltage/electrode wiring issue',
      fix: 'Prepare fresh 1× TAE or TBE (do not use water) and verify black-to-black (cathode) and red-to-red (anode) connections.',
      control: 'Check that bubbles rise from both electrodes and the tracking dye migrates toward the red (anode) end.'
    },
    {
      cause: 'DNA stain omitted, degraded, or migrated off the gel',
      fix: 'Add fresh nucleic acid stain to the cooled gel or post-stain the gel in buffer for 15–30 minutes.',
      control: 'Verify whether the DNA ladder lane is clearly visible under the gel doc.'
    },
    {
      cause: 'Sample floated out of the well (missing loading dye or residual ethanol)',
      fix: 'Ensure samples are mixed with 6× loading dye (glycerol/Ficoll) to 1× final concentration and ethanol is fully evaporated.',
      control: 'Load a known DNA ladder with dye alongside your sample to confirm proper well sinking.'
    },
    {
      cause: 'Wrong agarose percentage for the expected DNA fragment size',
      fix: 'Use 0.8% for large fragments (>3 kb), 1.0% for 0.5–3 kb, and 1.5–2.0% for small fragments (<500 bp).',
      control: 'Run a broad-range DNA ladder to confirm resolution in your expected size range.'
    },
    {
      cause: 'Degraded DNA or nuclease contamination in sample/buffer',
      fix: 'Use nuclease-free water, wear gloves, and store DNA at −20 °C (avoid repeated freeze-thaw cycles).',
      control: 'Run an aliquot of intact uncut control plasmid next to your sample.'
    }
  ],
  'Transformation and cloning': [
    {
      cause: 'Low competent cell efficiency (thawed improperly or stored too long)',
      fix: 'Thaw competent cells strictly on ice, handle gently without vortexing, and use a fresh batch of competent cells.',
      control: 'Transform 1 ng of intact uncut plasmid (e.g., pUC19) to verify transformation efficiency.'
    },
    {
      cause: 'Wrong antibiotic or expired/overheated agar plate',
      fix: 'Verify the plasmid resistance marker matches the plate antibiotic and use freshly poured plates.',
      control: 'Streak a known resistant strain and a sensitive strain on the same batch of plates.'
    },
    {
      cause: 'Ligation failure (poor insert:vector molar ratio, inactive ligase, or old ATP in buffer)',
      fix: 'Use a 3:1 insert-to-vector molar ratio, use fresh T4 ligase buffer (ATP degrades with freeze-thaw), and verify digestion on a gel.',
      control: 'Include a vector-only ligation control and an uncut vector control.'
    },
    {
      cause: 'Heat-shock timing or temperature error',
      fix: 'Verify the water bath is accurately set to 42 °C, heat-shock for the exact protocol time (typically 45 s), and return immediately to ice.',
      control: 'Run an uncut plasmid control through the exact same heat-shock step.'
    },
    {
      cause: 'Insufficient outgrowth/recovery time before plating (especially for Kanamycin/Chloramphenicol)',
      fix: 'Recover cells in SOC or LB broth without antibiotic at 37 °C with shaking for 45–60 minutes before plating.',
      control: 'Plate a small aliquot on antibiotic-free LB agar to confirm cells survived the heat shock.'
    }
  ],
  'Plasmid miniprep': [
    {
      cause: 'Incomplete lysis or over-lysis / vortexing during Buffer P2 step',
      fix: 'Resuspend pellet completely in P1 before adding P2, invert gently 4–6 times (never vortex), and neutralize within 5 minutes.',
      control: 'Run 5 µL of eluted plasmid on an agarose gel to check for clean supercoiled bands vs. high-MW genomic smear.'
    },
    {
      cause: 'Ethanol not added to wash buffer or residual ethanol carried into elution',
      fix: 'Confirm 96–100% ethanol was added to the wash buffer bottle, and perform an extra 1–2 min empty dry spin before elution.',
      control: 'Check Nanodrop A260/A230 ratio (low ratio indicates salt/ethanol carryover).'
    },
    {
      cause: 'Low-copy plasmid or overgrown/under-grown bacterial culture',
      fix: 'Grow culture for 12–16 hours (avoid >20 h stationary phase) and harvest a larger volume (4–5 mL) for low-copy plasmids.',
      control: 'Measure OD600 of the overnight culture before harvesting.'
    },
    {
      cause: 'Elution buffer pH or volume issue',
      fix: 'Elute in 30–50 µL of Buffer EB (pH 8.5) or warm nuclease-free water (~50 °C) and let sit on the membrane for 1–2 minutes before spinning.',
      control: 'Perform a second elution step into a new tube to check if DNA remained stuck on the silica column.'
    },
    {
      cause: 'Loss of plasmid due to missing or degraded antibiotic in starter culture',
      fix: 'Inoculate a fresh single colony into LB broth containing freshly thawed antibiotic.',
      control: 'Streak the culture on an antibiotic plate to confirm plasmid-bearing cells are present.'
    }
  ],
  'Gram stain': [
    {
      cause: 'Over-decolorization or under-decolorization with alcohol/acetone',
      fix: 'Apply decolorizer dropwise for only 5–15 seconds until runoff just clears, then rinse immediately with water.',
      control: 'Stain a known Gram-positive (e.g., Staphylococcus/Bacillus) and Gram-negative (e.g., E. coli) control side by side on the same slide.'
    },
    {
      cause: 'Old bacterial culture (>24 hours old)',
      fix: 'Subculture and perform Gram staining on a fresh 18–24 hour culture, as older Gram-positive cells lose cell wall integrity and stain pink.',
      control: 'Compare a fresh 18 h colony with the older culture.'
    },
    {
      cause: 'Smear too thick or over-heated during fixation',
      fix: 'Prepare a thin, barely turbid smear, air-dry completely, and pass gently through the flame 2–3 times (slide should feel warm, not hot).',
      control: 'Inspect the thinner outer edges of the smear under 100× oil immersion.'
    },
    {
      cause: 'Expired or precipitated Gram’s iodine or Crystal violet reagent',
      fix: 'Replace old iodine (should be dark amber, not pale yellow) and filter precipitated crystal violet.',
      control: 'Test the reagent set on a known Gram-positive reference strain.'
    },
    {
      cause: 'Excessive or forceful water rinsing washing cells off the slide',
      fix: 'Rinse gently by directing a slow water stream onto the frosted end of the tilted slide so water flows softly over the smear.',
      control: 'Check slide under low power (10×/40×) before adding immersion oil to verify cells remain attached.'
    }
  ]
};

const TROUBLESHOOTER_SYSTEM_INSTRUCTION =
  'You are a careful molecular biology lab mentor. Give the 3-5 most likely causes ranked from most to least likely, one specific fix for each, and one control experiment that would confirm it. Use simple English. Do not invent numbers. If the problem could involve a hazard, say to ask the supervisor.';

// ============================================================================
// PHASE 3 DATA & HELPERS: LIBRARY (JOURNALS, CITATIONS, OPENALEX ABSTRACT)
// ============================================================================
const PAPER_SEARCH_EXAMPLES = [
  'CRISPR rice',
  'biochar microbial consortium',
  'antimicrobial peptides',
  'phage therapy biofilm'
];

const JOURNALS_DATA = [
  {
    name: 'Nature Biotechnology',
    publisher: 'Nature Portfolio / Springer Nature',
    scope: 'High-impact research and reviews across genetic engineering, synthetic biology, computational biology, and biotech translation.',
    accessType: 'Hybrid',
    url: 'https://www.nature.com/nbt/'
  },
  {
    name: 'Biotechnology Advances',
    publisher: 'Elsevier',
    scope: 'Comprehensive, authoritative review articles covering industrial, medical, agricultural, and environmental biotechnology.',
    accessType: 'Hybrid',
    url: 'https://www.sciencedirect.com/journal/biotechnology-advances'
  },
  {
    name: 'Frontiers in Microbiology',
    publisher: 'Frontiers',
    scope: 'Open-access research across microbial physiology, antimicrobials, food microbiology, and microbial biotechnology.',
    accessType: 'Open Access',
    url: 'https://www.frontiersin.org/journals/microbiology'
  },
  {
    name: 'PLOS ONE',
    publisher: 'PLOS',
    scope: 'Multidisciplinary peer-reviewed open-access journal publishing rigorous primary research in life sciences and biotechnology.',
    accessType: 'Open Access',
    url: 'https://journals.plos.org/plosone/'
  },
  {
    name: 'Scientific Reports',
    publisher: 'Nature Portfolio / Springer Nature',
    scope: 'Broad-scope open-access primary research journal across natural, clinical, and biological sciences.',
    accessType: 'Open Access',
    url: 'https://www.nature.com/srep/'
  },
  {
    name: 'Applied Microbiology and Biotechnology',
    publisher: 'Springer',
    scope: 'Bioprocess engineering, fermentation, enzyme technology, metabolic engineering, and applied microbial genetics.',
    accessType: 'Hybrid',
    url: 'https://link.springer.com/journal/253'
  },
  {
    name: 'Journal of Biotechnology',
    publisher: 'Elsevier',
    scope: 'Molecular biology, bioprocessing, bioinformatics, and industrial applications of biological systems.',
    accessType: 'Hybrid',
    url: 'https://www.sciencedirect.com/journal/journal-of-biotechnology'
  },
  {
    name: 'Current Science',
    publisher: 'Current Science Association / Indian Academy of Sciences',
    scope: 'Leading Indian multidisciplinary science journal featuring research articles, reviews, and commentary across life sciences.',
    accessType: 'Open Access',
    url: 'https://www.currentscience.ac.in/'
  },
  {
    name: 'Journal of Genetics',
    publisher: 'Indian Academy of Sciences / Springer',
    scope: 'Classic genetics journal publishing studies in molecular genetics, genomics, evolutionary biology, and plant/microbial genetics.',
    accessType: 'Hybrid',
    url: 'https://www.ias.ac.in/Journals/Journal_of_Genetics/'
  },
  {
    name: 'Indian Journal of Biotechnology',
    publisher: 'CSIR-NIScPR',
    scope: 'Peer-reviewed Indian open-access journal covering agricultural, industrial, environmental, and medical biotechnology.',
    accessType: 'Open Access',
    url: 'https://or.niscpr.res.in/index.php/IJBT'
  }
];

const SUMMARISE_SYSTEM_INSTRUCTION =
  'Summarise this paper for a biotechnology student in simple English. Give: 1) the question, 2) the method in 2 sentences, 3) the main result, 4) one limitation. Use only the text given. If the abstract is missing, say you cannot summarise.';

const EXPLAIN_METHOD_SYSTEM_INSTRUCTION =
  'Explain the experimental or computational method described in this paper in simple English for a biotechnology student, using only the title and abstract provided. Break it into clear, easy-to-follow steps. If the abstract is missing or does not mention a method, say you cannot explain the method from the text given.';

function reconstructOpenAlexAbstract(invertedIndex) {
  if (!invertedIndex || typeof invertedIndex !== 'object') return '';
  const words = [];
  for (const [word, positions] of Object.entries(invertedIndex)) {
    if (Array.isArray(positions)) {
      for (const pos of positions) {
        words[pos] = word;
      }
    }
  }
  return words.filter(Boolean).join(' ').trim();
}

function stripHtmlTags(str) {
  if (!str) return '';
  return String(str).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function formatCitation(paper, style) {
  const authors = paper.authors || 'Unknown Author';
  const year = paper.year || 'n.d.';
  const title = (paper.title || 'Untitled').replace(/\.$/, '');
  const journal = paper.journal || 'Unknown Journal';
  const link = paper.doi ? `https://doi.org/${paper.doi}` : paper.url || '';

  if (style === 'vancouver') {
    return `${authors}. ${title}. ${journal}. ${year}.${link ? ` Available from: ${link}` : ''}`;
  }
  return `${authors} (${year}). ${title}. ${journal}.${link ? ` ${link}` : ''}`;
}

async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}

// ============================================================================
// COMPONENT: GOOGLE ICON (INLINE SVG)
// ============================================================================
function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.51 5.51 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.11A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.18 7.18 0 0 1 4.9 12c0-.79.14-1.56.38-2.29V6.6H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.4l3.99-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.6l3.99 3.11C6.23 6.86 8.88 4.75 12 4.75z"
      />
    </svg>
  );
}

// ============================================================================
// COMPONENT: MOLARITY CALCULATOR
// ============================================================================
function MolarityCalculator() {
  const [solveFor, setSolveFor] = useState('mass');
  const [mw, setMw] = useState('58.44');
  const [molarity, setMolarity] = useState('1');
  const [molarityUnit, setMolarityUnit] = useState('M');
  const [volume, setVolume] = useState('500');
  const [volumeUnit, setVolumeUnit] = useState('mL');
  const [mass, setMass] = useState('29.22');
  const [massUnit, setMassUnit] = useState('g');

  const molarityFactors = { M: 1, mM: 1e-3, 'µM': 1e-6 };
  const volumeFactors = { L: 1, mL: 1e-3, 'µL': 1e-6 };
  const massFactors = { g: 1, mg: 1e-3 };

  const result = useMemo(() => {
    const mwNum = parseFloat(mw);
    if (!mwNum || mwNum <= 0) return { error: 'Enter a valid Molecular Weight (> 0 g/mol).' };

    if (solveFor === 'mass') {
      const mVal = parseFloat(molarity) * molarityFactors[molarityUnit];
      const vVal = parseFloat(volume) * volumeFactors[volumeUnit];
      if (!mVal || mVal <= 0 || !vVal || vVal <= 0) {
        return { error: 'Enter positive values for Molarity and Volume.' };
      }
      const grams = mVal * vVal * mwNum;
      const displayVal = grams < 0.01 ? `${(grams * 1000).toFixed(3)} mg` : `${grams.toFixed(4)} g`;
      return {
        value: displayVal,
        secondary: grams < 0.01 ? `(${grams.toExponential(3)} g)` : `(${(grams * 1000).toFixed(2)} mg)`,
        formula: 'Mass (g) = Molarity (mol/L) × Volume (L) × MW (g/mol)',
        instruction: `Weigh ${displayVal} of reagent (MW ${mwNum} g/mol), dissolve in ~${(parseFloat(volume) * 0.8).toFixed(1)} ${volumeUnit} of distilled water, then make up the final volume to ${volume} ${volumeUnit}.`
      };
    }

    if (solveFor === 'molarity') {
      const massG = parseFloat(mass) * massFactors[massUnit];
      const vVal = parseFloat(volume) * volumeFactors[volumeUnit];
      if (!massG || massG <= 0 || !vVal || vVal <= 0) {
        return { error: 'Enter positive values for Mass and Volume.' };
      }
      const molPerL = massG / (mwNum * vVal);
      let displayVal = `${molPerL.toFixed(4)} M`;
      if (molPerL < 1e-3) displayVal = `${(molPerL * 1e6).toFixed(2)} µM`;
      else if (molPerL < 1) displayVal = `${(molPerL * 1e3).toFixed(3)} mM`;
      return {
        value: displayVal,
        secondary: `(${molPerL.toExponential(3)} mol/L)`,
        formula: 'Molarity (M) = Mass (g) / [MW (g/mol) × Volume (L)]',
        instruction: `Dissolving ${mass} ${massUnit} of reagent (MW ${mwNum} g/mol) in a final volume of ${volume} ${volumeUnit} yields a ${displayVal} solution.`
      };
    }

    if (solveFor === 'volume') {
      const massG = parseFloat(mass) * massFactors[massUnit];
      const mVal = parseFloat(molarity) * molarityFactors[molarityUnit];
      if (!massG || massG <= 0 || !mVal || mVal <= 0) {
        return { error: 'Enter positive values for Mass and Molarity.' };
      }
      const liters = massG / (mwNum * mVal);
      let displayVal = `${liters.toFixed(4)} L`;
      if (liters < 1e-3) displayVal = `${(liters * 1e6).toFixed(2)} µL`;
      else if (liters < 1) displayVal = `${(liters * 1e3).toFixed(2)} mL`;
      return {
        value: displayVal,
        secondary: `(${liters.toFixed(5)} L)`,
        formula: 'Volume (L) = Mass (g) / [MW (g/mol) × Molarity (M)]',
        instruction: `Dissolve ${mass} ${massUnit} of reagent in solvent and bring the final volume up to ${displayVal} to achieve ${molarity} ${molarityUnit}.`
      };
    }
    return null;
  }, [solveFor, mw, molarity, molarityUnit, volume, volumeUnit, mass, massUnit]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'mass', label: 'Solve for Mass (g/mg)' },
          { id: 'molarity', label: 'Solve for Molarity (M/mM)' },
          { id: 'volume', label: 'Solve for Volume (L/mL)' }
        ].map((mode) => (
          <button
            key={mode.id}
            onClick={() => setSolveFor(mode.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              solveFor === mode.id
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
          Quick Reagent Presets (MW in g/mol)
        </span>
        <div className="flex flex-wrap gap-2">
          {REAGENT_PRESETS.map((r) => (
            <button
              key={r.name}
              onClick={() => setMw(String(r.mw))}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                parseFloat(mw) === r.mw
                  ? 'bg-teal-50 border-teal-500 text-teal-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-teal-300 hover:text-teal-700'
              }`}
            >
              {r.name} <span className="text-slate-400">({r.mw})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Molecular Weight (MW)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              step="any"
              value={mw}
              onChange={(e) => setMw(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="e.g. 58.44"
            />
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">g/mol</span>
          </div>
        </div>

        {solveFor !== 'molarity' && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Target Molarity
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={molarity}
                onChange={(e) => setMolarity(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={molarityUnit}
                onChange={(e) => setMolarityUnit(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="M">M</option>
                <option value="mM">mM</option>
                <option value="µM">µM</option>
              </select>
            </div>
          </div>
        )}

        {solveFor !== 'mass' && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Reagent Mass
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={mass}
                onChange={(e) => setMass(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={massUnit}
                onChange={(e) => setMassUnit(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="g">g</option>
                <option value="mg">mg</option>
              </select>
            </div>
          </div>
        )}

        {solveFor !== 'volume' && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Final Volume
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={volumeUnit}
                onChange={(e) => setVolumeUnit(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="L">L</option>
                <option value="mL">mL</option>
                <option value="µL">µL</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {result?.error ? (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{result.error}</span>
        </div>
      ) : (
        <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-700 to-teal-900 text-white shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-teal-600/50">
            <div>
              <p className="text-xs uppercase tracking-wider text-teal-200 font-semibold">
                Calculated {solveFor === 'mass' ? 'Required Mass' : solveFor === 'molarity' ? 'Solution Molarity' : 'Final Volume'}
              </p>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl sm:text-4xl font-bold tracking-tight">{result.value}</span>
                <span className="text-sm text-teal-200">{result.secondary}</span>
              </div>
            </div>
            <div className="text-xs font-mono bg-teal-800/70 px-3 py-1.5 rounded-lg border border-teal-600/40 text-teal-100">
              {result.formula}
            </div>
          </div>
          <div className="mt-4 flex items-start gap-2.5 text-sm text-teal-50">
            <Beaker className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
            <p>
              <span className="font-semibold text-white">Benchtop Prep: </span>
              {result.instruction}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// COMPONENT: DILUTION CALCULATOR (C1V1 = C2V2)
// ============================================================================
function DilutionCalculator() {
  const [solveFor, setSolveFor] = useState('v1');
  const [c1, setC1] = useState('10');
  const [c1Unit, setC1Unit] = useState('X');
  const [v1, setV1] = useState('50');
  const [v1Unit, setV1Unit] = useState('mL');
  const [c2, setC2] = useState('1');
  const [c2Unit, setC2Unit] = useState('X');
  const [v2, setV2] = useState('500');
  const [v2Unit, setV2Unit] = useState('mL');

  const concUnits = [
    { u: 'M', group: 'molar', factor: 1 },
    { u: 'mM', group: 'molar', factor: 1e-3 },
    { u: 'µM', group: 'molar', factor: 1e-6 },
    { u: 'nM', group: 'molar', factor: 1e-9 },
    { u: 'mg/mL', group: 'massvol', factor: 1 },
    { u: 'µg/mL', group: 'massvol', factor: 1e-3 },
    { u: '%', group: 'percent', factor: 1 },
    { u: 'X', group: 'fold', factor: 1 }
  ];

  const volFactors = { L: 1, mL: 1e-3, 'µL': 1e-6 };

  const getConcMeta = (u) => concUnits.find((item) => item.u === u) || concUnits[0];

  const formatVolume = (liters) => {
    if (liters < 1e-3) return `${(liters * 1e6).toFixed(2)} µL`;
    if (liters < 1) return `${(liters * 1e3).toFixed(2)} mL`;
    return `${liters.toFixed(4)} L`;
  };

  const applyPreset = (p) => {
    setSolveFor('v1');
    setC1(p.c1);
    setC1Unit(p.c1Unit);
    setC2(p.c2);
    setC2Unit(p.c2Unit);
    setV2(p.v2);
    setV2Unit(p.v2Unit);
  };

  const result = useMemo(() => {
    const m1 = getConcMeta(c1Unit);
    const m2 = getConcMeta(c2Unit);

    if (m1.group !== m2.group) {
      return {
        error: `Unit mismatch: C1 (${c1Unit}) and C2 (${c2Unit}) must belong to the same concentration unit family (e.g., both Molar, both mg/mL, or both X).`
      };
    }

    const c1Base = parseFloat(c1) * m1.factor;
    const c2Base = parseFloat(c2) * m2.factor;
    const v1Base = parseFloat(v1) * volFactors[v1Unit];
    const v2Base = parseFloat(v2) * volFactors[v2Unit];

    if (solveFor === 'v1') {
      if (!c1Base || !c2Base || !v2Base || c1Base <= 0 || c2Base <= 0 || v2Base <= 0) {
        return { error: 'Enter positive values for C1, C2, and V2.' };
      }
      if (c2Base > c1Base) {
        return { error: 'Invalid dilution: Final concentration (C2) cannot be greater than stock concentration (C1).' };
      }
      const reqV1 = (c2Base * v2Base) / c1Base;
      const diluent = v2Base - reqV1;
      return {
        primaryLabel: 'Stock Volume to Pipette (V1)',
        primaryValue: formatVolume(reqV1),
        diluentValue: formatVolume(diluent),
        summary: `Pipette ${formatVolume(reqV1)} of ${c1} ${c1Unit} stock and add ${formatVolume(diluent)} of diluent/water to make ${v2} ${v2Unit} of ${c2} ${c2Unit} working solution.`
      };
    }

    if (solveFor === 'c2') {
      if (!c1Base || !v1Base || !v2Base || c1Base <= 0 || v1Base <= 0 || v2Base <= 0) {
        return { error: 'Enter positive values for C1, V1, and V2.' };
      }
      if (v1Base > v2Base) {
        return { error: 'Stock volume (V1) cannot exceed final volume (V2).' };
      }
      const calcC2Base = (c1Base * v1Base) / v2Base;
      const calcC2InUnit = calcC2Base / m2.factor;
      const diluent = v2Base - v1Base;
      return {
        primaryLabel: 'Final Concentration (C2)',
        primaryValue: `${calcC2InUnit.toFixed(4)} ${c2Unit}`,
        diluentValue: formatVolume(diluent),
        summary: `Mixing ${v1} ${v1Unit} of ${c1} ${c1Unit} stock with ${formatVolume(diluent)} of diluent yields ${v2} ${v2Unit} at ${calcC2InUnit.toFixed(4)} ${c2Unit}.`
      };
    }

    if (solveFor === 'v2') {
      if (!c1Base || !v1Base || !c2Base || c1Base <= 0 || v1Base <= 0 || c2Base <= 0) {
        return { error: 'Enter positive values for C1, V1, and C2.' };
      }
      if (c2Base > c1Base) {
        return { error: 'Final concentration (C2) cannot exceed stock concentration (C1).' };
      }
      const calcV2 = (c1Base * v1Base) / c2Base;
      const diluent = calcV2 - v1Base;
      return {
        primaryLabel: 'Final Total Volume (V2)',
        primaryValue: formatVolume(calcV2),
        diluentValue: formatVolume(diluent),
        summary: `Take ${v1} ${v1Unit} of ${c1} ${c1Unit} stock and add ${formatVolume(diluent)} of diluent to reach a final volume of ${formatVolume(calcV2)} at ${c2} ${c2Unit}.`
      };
    }

    if (solveFor === 'c1') {
      if (!v1Base || !c2Base || !v2Base || v1Base <= 0 || c2Base <= 0 || v2Base <= 0) {
        return { error: 'Enter positive values for V1, C2, and V2.' };
      }
      const calcC1Base = (c2Base * v2Base) / v1Base;
      const calcC1InUnit = calcC1Base / m1.factor;
      const diluent = Math.max(0, v2Base - v1Base);
      return {
        primaryLabel: 'Required Stock Concentration (C1)',
        primaryValue: `${calcC1InUnit.toFixed(4)} ${c1Unit}`,
        diluentValue: formatVolume(diluent),
        summary: `To make ${v2} ${v2Unit} of ${c2} ${c2Unit} using ${v1} ${v1Unit} of stock, your stock concentration must be ${calcC1InUnit.toFixed(4)} ${c1Unit}.`
      };
    }

    return null;
  }, [solveFor, c1, c1Unit, v1, v1Unit, c2, c2Unit, v2, v2Unit]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'v1', label: 'Solve for V1 (Stock Vol)' },
          { id: 'c2', label: 'Solve for C2 (Final Conc)' },
          { id: 'v2', label: 'Solve for V2 (Final Vol)' },
          { id: 'c1', label: 'Solve for C1 (Stock Conc)' }
        ].map((mode) => (
          <button
            key={mode.id}
            onClick={() => setSolveFor(mode.id)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
              solveFor === mode.id
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
          Quick Wet-Lab Buffer Presets
        </span>
        <div className="flex flex-wrap gap-2">
          {DILUTION_PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => applyPreset(p)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-700 transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {solveFor !== 'c1' && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Stock Concentration (C1)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={c1}
                onChange={(e) => setC1(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={c1Unit}
                onChange={(e) => setC1Unit(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700"
              >
                {concUnits.map((u) => (
                  <option key={u.u} value={u.u}>{u.u}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {solveFor !== 'v1' && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Stock Volume (V1)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={v1}
                onChange={(e) => setV1(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={v1Unit}
                onChange={(e) => setV1Unit(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700"
              >
                <option value="L">L</option>
                <option value="mL">mL</option>
                <option value="µL">µL</option>
              </select>
            </div>
          </div>
        )}

        {solveFor !== 'c2' && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Final Concentration (C2)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={c2}
                onChange={(e) => setC2(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={c2Unit}
                onChange={(e) => setC2Unit(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700"
              >
                {concUnits.map((u) => (
                  <option key={u.u} value={u.u}>{u.u}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {solveFor !== 'v2' && (
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Final Volume (V2)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={v2}
                onChange={(e) => setV2(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={v2Unit}
                onChange={(e) => setV2Unit(e.target.value)}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700"
              >
                <option value="L">L</option>
                <option value="mL">mL</option>
                <option value="µL">µL</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {result?.error ? (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{result.error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-700 to-teal-900 text-white shadow-md">
            <p className="text-xs uppercase tracking-wider text-teal-200 font-semibold">
              {result.primaryLabel}
            </p>
            <p className="text-3xl font-bold mt-1">{result.primaryValue}</p>
            <p className="text-xs font-mono text-teal-200 mt-2">Formula: C1 × V1 = C2 × V2</p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-emerald-700 font-semibold">
                Diluent / Water Volume to Add (V2 − V1)
              </p>
              <p className="text-3xl font-bold text-emerald-800 mt-1">{result.diluentValue}</p>
            </div>
            <p className="text-xs text-emerald-800 mt-2">{result.summary}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// COMPONENT: PRIMER Tm & QUALITY CALCULATOR
// ============================================================================
function PrimerTmCalculator() {
  const [fwdSeq, setFwdSeq] = useState('ATGGCTAGCAAAGGAGAAGA');
  const [revSeq, setRevSeq] = useState('TTATTTGTATAGTTCATCCATGCC');
  const [naConc, setNaConc] = useState('50');

  const analyzePrimer = (raw) => {
    const cleaned = raw.toUpperCase().replace(/[\s0-9-]/g, '');
    if (!cleaned) return null;
    const invalidChars = cleaned.replace(/[ATGC]/g, '');
    if (invalidChars.length > 0) {
      return { error: `Invalid base(s) detected: "${invalidChars}". Only A, T, G, C are allowed.` };
    }

    const len = cleaned.length;
    const counts = {
      A: (cleaned.match(/A/g) || []).length,
      T: (cleaned.match(/T/g) || []).length,
      G: (cleaned.match(/G/g) || []).length,
      C: (cleaned.match(/C/g) || []).length
    };
    const gcPercent = ((counts.G + counts.C) / len) * 100;
    const mw = counts.A * 313.21 + counts.T * 304.2 + counts.C * 289.18 + counts.G * 329.21 - 61.96;
    const wallaceTm = 2 * (counts.A + counts.T) + 4 * (counts.G + counts.C);

    const naMolar = Math.max(0.001, (parseFloat(naConc) || 50) / 1000);
    const saltTm = 81.5 + 16.6 * Math.log10(naMolar) + 0.41 * gcPercent - 675 / len;

    const lenStatus = len >= 18 && len <= 25 ? 'good' : len >= 15 && len <= 30 ? 'warn' : 'bad';
    const gcStatus = gcPercent >= 40 && gcPercent <= 60 ? 'good' : gcPercent >= 35 && gcPercent <= 65 ? 'warn' : 'bad';
    const last5 = cleaned.slice(-5);
    const gcLast5 = (last5.match(/[GC]/g) || []).length;
    const endsWithGC = /[GC]$/.test(cleaned);
    const clampStatus = endsWithGC && gcLast5 <= 3 ? 'good' : gcLast5 > 3 ? 'warn' : 'warn';
    const hasHomopolymer = /(A{4,}|T{4,}|G{4,}|C{4,})/.test(cleaned);

    return {
      cleaned,
      len,
      counts,
      gcPercent,
      mw,
      wallaceTm,
      saltTm,
      checks: {
        length: {
          status: lenStatus,
          label: `Length: ${len} nt`,
          detail: lenStatus === 'good' ? 'Optimal (18–25 nt)' : 'Ideal is 18–25 nt'
        },
        gc: {
          status: gcStatus,
          label: `GC%: ${gcPercent.toFixed(1)}%`,
          detail: gcStatus === 'good' ? 'Optimal (40–60%)' : 'Target 40–60%'
        },
        clamp: {
          status: clampStatus,
          label: "3' GC Clamp",
          detail: endsWithGC
            ? gcLast5 > 3
              ? 'Too many G/C at 3′ end'
              : 'Good (G/C at 3′ end)'
            : 'No G/C at 3′ end'
        },
        homopolymer: {
          status: hasHomopolymer ? 'bad' : 'good',
          label: 'Homopolymer Runs',
          detail: hasHomopolymer ? '4+ identical bases found' : 'No 4+ base runs'
        }
      }
    };
  };

  const fwd = useMemo(() => analyzePrimer(fwdSeq), [fwdSeq, naConc]);
  const rev = useMemo(() => analyzePrimer(revSeq), [revSeq, naConc]);

  const deltaTm =
    fwd && !fwd.error && rev && !rev.error ? Math.abs(fwd.saltTm - rev.saltTm) : null;

  const recommendedTa = useMemo(() => {
    if (fwd && !fwd.error && rev && !rev.error) {
      return Math.min(fwd.saltTm, rev.saltTm) - 4;
    }
    if (fwd && !fwd.error) return fwd.saltTm - 4;
    return null;
  }, [fwd, rev]);

  const loadSample = () => {
    setFwdSeq('CGTACGTAAGCTTGACTAGC');
    setRevSeq('GCTAGTCATGCTACGTACGA');
    setNaConc('50');
  };

  const pillColor = (status) => {
    if (status === 'good') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'warn') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-rose-50 text-rose-700 border-rose-200';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <label className="text-xs font-semibold text-slate-600">Na⁺ Salt Conc:</label>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              value={naConc}
              onChange={(e) => setNaConc(e.target.value)}
              className="w-20 bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-900"
            />
            <span className="text-xs font-semibold text-slate-500">mM</span>
          </div>
        </div>
        <button
          onClick={loadSample}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 transition-colors"
        >
          Load Sample Primers
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Forward Primer (5′ → 3′)
          </label>
          <input
            type="text"
            value={fwdSeq}
            onChange={(e) => setFwdSeq(e.target.value)}
            placeholder="Enter A, T, G, C sequence..."
            className="w-full font-mono text-sm uppercase bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {fwd?.error && <p className="text-xs text-rose-600 mt-1.5">{fwd.error}</p>}
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Reverse Primer (5′ → 3′) <span className="text-slate-400 font-normal">(Optional, for ΔTm)</span>
          </label>
          <input
            type="text"
            value={revSeq}
            onChange={(e) => setRevSeq(e.target.value)}
            placeholder="Optional reverse primer..."
            className="w-full font-mono text-sm uppercase bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {rev?.error && <p className="text-xs text-rose-600 mt-1.5">{rev.error}</p>}
        </div>
      </div>

      {recommendedTa !== null && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-700 to-teal-900 text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-teal-200 font-semibold">
              Recommended PCR Annealing Temp (Ta)
            </p>
            <p className="text-2xl sm:text-3xl font-bold mt-0.5">{recommendedTa.toFixed(1)} °C</p>
          </div>
          {deltaTm !== null && (
            <div
              className={`px-4 py-2 rounded-xl border text-sm font-semibold ${
                deltaTm <= 5
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-100'
                  : 'bg-rose-500/20 border-rose-400/40 text-rose-100'
              }`}
            >
              ΔTm = {deltaTm.toFixed(1)} °C {deltaTm <= 5 ? '(Optimal ≤ 5°C)' : '(Warning: > 5°C)'}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[
          { title: 'Forward Primer Analysis', data: fwd },
          { title: 'Reverse Primer Analysis', data: rev }
        ].map(
          ({ title, data }) =>
            data &&
            !data.error && (
              <div key={title} className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
                  <span className="text-xs font-mono text-slate-500">{data.len} nt</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div className="text-[11px] text-slate-500">Salt-Adj Tm</div>
                    <div className="text-base font-bold text-teal-700">{data.saltTm.toFixed(1)}°C</div>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div className="text-[11px] text-slate-500">Wallace Tm</div>
                    <div className="text-base font-bold text-slate-800">{data.wallaceTm.toFixed(1)}°C</div>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div className="text-[11px] text-slate-500">GC Content</div>
                    <div className="text-base font-bold text-slate-800">{data.gcPercent.toFixed(1)}%</div>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div className="text-[11px] text-slate-500">Approx MW</div>
                    <div className="text-base font-bold text-slate-800">{Math.round(data.mw)} Da</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono bg-slate-50 px-3 py-2 rounded-lg text-slate-600">
                  <span>A: <strong>{data.counts.A}</strong></span>
                  <span>T: <strong>{data.counts.T}</strong></span>
                  <span>G: <strong>{data.counts.G}</strong></span>
                  <span>C: <strong>{data.counts.C}</strong></span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Quality Checklist
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {Object.values(data.checks).map((chk) => (
                      <div
                        key={chk.label}
                        className={`px-3 py-2 rounded-lg border text-xs ${pillColor(chk.status)}`}
                      >
                        <div className="font-semibold">{chk.label}</div>
                        <div className="opacity-85">{chk.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
        )}
      </div>
    </div>
  );
}

// ============================================================================
// PHASE 2 COMPONENT: LAB PAGE (EQUIPMENT, PROTOCOLS, AI TROUBLESHOOTER)
// ============================================================================
function LabPage({ user, savedProtocols, onToggleSaveProtocol, onUpdateProtocolNote, onOpenAuth }) {
  const [labTab, setLabTab] = useState('equipment');

  const [equipSearch, setEquipSearch] = useState('');
  const [equipCategory, setEquipCategory] = useState('All');
  const [selectedEquip, setSelectedEquip] = useState(null);

  const [protocolFilter, setProtocolFilter] = useState('all');
  const [expandedProtocolId, setExpandedProtocolId] = useState(PROTOCOLS_DATA[0].id);
  const [loginPromptMsg, setLoginPromptMsg] = useState('');

  const [experiment, setExperiment] = useState('PCR');
  const [problemDesc, setProblemDesc] = useState('');
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [aiResultText, setAiResultText] = useState('');
  const [fallbackItems, setFallbackItems] = useState(null);
  const [troubleshootNotice, setTroubleshootNotice] = useState('');
  const [troubleshootError, setTroubleshootError] = useState('');

  const filteredEquipment = useMemo(() => {
    const q = equipSearch.trim().toLowerCase();
    return EQUIPMENT_DATA.filter((item) => {
      const matchesCat =
        equipCategory === 'All' || item.categories.includes(equipCategory);
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [equipSearch, equipCategory]);

  const savedCount = Object.keys(savedProtocols || {}).length;
  const visibleProtocols = useMemo(() => {
    if (protocolFilter === 'saved') {
      return PROTOCOLS_DATA.filter((p) => Boolean(savedProtocols[p.id]));
    }
    return PROTOCOLS_DATA;
  }, [protocolFilter, savedProtocols]);

  const handleSaveClick = (protocolId) => {
    if (!user) {
      setLoginPromptMsg('Please log in to save protocols and personal notes to your account.');
      onOpenAuth();
      return;
    }
    setLoginPromptMsg('');
    onToggleSaveProtocol(protocolId);
  };

  const parsedAiList = useMemo(() => {
    if (!aiResultText) return [];
    const lines = aiResultText.split('\n').map((l) => l.trim()).filter(Boolean);
    const items = [];
    let current = '';
    for (const line of lines) {
      if (/^\d+[\.\)]\s+/.test(line)) {
        if (current) items.push(current.trim());
        current = line.replace(/^\d+[\.\)]\s+/, '');
      } else {
        current = current ? `${current}\n${line}` : line;
      }
    }
    if (current) items.push(current.trim());
    return items;
  }, [aiResultText]);

  const handleDiagnose = async (e) => {
    e.preventDefault();
    setTroubleshootError('');
    setTroubleshootNotice('');
    setAiResultText('');
    setFallbackItems(null);

    if (!problemDesc.trim()) {
      setTroubleshootError('Please describe what went wrong in your experiment before diagnosing.');
      return;
    }

    setIsDiagnosing(true);
    const userPrompt = `Experiment: ${experiment}\nProblem description: ${problemDesc.trim()}\n\nPlease provide the 3-5 most likely causes ranked from most to least likely, with one specific fix and one confirmation control for each, formatted as a clear numbered list (1., 2., 3., ...).`;

    const maxRetries = 2;
    let success = false;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const response = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: userPrompt,
            systemInstruction: TROUBLESHOOTER_SYSTEM_INSTRUCTION
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const text = data?.text;
        if (text && text.trim()) {
          setAiResultText(text.trim());
          success = true;
          break;
        } else {
          throw new Error('Empty response');
        }
      } catch {
        if (attempt < maxRetries) {
          await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
        }
      }
    }

    if (!success) {
      setTroubleshootNotice(
        `Live AI is temporarily unavailable — showing BioPath's built-in lab troubleshooting guide for ${experiment}.`
      );
      setFallbackItems(TROUBLESHOOTER_FALLBACKS[experiment] || TROUBLESHOOTER_FALLBACKS.PCR);
    }

    setIsDiagnosing(false);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold uppercase tracking-wider mb-2">
            <FlaskConical className="w-3.5 h-3.5" /> Phase 2 Live
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Wet-Lab Hub</h1>
          <p className="text-sm text-slate-600 mt-1">
            Equipment SOPs, standard wet-lab protocols, and AI-assisted experiment troubleshooting.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-200/80 self-start overflow-x-auto max-w-full">
          {[
            { id: 'equipment', label: 'Equipment Library', icon: Microscope },
            { id: 'protocols', label: 'Protocols', icon: ClipboardList },
            { id: 'troubleshooter', label: 'Lab Troubleshooter (AI)', icon: Bot }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = labTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setLabTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {labTab === 'equipment' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-sm">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={equipSearch}
                onChange={(e) => setEquipSearch(e.target.value)}
                placeholder="Search equipment (e.g., autoclave, micropipette, OD600, pH)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {EQUIPMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setEquipCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    equipCategory === cat
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredEquipment.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <Microscope className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">No equipment matched your search.</p>
              <button
                onClick={() => {
                  setEquipSearch('');
                  setEquipCategory('All');
                }}
                className="mt-3 text-xs font-semibold text-teal-700 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredEquipment.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedEquip(item)}
                  className="text-left bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-400 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-700 group-hover:text-white transition-colors">
                        <Microscope className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-teal-800 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700">
                    <span>View SOP & Safety</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          )}

          {selectedEquip && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
                <div className="sticky top-0 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      {selectedEquip.categories.join(' • ')}
                    </span>
                    <h2 className="text-xl font-extrabold text-slate-900">{selectedEquip.name}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedEquip(null)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                    aria-label="Close equipment details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      What It Does
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {selectedEquip.whatItDoes}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Step-by-Step How to Use It
                    </h3>
                    <ol className="space-y-2.5">
                      {selectedEquip.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                          <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                      3 Common Mistakes to Avoid
                    </h3>
                    <ul className="space-y-2">
                      {selectedEquip.mistakes.map((m, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-rose-800">
                        Safety Note
                      </div>
                      <p className="text-sm text-rose-950 mt-1 leading-relaxed">
                        {selectedEquip.safetyNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {labTab === 'protocols' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setProtocolFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  protocolFilter === 'all'
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Protocols ({PROTOCOLS_DATA.length})
              </button>
              <button
                onClick={() => setProtocolFilter('saved')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  protocolFilter === 'saved'
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                My Saved Notes ({savedCount})
              </button>
            </div>
            {!user && (
              <span className="text-xs text-slate-500">
                Log in to save protocols & personal benchtop notes.
              </span>
            )}
          </div>

          {loginPromptMsg && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium flex items-center justify-between">
              <span>{loginPromptMsg}</span>
              <button
                onClick={() => setLoginPromptMsg('')}
                className="text-amber-700 hover:text-amber-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {visibleProtocols.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">No saved protocols yet.</p>
              <p className="text-xs text-slate-500 mt-1">
                Click "Save to my notes" on any protocol to bookmark it here.
              </p>
              <button
                onClick={() => setProtocolFilter('all')}
                className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white"
              >
                Browse All Protocols
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleProtocols.map((protocol) => {
                const isExpanded = expandedProtocolId === protocol.id;
                const savedEntry = savedProtocols[protocol.id];
                const isSaved = Boolean(savedEntry);

                return (
                  <div
                    key={protocol.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        onClick={() =>
                          setExpandedProtocolId(isExpanded ? null : protocol.id)
                        }
                        className="text-left flex-1 focus:outline-none"
                      >
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-teal-50 text-teal-800">
                            {protocol.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <Clock className="w-3.5 h-3.5" /> {protocol.duration}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 hover:text-teal-800 transition-colors">
                          {protocol.title}
                        </h3>
                      </button>

                      <div className="flex items-center gap-2 self-start sm:self-center">
                        <button
                          onClick={() => handleSaveClick(protocol.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                            isSaved
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                              : 'bg-white border-slate-300 text-slate-700 hover:border-teal-500 hover:text-teal-700'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <BookmarkCheck className="w-4 h-4 text-emerald-600" />
                              Saved to Notes
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-4 h-4" />
                              Save to my notes
                            </>
                          )}
                        </button>
                        <button
                          onClick={() =>
                            setExpandedProtocolId(isExpanded ? null : protocol.id)
                          }
                          className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200"
                        >
                          {isExpanded ? 'Hide' : 'Open'}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-5 pb-6 pt-2 border-t border-slate-100 space-y-5">
                        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                            Materials Required
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-700">
                            {protocol.materials.map((mat, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 shrink-0" />
                                <span>{mat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                            Procedure (Numbered Steps)
                          </h4>
                          <ol className="space-y-2.5">
                            {protocol.steps.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                                <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span className="leading-relaxed">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                          <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                              Benchtop Tip
                            </div>
                            <p className="text-sm text-amber-950 mt-0.5 leading-relaxed">
                              {protocol.tip}
                            </p>
                          </div>
                        </div>

                        {isSaved && user && (
                          <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200 space-y-2">
                            <label className="block text-xs font-bold uppercase tracking-wider text-teal-800">
                              My Personal Lab Note ({user.name.split(' ')[0]})
                            </label>
                            <textarea
                              rows={2}
                              value={savedEntry.note || ''}
                              onChange={(e) =>
                                onUpdateProtocolNote(protocol.id, e.target.value)
                              }
                              placeholder="Add your own lab adjustments (e.g., antibiotic concentration, incubation time)..."
                              className="w-full rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {labTab === 'troubleshooter' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <form
            onSubmit={handleDiagnose}
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-5"
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Bot className="w-5 h-5 text-teal-700" />
                AI Lab Troubleshooter
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Select your experiment and describe what went wrong to get ranked causes, specific fixes, and confirmation controls.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                1. Choose Experiment
              </label>
              <div className="flex flex-wrap gap-2">
                {TROUBLESHOOTER_EXPERIMENTS.map((exp) => (
                  <button
                    type="button"
                    key={exp}
                    onClick={() => setExperiment(exp)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      experiment === exp
                        ? 'bg-teal-700 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  2. Describe What Went Wrong
                </label>
                <button
                  type="button"
                  onClick={() => setProblemDesc(TROUBLESHOOTER_EXAMPLES[experiment])}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Use example for {experiment}
                </button>
              </div>
              <textarea
                rows={4}
                value={problemDesc}
                onChange={(e) => setProblemDesc(e.target.value)}
                placeholder='e.g., "no band in my PCR, positive control worked"'
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {troubleshootError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{troubleshootError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isDiagnosing}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-60 transition-colors"
            >
              {isDiagnosing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing your lab issue...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Diagnose Problem
                </>
              )}
            </button>
          </form>

          {troubleshootNotice && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
              <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>{troubleshootNotice}</span>
            </div>
          )}

          {parsedAiList.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-base">
                  Ranked Troubleshooting Diagnosis ({experiment})
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-800">
                  Gemini AI Mentor
                </span>
              </div>
              <ol className="space-y-3">
                {parsedAiList.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-sm text-slate-800"
                  >
                    <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="whitespace-pre-line leading-relaxed">{item}</div>
                  </li>
                ))}
              </ol>
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                <span>AI guidance can be wrong. Confirm with your supervisor.</span>
              </div>
            </div>
          )}

          {fallbackItems && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-base">
                  Built-in Lab Troubleshooting Guide ({experiment})
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                  Rule-Based Fallback
                </span>
              </div>
              <ol className="space-y-3">
                {fallbackItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-sm"
                  >
                    <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-1.5">
                      <div className="font-bold text-slate-900">{item.cause}</div>
                      <div className="text-slate-700">
                        <span className="font-semibold text-teal-800">Fix: </span>
                        {item.fix}
                      </div>
                      <div className="text-slate-600 text-xs">
                        <span className="font-semibold text-slate-800">Confirmation Control: </span>
                        {item.control}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                <span>AI guidance can be wrong. Confirm with your supervisor.</span>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

// ============================================================================
// PHASE 3 COMPONENT: LIBRARY PAGE (5 TABS)
// ============================================================================
function LibraryPage({
  user,
  savedPapers,
  onToggleSavePaper,
  onUpdatePaperNote,
  onAddManualPaper,
  savedGaps,
  onAddResearchGap,
  onDeleteResearchGap,
  onOpenAuth
}) {
  const [libTab, setLibTab] = useState('find');

  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [papers, setPapers] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [epmcCursor, setEpmcCursor] = useState('*');
  const [openAlexPage, setOpenAlexPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const [yearPreset, setYearPreset] = useState('all');
  const [customYearFrom, setCustomYearFrom] = useState('2020');
  const [customYearTo, setCustomYearTo] = useState('2026');
  const [oaOnly, setOaOnly] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');

  const [expandedAbstracts, setExpandedAbstracts] = useState({});
  const [aiPanels, setAiPanels] = useState({});
  const [citeModalPaper, setCiteModalPaper] = useState(null);
  const [copiedId, setCopiedId] = useState('');

  const [gapTopic, setGapTopic] = useState('');
  const [activeGapTopic, setActiveGapTopic] = useState('');
  const [isCheckingGap, setIsCheckingGap] = useState(false);
  const [gapError, setGapError] = useState('');
  const [yearCounts, setYearCounts] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [gapSentence, setGapSentence] = useState('');

  const [journalSearch, setJournalSearch] = useState('');
  const [journalAccessFilter, setJournalAccessFilter] = useState('All');

  const [thesisTopic, setThesisTopic] = useState('');

  const [shelfCiteStyle, setShelfCiteStyle] = useState('apa');
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualAuthors, setManualAuthors] = useState('');
  const [manualJournal, setManualJournal] = useState('');
  const [manualYear, setManualYear] = useState('2026');
  const [manualLink, setManualLink] = useState('');
  const [manualError, setManualError] = useState('');

  const handleCopy = async (text, key) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedId(key);
      setTimeout(() => setCopiedId((prev) => (prev === key ? '' : prev)), 2000);
    }
  };

  const fetchPapersBatch = async (query, cursor, oaPage, append = false) => {
    const q = query.trim();
    if (!q) return;

    if (append) setIsLoadingMore(true);
    else {
      setIsSearching(true);
      setSearchError('');
    }

    const epmcUrl = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(
      q
    )}&format=json&resultType=core&pageSize=20&cursorMark=${encodeURIComponent(cursor)}`;
    const oaUrl = `https://api.openalex.org/works?search=${encodeURIComponent(
      q
    )}&per-page=20&page=${oaPage}`;

    const [epmcRes, oaRes] = await Promise.allSettled([
      fetch(epmcUrl).then((r) => {
        if (!r.ok) throw new Error(`Europe PMC HTTP ${r.status}`);
        return r.json();
      }),
      fetch(oaUrl).then((r) => {
        if (!r.ok) throw new Error(`OpenAlex HTTP ${r.status}`);
        return r.json();
      })
    ]);

    const normalized = [];
    let nextCursor = cursor;
    let epmcFailed = epmcRes.status === 'rejected';
    let oaFailed = oaRes.status === 'rejected';

    if (!epmcFailed && epmcRes.value?.resultList?.result) {
      nextCursor = epmcRes.value.nextCursorMark || cursor;
      for (const item of epmcRes.value.resultList.result) {
        const doi = item.doi ? String(item.doi).trim() : '';
        const url = doi
          ? `https://doi.org/${doi}`
          : item.pmid
          ? `https://europepmc.org/article/MED/${item.pmid}`
          : item.id
          ? `https://europepmc.org/article/${item.source || 'MED'}/${item.id}`
          : 'https://europepmc.org/';
        normalized.push({
          id: `epmc_${item.id || item.pmid || Math.random().toString(36).slice(2)}`,
          title: stripHtmlTags(item.title) || 'Untitled Article',
          authors: item.authorString || 'Authors not listed',
          journal: item.journalTitle || item.bookOrReportDetails?.publisher || 'Journal not listed',
          year: parseInt(item.pubYear, 10) || null,
          abstract: stripHtmlTags(item.abstractText || ''),
          doi,
          url,
          isOpenAccess: item.isOpenAccess === 'Y',
          source: 'Europe PMC'
        });
      }
    }

    if (!oaFailed && Array.isArray(oaRes.value?.results)) {
      for (const work of oaRes.value.results) {
        const rawDoi = work.doi ? String(work.doi).replace(/^https?:\/\/doi\.org\//i, '').trim() : '';
        const authorsArr = (work.authorships || [])
          .slice(0, 6)
          .map((a) => a.author?.display_name)
          .filter(Boolean);
        const authorsStr =
          authorsArr.length > 0
            ? authorsArr.join(', ') + ((work.authorships || []).length > 6 ? ' et al.' : '')
            : 'Authors not listed';
        const url =
          (rawDoi ? `https://doi.org/${rawDoi}` : '') ||
          work.primary_location?.landing_page_url ||
          work.id ||
          'https://openalex.org/';
        normalized.push({
          id: `oa_${(work.id || '').split('/').pop() || Math.random().toString(36).slice(2)}`,
          title: stripHtmlTags(work.title || work.display_name) || 'Untitled Article',
          authors: authorsStr,
          journal:
            work.primary_location?.source?.display_name || 'Journal not listed',
          year: work.publication_year || null,
          abstract: reconstructOpenAlexAbstract(work.abstract_inverted_index),
          doi: rawDoi,
          url,
          isOpenAccess: Boolean(work.open_access?.is_oa),
          source: 'OpenAlex'
        });
      }
    }

    if (epmcFailed && oaFailed) {
      setSearchError(
        'Could not reach Europe PMC or OpenAlex right now. Please check your internet connection and try again.'
      );
      setIsSearching(false);
      setIsLoadingMore(false);
      return;
    } else if (epmcFailed || oaFailed) {
      setSearchError(
        `Note: ${epmcFailed ? 'Europe PMC' : 'OpenAlex'} did not respond; showing results from ${
          epmcFailed ? 'OpenAlex' : 'Europe PMC'
        }.`
      );
    }

    setPapers((prev) => {
      const combined = append ? [...prev, ...normalized] : normalized;
      const seenDoi = new Set();
      const seenTitle = new Set();
      const deduped = [];
      for (const p of combined) {
        const dKey = p.doi ? p.doi.toLowerCase() : '';
        const tKey = p.title.toLowerCase().replace(/[^a-z0-9]/g, '');
        if ((dKey && seenDoi.has(dKey)) || (tKey && seenTitle.has(tKey))) {
          continue;
        }
        if (dKey) seenDoi.add(dKey);
        if (tKey) seenTitle.add(tKey);
        deduped.push(p);
      }
      return deduped;
    });

    setEpmcCursor(nextCursor);
    setOpenAlexPage(oaPage + 1);
    setHasMore(normalized.length >= 10);
    setIsSearching(false);
    setIsLoadingMore(false);
  };

  const handlePaperSearchSubmit = (e, overrideQuery) => {
    if (e) e.preventDefault();
    const q = (overrideQuery !== undefined ? overrideQuery : searchQuery).trim();
    if (!q) return;
    setSearchQuery(q);
    setActiveQuery(q);
    setEpmcCursor('*');
    setOpenAlexPage(1);
    setPapers([]);
    setAiPanels({});
    fetchPapersBatch(q, '*', 1, false);
  };

  const filteredPapers = useMemo(() => {
    const currentYear = 2026;
    let list = papers.filter((p) => {
      if (oaOnly && !p.isOpenAccess) return false;
      if (yearPreset === '2y' && p.year && p.year < currentYear - 1) return false;
      if (yearPreset === '5y' && p.year && p.year < currentYear - 4) return false;
      if (yearPreset === '10y' && p.year && p.year < currentYear - 9) return false;
      if (yearPreset === 'custom') {
        const yFrom = parseInt(customYearFrom, 10);
        const yTo = parseInt(customYearTo, 10);
        if (yFrom && p.year && p.year < yFrom) return false;
        if (yTo && p.year && p.year > yTo) return false;
      }
      return true;
    });

    if (sortBy === 'newest') {
      list = [...list].sort((a, b) => (b.year || 0) - (a.year || 0));
    }
    return list;
  }, [papers, oaOnly, yearPreset, customYearFrom, customYearTo, sortBy]);

  const handleAiPaperAction = async (paper, mode) => {
    if (!paper.abstract || !paper.abstract.trim()) {
      setAiPanels((prev) => ({
        ...prev,
        [paper.id]: {
          mode,
          loading: false,
          text:
            mode === 'summarise'
              ? 'Cannot summarise: the abstract is missing from the source metadata.'
              : 'Cannot explain the method: the abstract is missing from the source metadata.',
          error: ''
        }
      }));
      return;
    }

    setAiPanels((prev) => ({
      ...prev,
      [paper.id]: { mode, loading: true, text: '', error: '' }
    }));

    const systemInstruction =
      mode === 'summarise' ? SUMMARISE_SYSTEM_INSTRUCTION : EXPLAIN_METHOD_SYSTEM_INSTRUCTION;

    const userText = `Title: ${paper.title}\n\nAbstract: ${paper.abstract}`;

    const maxRetries = 2;
    let outputText = '';
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const res = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: userText,
            systemInstruction
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const text = data?.text;
        if (text && text.trim()) {
          outputText = text.trim();
          break;
        }
        throw new Error('Empty AI response');
      } catch {
        if (attempt < maxRetries) {
          await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
        }
      }
    }

    if (outputText) {
      setAiPanels((prev) => ({
        ...prev,
        [paper.id]: { mode, loading: false, text: outputText, error: '' }
      }));
    } else {
      setAiPanels((prev) => ({
        ...prev,
        [paper.id]: {
          mode,
          loading: false,
          text: '',
          error:
            'AI service is temporarily unavailable. Please read the abstract above or try again shortly.'
        }
      }));
    }
  };

  const handleGapAnalyze = async (e) => {
    e.preventDefault();
    const topic = gapTopic.trim();
    if (!topic) return;

    setIsCheckingGap(true);
    setGapError('');
    setActiveGapTopic(topic);
    setYearCounts([]);
    setRecentReviews([]);

    const years = Array.from({ length: 10 }, (_, i) => 2017 + i);

    try {
      const yearPromises = years.map((yr) =>
        fetch(
          `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(${encodeURIComponent(
            topic
          )})+AND+(PUB_YEAR:${yr})&format=json&pageSize=1`
        )
          .then((r) => (r.ok ? r.json() : { hitCount: 0 }))
          .then((d) => ({ year: yr, count: d.hitCount || 0 }))
          .catch(() => ({ year: yr, count: 0 }))
      );

      const reviewsPromise = fetch(
        `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(${encodeURIComponent(
          topic
        )})+AND+(PUB_TYPE:%22Review%22)&sort=P_PDATE_D%20desc&format=json&resultType=core&pageSize=5`
      )
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((d) =>
          (d?.resultList?.result || []).map((item) => {
            const doi = item.doi ? String(item.doi).trim() : '';
            const url = doi
              ? `https://doi.org/${doi}`
              : item.pmid
              ? `https://europepmc.org/article/MED/${item.pmid}`
              : 'https://europepmc.org/';
            return {
              id: `epmc_rev_${item.id || item.pmid || Math.random().toString(36).slice(2)}`,
              title: stripHtmlTags(item.title) || 'Untitled Review',
              authors: item.authorString || 'Authors not listed',
              journal: item.journalTitle || 'Journal not listed',
              year: parseInt(item.pubYear, 10) || null,
              abstract: stripHtmlTags(item.abstractText || ''),
              doi,
              url,
              isOpenAccess: item.isOpenAccess === 'Y',
              source: 'Europe PMC'
            };
          })
        );

      const [countsRes, reviewsRes] = await Promise.all([
        Promise.all(yearPromises),
        reviewsPromise
      ]);

      setYearCounts(countsRes);
      setRecentReviews(reviewsRes);
    } catch {
      setGapError('Failed to fetch data from Europe PMC. Please check your connection and try again.');
    } finally {
      setIsCheckingGap(false);
    }
  };

  const handleSaveGapSentence = (e) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    if (!gapSentence.trim()) return;
    onAddResearchGap({
      id: `gap_${Date.now()}`,
      topic: activeGapTopic || gapTopic.trim() || 'General Biotech',
      statement: gapSentence.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    });
    setGapSentence('');
  };

  const filteredJournals = useMemo(() => {
    const q = journalSearch.trim().toLowerCase();
    return JOURNALS_DATA.filter((j) => {
      const matchesAccess =
        journalAccessFilter === 'All' || j.accessType === journalAccessFilter;
      const matchesQ =
        !q ||
        j.name.toLowerCase().includes(q) ||
        j.publisher.toLowerCase().includes(q) ||
        j.scope.toLowerCase().includes(q);
      return matchesAccess && matchesQ;
    });
  }, [journalSearch, journalAccessFilter]);

  const handleShodhgangaSearch = (e) => {
    e.preventDefault();
    const q = thesisTopic.trim();
    if (!q) return;
    const url = `https://www.google.com/search?q=${encodeURIComponent(
      `site:shodhganga.inflibnet.ac.in ${q}`
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    setManualError('');
    if (!manualTitle.trim()) {
      setManualError('Paper title is required.');
      return;
    }
    onAddManualPaper({
      id: `manual_${Date.now()}`,
      title: manualTitle.trim(),
      authors: manualAuthors.trim() || 'Unknown Author',
      journal: manualJournal.trim() || 'Manual Entry',
      year: parseInt(manualYear, 10) || new Date().getFullYear(),
      url: manualLink.trim(),
      doi: manualLink.trim().startsWith('10.') ? manualLink.trim() : '',
      isOpenAccess: false,
      source: 'Manual',
      note: ''
    });
    setManualTitle('');
    setManualAuthors('');
    setManualJournal('');
    setManualYear('2026');
    setManualLink('');
    setShowManualForm(false);
  };

  const savedPapersList = Object.values(savedPapers || {});
  const maxYearCount = Math.max(1, ...yearCounts.map((y) => y.count));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Library className="w-3.5 h-3.5" /> Phase 3 Live
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Research Library</h1>
          <p className="text-sm text-slate-600 mt-1">
            Search PubMed/Europe PMC & OpenAlex papers, check research gaps, explore journals & Shodhganga theses, and export citations.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-200/80 self-start overflow-x-auto max-w-full">
          {[
            { id: 'find', label: 'Find Papers', icon: Search },
            { id: 'gap', label: 'Research Gap Check', icon: BarChart3 },
            { id: 'journals', label: 'Journals', icon: Globe },
            { id: 'theses', label: 'Theses', icon: GraduationCap },
            { id: 'shelf', label: `My Shelf (${savedPapersList.length})`, icon: Bookmark }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = libTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setLibTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {libTab === 'find' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <form onSubmit={handlePaperSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search biotechnology papers (title, topic, gene, method)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
              >
                {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Try:</span>
              {PAPER_SEARCH_EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => handlePaperSearchSubmit(null, ex)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-600">Year:</span>
                <select
                  value={yearPreset}
                  onChange={(e) => setYearPreset(e.target.value)}
                  className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-700"
                >
                  <option value="all">All years</option>
                  <option value="2y">Last 2 years</option>
                  <option value="5y">Last 5 years</option>
                  <option value="10y">Last 10 years</option>
                  <option value="custom">Custom range</option>
                </select>
              </div>

              {yearPreset === 'custom' && (
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    value={customYearFrom}
                    onChange={(e) => setCustomYearFrom(e.target.value)}
                    className="w-20 bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs"
                    placeholder="From"
                  />
                  <span className="text-slate-400">–</span>
                  <input
                    type="number"
                    value={customYearTo}
                    onChange={(e) => setCustomYearTo(e.target.value)}
                    className="w-20 bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs"
                    placeholder="To"
                  />
                </div>
              )}

              <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={oaOnly}
                  onChange={(e) => setOaOnly(e.target.checked)}
                  className="rounded text-teal-700 focus:ring-teal-500"
                />
                Open access only
              </label>

              <div className="flex items-center gap-2 ml-auto">
                <span className="font-semibold text-slate-600">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-700"
                >
                  <option value="relevance">Most relevant</option>
                  <option value="newest">Newest first</option>
                </select>
              </div>
            </div>
          </div>

          {searchError && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>{searchError}</span>
            </div>
          )}

          {isSearching && (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse space-y-3"
                >
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-3.5 bg-slate-100 rounded w-1/2" />
                  <div className="h-12 bg-slate-100 rounded w-full" />
                </div>
              ))}
            </div>
          )}

          {!isSearching && activeQuery && filteredPapers.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">
                No papers matched "{activeQuery}" with the current filters.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try broader keywords or reset the year / open access filters.
              </p>
            </div>
          )}

          {!isSearching && !activeQuery && (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <Search className="w-10 h-10 text-teal-600/40 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">
                Search Europe PMC & OpenAlex Simultaneously
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Enter any biotechnology topic above to browse titles, abstracts, open-access status, AI summaries, and instant APA/Vancouver citations.
              </p>
            </div>
          )}

          {!isSearching && filteredPapers.length > 0 && (
            <div className="space-y-4">
              <div className="text-xs font-semibold text-slate-500">
                Showing {filteredPapers.length} paper{filteredPapers.length === 1 ? '' : 's'} for "{activeQuery}"
              </div>

              {filteredPapers.map((paper) => {
                const isSaved = Boolean(savedPapers[paper.id]);
                const isAbsOpen = Boolean(expandedAbstracts[paper.id]);
                const aiState = aiPanels[paper.id];

                return (
                  <article
                    key={paper.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {paper.source}
                      </span>
                      {paper.year && (
                        <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-teal-50 text-teal-800">
                          {paper.year}
                        </span>
                      )}
                      {paper.isOpenAccess && (
                        <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Open access
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {paper.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">{paper.authors}</p>
                      <p className="text-xs font-semibold text-teal-800 mt-0.5 italic">
                        {paper.journal}
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl border border-slate-200/80 p-3.5">
                      {paper.abstract ? (
                        <>
                          <p
                            className={`text-xs text-slate-700 leading-relaxed ${
                              isAbsOpen ? '' : 'line-clamp-3'
                            }`}
                          >
                            {paper.abstract}
                          </p>
                          {paper.abstract.length > 220 && (
                            <button
                              onClick={() =>
                                setExpandedAbstracts((prev) => ({
                                  ...prev,
                                  [paper.id]: !prev[paper.id]
                                }))
                              }
                              className="mt-1.5 text-xs font-semibold text-teal-700 hover:underline"
                            >
                              {isAbsOpen ? 'Show less' : 'Read full abstract'}
                            </button>
                          )}
                        </>
                      ) : (
                        <p className="text-xs text-slate-400 italic">
                          Abstract not available from source.
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open article
                      </a>

                      <button
                        onClick={() => {
                          if (!user) {
                            onOpenAuth();
                            return;
                          }
                          onToggleSavePaper(paper);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                          isSaved
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-teal-500 hover:text-teal-700'
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" />
                        )}
                        {isSaved ? 'Saved' : 'Save'}
                      </button>

                      <button
                        onClick={() => handleAiPaperAction(paper, 'summarise')}
                        disabled={aiState?.loading}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 disabled:opacity-60 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Summarise
                      </button>

                      <button
                        onClick={() => handleAiPaperAction(paper, 'method')}
                        disabled={aiState?.loading}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200 disabled:opacity-60 transition-colors"
                      >
                        <Microscope className="w-3.5 h-3.5" />
                        Explain the method simply
                      </button>

                      <button
                        onClick={() => setCiteModalPaper(paper)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <Quote className="w-3.5 h-3.5" />
                        Cite
                      </button>
                    </div>

                    {aiState && (
                      <div className="mt-3 p-4 rounded-xl bg-teal-50/60 border border-teal-200 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-teal-800 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            {aiState.mode === 'summarise'
                              ? 'AI Student Summary'
                              : 'Method Explained Simply'}
                          </span>
                          <button
                            onClick={() =>
                              setAiPanels((prev) => {
                                const next = { ...prev };
                                delete next[paper.id];
                                return next;
                              })
                            }
                            className="text-slate-400 hover:text-slate-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {aiState.loading ? (
                          <div className="flex items-center gap-2 text-xs text-teal-800 py-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Analyzing title & abstract with Gemini AI...
                          </div>
                        ) : aiState.error ? (
                          <p className="text-xs text-rose-700">{aiState.error}</p>
                        ) : (
                          <div className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                            {aiState.text}
                          </div>
                        )}

                        <div className="pt-2 border-t border-teal-200/70 text-[11px] font-semibold text-amber-900 flex items-center gap-1.5">
                          <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>AI summary of the abstract only. Read the paper before citing it.</span>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}

              {hasMore && (
                <div className="text-center pt-2">
                  <button
                    onClick={() =>
                      fetchPapersBatch(activeQuery, epmcCursor, openAlexPage, true)
                    }
                    disabled={isLoadingMore}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 disabled:opacity-60 shadow-sm"
                  >
                    {isLoadingMore && <Loader2 className="w-4 h-4 animate-spin" />}
                    {isLoadingMore ? 'Loading more papers...' : 'Load more'}
                  </button>
                </div>
              )}
            </div>
          )}

          {citeModalPaper && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Quote className="w-5 h-5 text-teal-700" />
                    Cite Article
                  </h3>
                  <button
                    onClick={() => setCiteModalPaper(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {['apa', 'vancouver'].map((style) => {
                  const text = formatCitation(citeModalPaper, style);
                  const key = `modal_${style}`;
                  return (
                    <div
                      key={style}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
                          {style === 'apa' ? 'APA Style' : 'Vancouver Style'}
                        </span>
                        <button
                          onClick={() => handleCopy(text, key)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:border-teal-500 hover:text-teal-700"
                        >
                          {copiedId === key ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed select-all">{text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {libTab === 'gap' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Research Gap Check</h2>
              <p className="text-xs text-slate-600 mt-1">
                Check 10-year publication trends on Europe PMC, inspect recent review articles, and cross-check Google Patents & Shodhganga.
              </p>
            </div>

            <form onSubmit={handleGapAnalyze} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={gapTopic}
                onChange={(e) => setGapTopic(e.target.value)}
                placeholder="Enter your research topic (e.g., CRISPR drought tolerance rice)..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="submit"
                disabled={isCheckingGap}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                {isCheckingGap ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <BarChart3 className="w-4 h-4" />
                )}
                Analyze Topic
              </button>
            </form>

            {activeGapTopic && (
              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-500">
                  Cross-check "{activeGapTopic}":
                </span>
                <a
                  href={`https://patents.google.com/?q=${encodeURIComponent(activeGapTopic)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-teal-50 hover:text-teal-800 border border-slate-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Search Google Patents
                </a>
                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(
                    `site:shodhganga.inflibnet.ac.in ${activeGapTopic}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-teal-50 hover:text-teal-800 border border-slate-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Search Shodhganga Theses
                </a>
              </div>
            )}
          </div>

          {gapError && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>{gapError}</span>
            </div>
          )}

          {yearCounts.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Publications per Year (2017–2026) — Europe PMC
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Annual publication volume for "{activeGapTopic}"
              </p>

              <div className="grid grid-cols-10 gap-1.5 sm:gap-3 items-end h-52 pt-6">
                {yearCounts.map((item) => {
                  const pct = Math.max(4, Math.round((item.count / maxYearCount) * 100));
                  return (
                    <div key={item.year} className="flex flex-col items-center h-full justify-end">
                      <span className="text-[10px] sm:text-xs font-bold text-slate-700 mb-1">
                        {item.count >= 1000
                          ? `${(item.count / 1000).toFixed(1)}k`
                          : item.count}
                      </span>
                      <div
                        className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-teal-700 to-emerald-500 transition-all"
                        style={{ height: `${pct}%` }}
                        title={`${item.year}: ${item.count} publications`}
                      />
                      <span className="text-[10px] sm:text-xs font-semibold text-slate-500 mt-2">
                        {item.year}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeGapTopic && !isCheckingGap && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                5 Most Recent Review Articles
              </h3>
              {recentReviews.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No review articles found on Europe PMC for "{activeGapTopic}".
                </p>
              ) : (
                <div className="space-y-3">
                  {recentReviews.map((rev) => {
                    const isSaved = Boolean(savedPapers[rev.id]);
                    return (
                      <div
                        key={rev.id}
                        className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {rev.year && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-100 text-teal-800">
                                {rev.year}
                              </span>
                            )}
                            {rev.isOpenAccess && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                Open access
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-bold text-slate-900">{rev.title}</h4>
                          <p className="text-xs text-slate-600">
                            {rev.authors} • <span className="italic">{rev.journal}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={rev.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Open
                          </a>
                          <button
                            onClick={() => {
                              if (!user) {
                                onOpenAuth();
                                return;
                              }
                              onToggleSavePaper(rev);
                            }}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                              isSaved
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                : 'bg-white border-slate-300 text-slate-700 hover:border-teal-500'
                            }`}
                          >
                            {isSaved ? 'Saved' : 'Save'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">My gap in one sentence</h3>
            <form onSubmit={handleSaveGapSentence} className="space-y-3">
              <textarea
                rows={2}
                value={gapSentence}
                onChange={(e) => setGapSentence(e.target.value)}
                placeholder='e.g., "Few studies have evaluated native Indian rhizobacteria consortia for salinity tolerance in rainfed rice."'
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800"
              >
                {user ? 'Save Research Gap' : 'Log In to Save Gap'}
              </button>
            </form>

            {savedGaps.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Saved Research Gaps ({savedGaps.length})
                </div>
                {savedGaps.map((g) => (
                  <div
                    key={g.id}
                    className="p-3.5 rounded-xl bg-teal-50/50 border border-teal-200 flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-[11px] font-bold text-teal-800">
                        {g.topic} • <span className="font-normal text-slate-500">{g.date}</span>
                      </div>
                      <p className="text-sm text-slate-800 mt-0.5">{g.statement}</p>
                    </div>
                    <button
                      onClick={() => onDeleteResearchGap(g.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      aria-label="Delete research gap"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {libTab === 'journals' && (
        <div className="space-y-5">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span className="font-semibold">
                Check indexing, fees and review time on the journal site. Check legitimacy in DOAJ.
              </span>
            </div>
            <a
              href="https://doaj.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-amber-300 text-amber-900 hover:bg-amber-100 shrink-0 self-start"
            >
              Visit DOAJ <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={journalSearch}
                onChange={(e) => setJournalSearch(e.target.value)}
                placeholder="Filter journals by name, publisher, or scope..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div className="flex items-center gap-2">
              {['All', 'Open Access', 'Hybrid'].map((type) => (
                <button
                  key={type}
                  onClick={() => setJournalAccessFilter(type)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    journalAccessFilter === type
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredJournals.map((j) => (
              <div
                key={j.name}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{j.name}</h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                        j.accessType === 'Open Access'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {j.accessType}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-teal-800 mt-1">{j.publisher}</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{j.scope}</p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <a
                    href={j.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 hover:underline"
                  >
                    Visit Official Journal Website <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {libTab === 'theses' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Indian PhD Theses — Shodhganga</h2>
                <span className="text-xs font-semibold text-teal-700">INFLIBNET Centre, India</span>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Shodhganga is India’s national digital repository of electronic theses and dissertations maintained by the INFLIBNET Centre. It provides free, open-access visibility to PhD theses submitted across Indian universities, making it an essential resource for literature reviews and methodology checks.
            </p>

            <form onSubmit={handleShodhgangaSearch} className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <input
                type="text"
                value={thesisTopic}
                onChange={(e) => setThesisTopic(e.target.value)}
                placeholder="Enter a topic (e.g., cellulase production Aspergillus)..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800"
              >
                <ExternalLink className="w-4 h-4" />
                Search Shodhganga
              </button>
            </form>
            <p className="text-[11px] text-slate-500">
              Opens Google in a new tab with <code className="bg-slate-100 px-1.5 py-0.5 rounded">site:shodhganga.inflibnet.ac.in</code>
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              How to Read a PhD Thesis Efficiently (3-Step Guide)
            </h3>
            <div className="space-y-3">
              {[
                {
                  step: '1',
                  title: 'Read the abstract and conclusion first',
                  desc: 'Quickly confirm whether the thesis answers a question relevant to your project and see what the researcher actually achieved.'
                },
                {
                  step: '2',
                  title: 'Then read the future scope',
                  desc: 'Look at the final chapter for unresolved limitations and recommended next experiments—these are goldmines for finding your own research gap.'
                },
                {
                  step: '3',
                  title: 'Then check the reference list',
                  desc: 'Trace the foundational papers, standard protocols, and Indian field studies cited by the author to build your own reading shelf.'
                }
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5"
                >
                  <span className="w-7 h-7 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {libTab === 'shelf' && (
        <div className="space-y-5">
          {!user ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
              <Bookmark className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">Log in to access My Shelf</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Save papers from Europe PMC & OpenAlex, keep personal reading notes, add manual references, and copy formatted APA or Vancouver bibliographies.
              </p>
              <button
                onClick={onOpenAuth}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800"
              >
                Log In / Demo Student Login
              </button>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={shelfCiteStyle}
                    onChange={(e) => setShelfCiteStyle(e.target.value)}
                    className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    <option value="apa">APA Style</option>
                    <option value="vancouver">Vancouver Style</option>
                  </select>

                  <button
                    disabled={savedPapersList.length === 0}
                    onClick={() => {
                      const allText = savedPapersList
                        .map((p, idx) =>
                          shelfCiteStyle === 'vancouver'
                            ? `${idx + 1}. ${formatCitation(p, 'vancouver')}`
                            : formatCitation(p, 'apa')
                        )
                        .join('\n\n');
                      handleCopy(allText, 'copy_all_refs');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-50"
                  >
                    {copiedId === 'copy_all_refs' ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied all references!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy all references
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={() => setShowManualForm((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200"
                >
                  <Plus className="w-4 h-4" />
                  {showManualForm ? 'Close form' : 'Add paper manually'}
                </button>
              </div>

              {showManualForm && (
                <form
                  onSubmit={handleManualSubmit}
                  className="bg-white rounded-2xl border border-teal-200 p-5 shadow-sm space-y-4"
                >
                  <h3 className="text-sm font-bold text-slate-900">Add a Paper Manually</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Title *
                      </label>
                      <input
                        type="text"
                        value={manualTitle}
                        onChange={(e) => setManualTitle(e.target.value)}
                        placeholder="Paper title"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Authors
                      </label>
                      <input
                        type="text"
                        value={manualAuthors}
                        onChange={(e) => setManualAuthors(e.target.value)}
                        placeholder="e.g., Sharma A, Nair P"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Journal
                      </label>
                      <input
                        type="text"
                        value={manualJournal}
                        onChange={(e) => setManualJournal(e.target.value)}
                        placeholder="e.g., Current Science"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Year
                      </label>
                      <input
                        type="number"
                        value={manualYear}
                        onChange={(e) => setManualYear(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Link (DOI or URL)
                      </label>
                      <input
                        type="text"
                        value={manualLink}
                        onChange={(e) => setManualLink(e.target.value)}
                        placeholder="https://doi.org/..."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  {manualError && <p className="text-xs text-rose-600">{manualError}</p>}
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white hover:bg-teal-800"
                  >
                    Save to My Shelf
                  </button>
                </form>
              )}

              {savedPapersList.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                  <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-700">Your shelf is empty.</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Save papers from "Find Papers" or "Research Gap Check", or add one manually above.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedPapersList.map((paper) => {
                    const apaText = formatCitation(paper, 'apa');
                    const vanText = formatCitation(paper, 'vancouver');
                    return (
                      <div
                        key={paper.id}
                        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div>
                            <h3 className="text-base font-bold text-slate-900">{paper.title}</h3>
                            <p className="text-xs text-slate-600 mt-1">
                              {paper.authors} • <span className="italic">{paper.journal}</span> ({paper.year || 'n.d.'})
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {paper.url && (
                              <a
                                href={paper.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-50 text-teal-800 hover:bg-teal-100"
                              >
                                <ExternalLink className="w-3.5 h-3.5" /> Open
                              </a>
                            )}
                            <button
                              onClick={() => onToggleSavePaper(paper)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remove
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            My Notes
                          </label>
                          <textarea
                            rows={2}
                            value={paper.note || ''}
                            onChange={(e) => onUpdatePaperNote(paper.id, e.target.value)}
                            placeholder="Jot down key findings, methods to replicate, or relevance to your thesis..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                          {[
                            { style: 'APA', text: apaText, key: `shelf_apa_${paper.id}` },
                            { style: 'Vancouver', text: vanText, key: `shelf_van_${paper.id}` }
                          ].map((c) => (
                            <div
                              key={c.key}
                              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold uppercase text-teal-800">
                                  {c.style}
                                </span>
                                <button
                                  onClick={() => handleCopy(c.text, c.key)}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-teal-700"
                                >
                                  {copiedId === c.key ? (
                                    <>
                                      <Check className="w-3 h-3 text-emerald-600" /> Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" /> Copy
                                    </>
                                  )}
                                </button>
                              </div>
                              <p className="text-[11px] text-slate-600 leading-relaxed">{c.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </main>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [learnTab, setLearnTab] = useState('lessons');
  const [calcTab, setCalcTab] = useState('molarity');
  const [billingCycle, setBillingCycle] = useState('yearly');

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [showPwaModal, setShowPwaModal] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('biopath_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Student');
  const [targetExam, setTargetExam] = useState('GATE-BT');
  const [authError, setAuthError] = useState('');

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = localStorage.getItem('biopath_completed_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedLessonId, setSelectedLessonId] = useState(LESSONS_DATA[0].id);

  const [examFilter, setExamFilter] = useState('All');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return parseInt(localStorage.getItem('biopath_best_score') || '0', 10);
    } catch {
      return 0;
    }
  });

  const [savedProtocols, setSavedProtocols] = useState({});
  const [savedPapers, setSavedPapers] = useState({});
  const [savedGaps, setSavedGaps] = useState([]);

  useEffect(() => {
    if (!user?.email) {
      setSavedProtocols({});
      setSavedPapers({});
      setSavedGaps([]);
      return;
    }
    try {
      const raw = localStorage.getItem(`biopath_saved_protocols_${user.email}`);
      setSavedProtocols(raw ? JSON.parse(raw) : {});
    } catch {
      setSavedProtocols({});
    }
    try {
      const rawPapers = localStorage.getItem(`biopath_saved_papers_${user.email}`);
      setSavedPapers(rawPapers ? JSON.parse(rawPapers) : {});
    } catch {
      setSavedPapers({});
    }
    try {
      const rawGaps = localStorage.getItem(`biopath_saved_gaps_${user.email}`);
      setSavedGaps(rawGaps ? JSON.parse(rawGaps) : []);
    } catch {
      setSavedGaps([]);
    }
  }, [user?.email]);

  const handleToggleSavePaper = (paper) => {
    if (!user?.email) return;
    setSavedPapers((prev) => {
      const next = { ...prev };
      if (next[paper.id]) {
        delete next[paper.id];
      } else {
        next[paper.id] = { ...paper, note: '' };
      }
      try {
        localStorage.setItem(`biopath_saved_papers_${user.email}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleUpdatePaperNote = (paperId, noteText) => {
    if (!user?.email) return;
    setSavedPapers((prev) => {
      if (!prev[paperId]) return prev;
      const next = { ...prev, [paperId]: { ...prev[paperId], note: noteText } };
      try {
        localStorage.setItem(`biopath_saved_papers_${user.email}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleAddManualPaper = (paper) => {
    if (!user?.email) return;
    setSavedPapers((prev) => {
      const next = { ...prev, [paper.id]: paper };
      try {
        localStorage.setItem(`biopath_saved_papers_${user.email}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleAddResearchGap = (gapObj) => {
    if (!user?.email) return;
    setSavedGaps((prev) => {
      const next = [gapObj, ...prev];
      try {
        localStorage.setItem(`biopath_saved_gaps_${user.email}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleDeleteResearchGap = (gapId) => {
    if (!user?.email) return;
    setSavedGaps((prev) => {
      const next = prev.filter((g) => g.id !== gapId);
      try {
        localStorage.setItem(`biopath_saved_gaps_${user.email}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleToggleSaveProtocol = (protocolId) => {
    if (!user?.email) return;
    setSavedProtocols((prev) => {
      const next = { ...prev };
      if (next[protocolId]) {
        delete next[protocolId];
      } else {
        next[protocolId] = { savedAt: new Date().toISOString(), note: '' };
      }
      try {
        localStorage.setItem(`biopath_saved_protocols_${user.email}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleUpdateProtocolNote = (protocolId, noteText) => {
    if (!user?.email) return;
    setSavedProtocols((prev) => {
      const next = {
        ...prev,
        [protocolId]: { ...(prev[protocolId] || { savedAt: new Date().toISOString() }), note: noteText }
      };
      try {
        localStorage.setItem(`biopath_saved_protocols_${user.email}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  useEffect(() => {
    try {
      if (user) localStorage.setItem('biopath_user', JSON.stringify(user));
      else localStorage.removeItem('biopath_user');
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('biopath_completed_lessons', JSON.stringify(completedLessons));
    } catch {}
  }, [completedLessons]);

  useEffect(() => {
    try {
      localStorage.setItem('biopath_best_score', String(bestScore));
    } catch {}
  }, [bestScore]);

  useEffect(() => {
    if (!timerEnabled || quizFinished || activePage !== 'learn' || learnTab !== 'practice') return;
    const interval = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [timerEnabled, quizFinished, activePage, learnTab]);

  const filteredQuestions = useMemo(() => {
    if (examFilter === 'All') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.exam === examFilter);
  }, [examFilter]);

  const currentQuestion = filteredQuestions[currentQIndex] || filteredQuestions[0];

  const handleExamFilterChange = (filter) => {
    setExamFilter(filter);
    setCurrentQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    setSecondsElapsed(0);
  };

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < filteredQuestions.length) {
      setCurrentQIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      const pct = Math.round((quizScore / filteredQuestions.length) * 100);
      if (pct > bestScore) setBestScore(pct);
    }
  };

  const handleRetryQuiz = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    setSecondsElapsed(0);
  };

  const toggleLessonComplete = (id) => {
    setCompletedLessons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    if (!email.trim() || !password.trim()) {
      setAuthError('Please enter both email and password.');
      return;
    }
    const newUser = {
      name: authMode === 'signup' && fullName.trim() ? fullName.trim() : email.split('@')[0],
      email: email.trim(),
      role: authMode === 'signup' ? role : 'Student',
      targetExam: authMode === 'signup' ? targetExam : 'GATE-BT',
      plan: 'Free'
    };
    setUser(newUser);
    setShowAuthModal(false);
    setEmail('');
    setPassword('');
    setFullName('');
  };

  const handleDemoLogin = () => {
    setUser({
      name: 'Aarav Sharma',
      email: 'aarav.biotech@iitb.ac.in',
      role: 'Student',
      targetExam: 'GATE-BT',
      plan: 'Free'
    });
    setShowAuthModal(false);
  };

  const handleGoogleLogin = () => {
    setUser({
      name: 'Priya Nair',
      email: 'priya.nair@gmail.com',
      role: 'Researcher',
      targetExam: 'CSIR-NET',
      plan: 'Free'
    });
    setShowAuthModal(false);
  };

  const togglePlanPreview = () => {
    if (!user) return;
    setUser({ ...user, plan: user.plan === 'Free' ? 'Pro' : 'Free' });
  };

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const selectedLesson = LESSONS_DATA.find((l) => l.id === selectedLessonId) || LESSONS_DATA[0];
  const progressPercent = Math.round((completedLessons.length / LESSONS_DATA.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20 md:pb-0">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <Dna className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-lg font-extrabold tracking-tight text-slate-900 block leading-none">
                Bio<span className="text-teal-700">Path</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                India Biotech Hub
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'learn', label: 'Learn', icon: BookOpen },
              { id: 'lab', label: 'Lab', icon: FlaskConical },
              { id: 'library', label: 'Library', icon: Library },
              { id: 'calculators', label: 'Calculators', icon: Calculator },
              { id: 'roadmap', label: 'Roadmap', icon: Layers }
            ].map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-teal-50 text-teal-800 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowPwaModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-teal-700" />
              Install App
            </button>

            {user ? (
              <button
                onClick={() => navigateTo('profile')}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 hover:bg-teal-100 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-semibold text-teal-900 max-w-[90px] truncate">
                  {user.name.split(' ')[0]}
                </span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    user.plan === 'Pro'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-white text-teal-700'
                  }`}
                >
                  {user.plan}
                </span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setAuthMode('signin');
                  setShowAuthModal(true);
                }}
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 shadow-sm transition-colors"
              >
                Log In
              </button>
            )}
          </div>
        </div>
      </header>

      {activePage === 'home' && (
        <main>
          <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200 mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Built for Biotechnology Students, Teachers & Researchers in India
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Your All-in-One Biotechnology Companion — From Exam Prep to Wet Lab.
                </h1>
                <p className="mt-4 text-base sm:text-lg text-teal-100 leading-relaxed max-w-2xl">
                  Master GATE-BT, CSIR-NET & IIT JAM-BT concepts, run benchtop molarity & primer
                  calculations, troubleshoot lab protocols, and search PubMed/OpenAlex & Shodhganga
                  in one installable PWA.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigateTo('learn')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-white text-teal-900 hover:bg-teal-50 shadow-md transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Start Learning
                  </button>
                  <button
                    onClick={() => navigateTo('lab')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-teal-700/80 text-white border border-teal-500/50 hover:bg-teal-700 transition-colors"
                  >
                    <FlaskConical className="w-4 h-4" />
                    Open Lab Hub
                  </button>
                  <button
                    onClick={() => navigateTo('library')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-emerald-600/80 text-white border border-emerald-400/40 hover:bg-emerald-600 transition-colors"
                  >
                    <Library className="w-4 h-4" />
                    Research Library
                  </button>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'Core Concept Lessons', value: `${LESSONS_DATA.length} Modules` },
                  { label: 'Exam Practice Bank', value: `${QUIZ_QUESTIONS.length} Questions` },
                  { label: 'Lab Equipment & SOPs', value: `${EQUIPMENT_DATA.length} + ${PROTOCOLS_DATA.length}` },
                  { label: 'Live Paper APIs', value: 'EPMC + OpenAlex' }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4"
                  >
                    <div className="text-xl sm:text-2xl font-extrabold text-white">{stat.value}</div>
                    <div className="text-xs text-teal-200 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Live Modules
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                  Everything You Need Today
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  id: 'learn',
                  title: 'Learn & Exam Prep',
                  badge: 'Phase 1',
                  icon: BookOpen,
                  desc: 'Concept lessons with formulas & tips plus GATE-BT, CSIR-NET, and JAM-BT practice quizzes.'
                },
                {
                  id: 'calculators',
                  title: 'Wet-Lab Calculators',
                  badge: 'Phase 1',
                  icon: Calculator,
                  desc: 'Benchtop Molarity, C1V1 = C2V2 Dilution, and Primer Tm & Quality calculators.'
                },
                {
                  id: 'lab',
                  title: 'Lab Equipment & AI',
                  badge: 'Phase 2',
                  icon: FlaskConical,
                  desc: '10 equipment SOPs, 5 wet-lab protocols with personal notes, and Gemini AI lab troubleshooter.'
                },
                {
                  id: 'library',
                  title: 'Research Library',
                  badge: 'Phase 3',
                  icon: Library,
                  desc: 'Europe PMC & OpenAlex search, AI abstract summaries, Gap Check, Journals, Shodhganga & My Shelf.'
                }
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    onClick={() => navigateTo(card.id)}
                    className="text-left bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-teal-400 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-700 group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {card.badge}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-800">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{card.desc}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-teal-700">
                      Open Module <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
              <div className="text-center max-w-xl mx-auto mb-8">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Student-Friendly Plans
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Core learning, calculators, and open literature search stay free forever.
                </p>
                <div className="inline-flex p-1 rounded-xl bg-slate-100 mt-4">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
                      billingCycle === 'monthly'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('yearly')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
                      billingCycle === 'yearly'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    Yearly (Save 44%)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-900">BioPath Free</div>
                    <div className="text-3xl font-extrabold text-slate-900 mt-2">
                      ₹0 <span className="text-xs font-normal text-slate-500">/ forever</span>
                    </div>
                    <ul className="mt-4 space-y-2 text-xs text-slate-600">
                      {[
                        'All concept lessons & exam practice quizzes',
                        'Molarity, Dilution & Primer Tm calculators',
                        'Lab equipment library & standard protocols',
                        'Europe PMC, OpenAlex & Shodhganga search'
                      ].map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-teal-600 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      if (!user) {
                        setAuthMode('signup');
                        setShowAuthModal(true);
                      } else {
                        navigateTo('learn');
                      }
                    }}
                    className="mt-6 w-full py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200"
                  >
                    {user ? 'Continue Learning' : 'Get Started Free'}
                  </button>
                </div>

                <div className="rounded-2xl border-2 border-teal-600 bg-teal-50/40 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-teal-900">BioPath Pro</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-700 text-white">
                        MOST POPULAR
                      </span>
                    </div>
                    <div className="text-3xl font-extrabold text-slate-900 mt-2">
                      {billingCycle === 'monthly' ? '₹299' : '₹1,999'}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        / {billingCycle === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2 text-xs text-slate-700">
                      {[
                        'Unlimited AI Lab Troubleshooter & Paper Summaries',
                        'Full-length mock tests for GATE-BT & CSIR-NET',
                        'Unlimited cloud shelf, notes & citation exports',
                        'Priority PhD, fellowship & internship alerts'
                      ].map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => {
                      if (!user) {
                        setAuthMode('signup');
                        setShowAuthModal(true);
                      } else {
                        navigateTo('profile');
                      }
                    }}
                    className="mt-6 w-full py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800"
                  >
                    {user ? 'Manage Plan in Profile' : 'Start Free Trial'}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {activePage === 'learn' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Learn & Exam Practice
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                High-yield biotechnology lessons and GATE-BT / CSIR-NET / IIT JAM-BT practice questions.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-slate-200/80 self-start">
              <button
                onClick={() => setLearnTab('lessons')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  learnTab === 'lessons'
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Concept Lessons ({completedLessons.length}/{LESSONS_DATA.length})
              </button>
              <button
                onClick={() => setLearnTab('practice')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  learnTab === 'practice'
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Award className="w-4 h-4" />
                Exam Practice
              </button>
            </div>
          </div>

          {learnTab === 'lessons' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <aside className="lg:col-span-4 space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
                    <span>Overall Progress</span>
                    <span className="text-teal-700">{progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-teal-600 rounded-full transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  {LESSONS_DATA.map((lesson) => {
                    const isDone = completedLessons.includes(lesson.id);
                    const isActive = selectedLesson.id === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all ${
                          isActive
                            ? 'bg-teal-50/70 border-teal-500 shadow-sm'
                            : 'bg-white border-slate-200 hover:border-teal-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                            {lesson.category}
                          </span>
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 mt-1">{lesson.title}</h3>
                        <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-500">
                          <Clock className="w-3.5 h-3.5" /> {lesson.readTime}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {selectedLesson.examTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {selectedLesson.title}
                    </h2>
                  </div>

                  <button
                    onClick={() => toggleLessonComplete(selectedLesson.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      completedLessons.includes(selectedLesson.id)
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-white border-slate-300 text-slate-700 hover:border-teal-500'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {completedLessons.includes(selectedLesson.id)
                      ? 'Completed'
                      : 'Mark as Complete'}
                  </button>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{selectedLesson.summary}</p>

                <div className="space-y-5">
                  {selectedLesson.sections.map((sec) => (
                    <div key={sec.heading} className="space-y-1.5">
                      <h3 className="text-base font-bold text-slate-900">{sec.heading}</h3>
                      <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                        {sec.content}
                      </p>
                    </div>
                  ))}
                </div>

                {selectedLesson.formulas && selectedLesson.formulas.length > 0 && (
                  <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Key Formulas & Rules
                    </h4>
                    <div className="space-y-2">
                      {selectedLesson.formulas.map((f) => (
                        <div
                          key={f.label}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                        >
                          <span className="font-semibold text-slate-700">{f.label}</span>
                          <span className="font-mono font-bold text-teal-800">{f.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      Indian Exam Tip
                    </div>
                    <p className="text-sm text-amber-950 mt-0.5 leading-relaxed">
                      {selectedLesson.examTip}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          )}

          {learnTab === 'practice' && (
            <div className="max-w-3xl mx-auto space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {['All', 'GATE-BT', 'CSIR-NET', 'JAM-BT'].map((exam) => (
                    <button
                      key={exam}
                      onClick={() => handleExamFilterChange(exam)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        examFilter === exam
                          ? 'bg-teal-700 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {exam}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTimerEnabled((t) => !t)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                      timerEnabled
                        ? 'bg-teal-50 border-teal-300 text-teal-800'
                        : 'bg-white border-slate-300 text-slate-600'
                    }`}
                  >
                    {timerEnabled ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {timerEnabled ? formatTimer(secondsElapsed) : 'Timer Off'}
                  </button>
                </div>
              </div>

              {quizFinished ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
                  <Award className="w-12 h-12 text-teal-700 mx-auto" />
                  <h2 className="text-2xl font-extrabold text-slate-900">Practice Complete!</h2>
                  <p className="text-sm text-slate-600">
                    You scored{' '}
                    <strong className="text-teal-800">
                      {quizScore} / {filteredQuestions.length}
                    </strong>{' '}
                    ({Math.round((quizScore / filteredQuestions.length) * 100)}%)
                    {timerEnabled && ` in ${formatTimer(secondsElapsed)}`}.
                  </p>
                  <button
                    onClick={handleRetryQuiz}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retry Practice Set
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>
                      Question {currentQIndex + 1} of {filteredQuestions.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800">
                        {currentQuestion.exam}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {currentQuestion.topic}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {currentQuestion.question}
                  </h3>

                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isAnswered = selectedOption !== null;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const isSelected = idx === selectedOption;

                      let btnStyle =
                        'bg-white border-slate-200 text-slate-800 hover:border-teal-400 hover:bg-teal-50/30';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                        } else {
                          btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(idx)}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="space-y-4 pt-2">
                      <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs sm:text-sm text-slate-800">
                        <span className="font-bold text-teal-900 block mb-1">Explanation:</span>
                        {currentQuestion.explanation}
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={handleNextQuestion}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800"
                        >
                          {currentQIndex + 1 < filteredQuestions.length
                            ? 'Next Question'
                            : 'Finish Quiz'}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {activePage === 'lab' && (
        <LabPage
          user={user}
          savedProtocols={savedProtocols}
          onToggleSaveProtocol={handleToggleSaveProtocol}
          onUpdateProtocolNote={handleUpdateProtocolNote}
          onOpenAuth={() => {
            setAuthMode('signin');
            setShowAuthModal(true);
          }}
        />
      )}

      {activePage === 'library' && (
        <LibraryPage
          user={user}
          savedPapers={savedPapers}
          onToggleSavePaper={handleToggleSavePaper}
          onUpdatePaperNote={handleUpdatePaperNote}
          onAddManualPaper={handleAddManualPaper}
          savedGaps={savedGaps}
          onAddResearchGap={handleAddResearchGap}
          onDeleteResearchGap={handleDeleteResearchGap}
          onOpenAuth={() => {
            setAuthMode('signin');
            setShowAuthModal(true);
          }}
        />
      )}

      {activePage === 'calculators' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Wet-Lab Calculators</h1>
            <p className="text-sm text-slate-600 mt-1">
              Fast, accurate benchtop calculators designed for molecular biology and biochemistry labs.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex border-b border-slate-200 overflow-x-auto">
              {[
                { id: 'molarity', label: 'Molarity Calculator', icon: Beaker },
                { id: 'dilution', label: 'Dilution (C1V1 = C2V2)', icon: FlaskConical },
                { id: 'primer', label: 'Primer Tm & Quality', icon: Dna }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = calcTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setCalcTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                      active
                        ? 'border-teal-700 text-teal-800 bg-teal-50/40'
                        : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-7">
              {calcTab === 'molarity' && <MolarityCalculator />}
              {calcTab === 'dilution' && <DilutionCalculator />}
              {calcTab === 'primer' && <PrimerTmCalculator />}
            </div>
          </div>
        </main>
      )}

      {activePage === 'roadmap' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              BioPath Architecture
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
              Product Roadmap
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              Phase 1–3 are live right now. Here is what we are building next with Next.js, Supabase,
              and Gemini AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROADMAP_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                      <Lock className="w-3 h-3" /> {mod.phase}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{mod.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{mod.desc}</p>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {activePage === 'profile' && (
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {!user ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
              <User className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h2 className="text-xl font-bold text-slate-900">Sign in to view your Profile</h2>
              <p className="text-sm text-slate-600 mt-1 mb-5">
                Sync your GATE-BT / CSIR-NET progress, quiz scores, and saved protocols.
              </p>
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800"
              >
                Log In / Sign Up
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white text-2xl font-bold flex items-center justify-center">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-slate-900">{user.name}</h1>
                      <p className="text-sm text-slate-500">{user.email}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-700">
                          {user.role}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-teal-50 text-teal-800">
                          Target: {user.targetExam}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setUser(null);
                      navigateTo('home');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 self-start"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>

                <div className="py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Current Plan:{' '}
                      <span className={user.plan === 'Pro' ? 'text-amber-600' : 'text-teal-700'}>
                        BioPath {user.plan}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Toggle to preview Free vs. Pro tier badges.
                    </p>
                  </div>
                  <button
                    onClick={togglePlanPreview}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 self-start"
                  >
                    Switch to {user.plan === 'Free' ? 'Pro' : 'Free'} Preview
                  </button>
                </div>

                <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs font-semibold text-slate-500">Lessons Completed</div>
                    <div className="text-2xl font-extrabold text-teal-700 mt-1">
                      {completedLessons.length} / {LESSONS_DATA.length}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-xs font-semibold text-slate-500">Best Exam Quiz Score</div>
                    <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                      {bestScore}%
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-bold text-slate-900">
                      Saved Lab Protocols ({Object.keys(savedProtocols).length})
                    </h2>
                    <button
                      onClick={() => navigateTo('lab')}
                      className="text-xs font-semibold text-teal-700 hover:underline"
                    >
                      Open Lab →
                    </button>
                  </div>
                  {Object.keys(savedProtocols).length === 0 ? (
                    <p className="text-xs text-slate-500">
                      No protocols saved yet. Visit the Lab → Protocols tab to bookmark protocols and add benchtop notes.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {Object.entries(savedProtocols).map(([pid, entry]) => {
                        const proto = PROTOCOLS_DATA.find((p) => p.id === pid);
                        if (!proto) return null;
                        return (
                          <div
                            key={pid}
                            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200"
                          >
                            <div className="text-sm font-bold text-slate-900">{proto.title}</div>
                            {entry.note ? (
                              <p className="text-xs text-slate-600 mt-1">Note: {entry.note}</p>
                            ) : (
                              <p className="text-xs text-slate-400 mt-1 italic">No personal note added.</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-1 py-1.5 flex items-center justify-around">
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'learn', label: 'Learn', icon: BookOpen },
          { id: 'lab', label: 'Lab', icon: FlaskConical },
          { id: 'library', label: 'Library', icon: Library },
          { id: 'calculators', label: 'Calc', icon: Calculator },
          { id: 'profile', label: 'Profile', icon: User }
        ].map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl text-[10px] font-semibold transition-colors ${
                active ? 'text-teal-700 bg-teal-50' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center">
                <Dna className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-900">BioPath Account</span>
            </div>

            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 mb-5">
              <button
                onClick={() => setAuthMode('signin')}
                className={`py-2 rounded-lg text-xs font-semibold ${
                  authMode === 'signin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setAuthMode('signup')}
                className={`py-2 rounded-lg text-xs font-semibold ${
                  authMode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Create Account
              </button>
            </div>

            <div className="space-y-2.5 mb-5">
              <button
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <GoogleIcon />
                Continue with Google
              </button>
              <button
                onClick={handleDemoLogin}
                className="w-full py-2 px-4 rounded-xl bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-800 hover:bg-teal-100 transition-colors"
              >
                1-Click Demo Student Login (Aarav • GATE-BT)
              </button>
            </div>

            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <span className="relative bg-white px-3 text-xs text-slate-400">or with email</span>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Verma"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.ac.in"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              {authMode === 'signup' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Role</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
                    >
                      <option value="Student">Student</option>
                      <option value="Teacher">Teacher</option>
                      <option value="Researcher">Researcher</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Target Exam
                    </label>
                    <select
                      value={targetExam}
                      onChange={(e) => setTargetExam(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
                    >
                      <option value="GATE-BT">GATE-BT</option>
                      <option value="CSIR-NET">CSIR-NET</option>
                      <option value="IIT JAM-BT">IIT JAM-BT</option>
                      <option value="General Biotech">General Biotech</option>
                    </select>
                  </div>
                </div>
              )}

              {authError && <p className="text-xs text-rose-600">{authError}</p>}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-colors"
              >
                {authMode === 'signin' ? 'Sign In' : 'Create Free Account'}
              </button>
            </form>
          </div>
        </div>
      )}

      {showPwaModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl relative">
            <button
              onClick={() => setShowPwaModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
              <Download className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Install BioPath as an App (PWA)</h3>
            <p className="text-xs text-slate-600 mt-1">
              Get instant, offline-ready access to lab calculators and exam notes right from your home screen.
            </p>

            <div className="mt-5 space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Android (Chrome)</strong>
                Tap the three-dot menu (⋮) in the top right and select <strong>"Install app"</strong> or{' '}
                <strong>"Add to Home screen"</strong>.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">iPhone / iPad (Safari)</strong>
                Tap the <strong>Share</strong> icon at the bottom, scroll down, and tap{' '}
                <strong>"Add to Home Screen"</strong>.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Desktop (Chrome / Edge)</strong>
                Click the <strong>Install icon</strong> in the right side of your browser address bar.
              </div>
            </div>

            <button
              onClick={() => setShowPwaModal(false)}
              className="mt-5 w-full py-2.5 rounded-xl text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}