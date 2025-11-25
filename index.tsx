import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA TYPES ---
interface Item {
    term: string;
    definition: string;
}

interface Section {
    heading: string;
    description: string;
    items: Item[];
    video?: string;
}

interface Chapter {
    title: string;
    shortTitle: string;
    description: string;
    sections: Section[];
}

interface TeamMember {
    name: string;
    isLeader: boolean;
}

// --- DATA CONSTANTS ---
const chapters: Chapter[] = [
  {
    title: "Chapter 1: The Molecular Armory",
    shortTitle: "Chapter 1",
    description: "Mechanisms of Antibiotic Action and Bacterial Resistance",
    sections: [
        {
            heading: "Mechanisms of Antibiotic Action",
            description: "A classification of antimicrobial agents based on their mode of action against bacteria.",
            items: [
                { term: "Inhibition of Cell Wall Synthesis", definition: "Agents like Beta-lactams (Penicillin) and Glycopeptides (Vancomycin) disrupt the formation of the bacterial cell wall, leading to cell lysis." },
                { term: "Inhibition of Protein Synthesis", definition: "Aminoglycosides, Tetracyclines, and Macrolides target bacterial ribosomes (30S or 50S subunits) to prevent protein production." },
                { term: "Inhibition of Nucleic Acid Synthesis", definition: "Quinolones and Rifamycins interfere with DNA replication and transcription, halting bacterial growth." },
                { term: "Antimetabolites", definition: "Sulfonamides & Trimethoprim block essential metabolic pathways, specifically folate synthesis, which is crucial for bacterial survival." },
                { term: "Disruption of Cell Membrane", definition: "Polymyxins act as detergents, destroying the integrity of the bacterial cell membrane." },
            ]
        },
        {
            heading: "Biochemical Mechanisms of Resistance",
            description: "The strategies bacteria employ to counter the effects of antibiotics.",
            items: [
                { term: "Enzymatic Inactivation", definition: "Bacteria produce enzymes, such as beta-lactamases, that chemically modify or destroy the antibiotic molecule." },
                { term: "Target Site Modification", definition: "Alterations in the bacterial components that antibiotics target (e.g., PBPs in MRSA) reduce the drug's binding affinity." },
                { term: "Efflux Pumps", definition: "Bacteria use membrane pumps to actively transport antibiotics out of the cell before they can reach their target." },
                { term: "Reduced Permeability", definition: "Changes in the bacterial cell wall, such as the loss of porin channels, prevent antibiotics from entering the cell." },
            ]
        },
        {
            heading: "Genetic Foundations of Resistance",
            description: "How resistance traits are acquired and spread among bacterial populations.",
            items: [
                { term: "Plasmids", definition: "Extrachromosomal DNA that can carry multiple resistance genes and be transferred between bacteria via conjugation." },
                { term: "Transposons & Integrons", definition: "'Jumping genes' and gene-cassette systems that facilitate the movement and assembly of resistance genes." },
                { term: "Bacteriophages (Transduction)", definition: "Viruses that infect bacteria can transfer resistance genes from one bacterium to another." },
            ]
        }
    ]
  },
  {
    title: "Chapter 2: The Evolutionary Drivers",
    shortTitle: "Chapter 2",
    description: "Selective Pressure and the Epidemiology of Resistance",
    sections: [
        {
            heading: "Natural Selection in Microbial Populations",
            description: "The Darwinian principles that fuel the rise of resistant bacteria.",
            items: [
                { term: "Sub-MIC Exposure", definition: "Sub-therapeutic antibiotic concentrations create a powerful selective pressure that favors the growth of resistant mutants." },
                { term: "Fitness Cost & Compensatory Evolution", definition: "While resistance mutations can sometimes reduce bacterial fitness, secondary mutations can compensate, stabilizing the resistant trait in the population." },
            ]
        },
        {
            heading: "Human Activities as a Primary Driver",
            description: "The anthropogenic factors that amplify the development and spread of resistance.",
            items: [
                { term: "Clinical Misuse", definition: "Includes inappropriate prescribing, incorrect dosages, and non-adherence to treatment regimens." },
                { term: "Agricultural Overuse", definition: "The use of antibiotics in livestock for growth promotion and disease prevention contributes to a large environmental reservoir of resistance genes." },
            ]
        },
        {
            heading: "Global Surveillance & ESKAPE Pathogens",
            description: "Tracking resistance worldwide and focusing on the most critical threats.",
            items: [
                { term: "WHO GLASS", definition: "The Global Antimicrobial Resistance and Use Surveillance System monitors global resistance rates to inform public health strategies." },
                { term: "ESKAPE Pathogens", definition: "A group of six bacterial species (Enterococcus faecium, Staphylococcus aureus, Klebsiella pneumoniae, Acinetobacter baumannii, Pseudomonas aeruginosa, and Enterobacter species) known for their capacity to 'escape' the action of common antibiotics." }
            ]
        }
    ]
  },
    {
    title: "Chapter 3: The Clinical & Socioeconomic Burden",
    shortTitle: "Chapter 3",
    description: "Understanding the profound impact of antibiotic resistance on patients, healthcare systems, and the global economy.",
    sections: [
        {
            heading: "Impact on Morbidity and Mortality",
            description: "The direct human cost of untreatable infections.",
            items: [
                { term: "Attributable Mortality", definition: "Data shows significantly higher death rates in patients with resistant infections compared to those with susceptible ones." },
                { term: "Increased Morbidity", definition: "Resistance leads to higher rates of treatment failure, sepsis, ICU admission, and prolonged hospital stays." },
            ]
        },
        {
            heading: "Economic Ramifications",
            description: "The financial strain placed on healthcare and the global economy.",
            items: [
                { term: "Direct Healthcare Costs", definition: "Costs soar due to longer hospitalizations, more expensive second-line drugs (e.g., Carbapenems, Linezolid), and extensive diagnostic testing." },
                { term: "Indirect & Macroeconomic Costs", definition: "Includes productivity losses, impacts on global trade, and dire projections of GDP loss by 2050 if the crisis is not addressed." },
            ]
        },
        {
            heading: "The Threat to Modern Medicine",
            description: "How antibiotic resistance undermines foundational medical procedures.",
            video: 'v2.mp4',
            items: [
                { term: "Compromised Procedures", definition: "Complex surgeries, organ transplants, cancer chemotherapy, and the care of premature infants all rely on effective antibiotics to prevent and treat infections." },
                { term: "A Return to a Pre-Antibiotic Era", definition: "Without effective antibiotics, common injuries and infections could become life-threatening, and the risks of routine medical procedures could become unacceptably high." },
            ]
        }
    ]
  },
  {
    title: "Chapter 4: Mitigation Strategies",
    shortTitle: "Chapter 4",
    description: "A multifaceted approach to combat the rise of antibiotic resistance through stewardship, prevention, and innovation.",
    sections: [
        {
            heading: "Antimicrobial Stewardship (AMS)",
            description: "Optimizing the use of antibiotics to improve patient outcomes and reduce resistance.",
            items: [
                { term: "Core Elements", definition: "Involves prospective audits, formulary restrictions, evidence-based guidelines, and dose optimization." },
                { term: "Diagnostic Stewardship", definition: "Utilizing rapid diagnostic tests (e.g., PCR, MALDI-TOF) to de-escalate from broad-spectrum therapy to targeted treatments quickly." },
            ]
        },
        {
            heading: "Infection Prevention and Control (IPC)",
            description: "Fundamental measures to prevent infections from occurring and spreading.",
            items: [
                { term: "Standard Precautions", definition: "Includes rigorous hand hygiene, environmental cleaning, and proper sterilization of equipment." },
                { term: "Transmission-Based Precautions", definition: "Using contact precautions and isolation protocols to contain multidrug-resistant organisms (MDROs) in healthcare settings." },
            ]
        },
        {
            heading: "The 'One Health' Approach",
            description: "A holistic strategy recognizing the interconnection of human, animal, and environmental health.",
            items: [
                { term: "Integrated Strategy", definition: "Combines surveillance and intervention efforts across human medicine, veterinary care, and environmental sectors to provide a comprehensive defense against resistance." },
            ]
        },
        {
            heading: "The Innovation Pipeline",
            description: "Developing new tools to fight resistant bacteria.",
            items: [
                { term: "Novel Antibacterial Agents", definition: "Research and development into new classes of antibiotics and new beta-lactam/beta-lactamase inhibitor combinations." },
                { term: "Non-Traditional Therapies", definition: "Exploring alternatives to antibiotics, such as phage therapy, monoclonal antibodies, and anti-virulence strategies that disarm bacteria without killing them." },
            ]
        }
    ]
  },
  {
    title: "Chapter 5: Resistance in Dentistry",
    shortTitle: "Chapter 5",
    description: "The oral cavity as a unique reservoir and battlefield for antibiotic resistance.",
    sections: [
        {
            heading: "The Oral Microbiome & Biofilms",
            description: "A complex ecological niche where resistance genes can be exchanged.",
            items: [
                { term: "High Microbial Density", definition: "The mouth hosts over 700 bacterial species, creating a dense environment ripe for genetic exchange." },
                { term: "Biofilm Architecture", definition: "Dental plaque, a classic biofilm, provides a physical barrier to antibiotics and fosters horizontal gene transfer between bacteria." },
            ]
        },
        {
            heading: "Antibiotic Use in Dental Practice",
            description: "Evidence-based indications for therapeutic and prophylactic use.",
            items: [
                { term: "Therapeutic Use", definition: "Primarily as an adjunct to surgical treatment for odontogenic infections with systemic spread (e.g., cellulitis, fever)." },
                { term: "Prophylactic Use", definition: "Strictly limited to preventing infective endocarditis in a small subset of high-risk cardiac patients. Not routinely recommended for patients with prosthetic joints." },
            ]
        },
        {
            heading: "The Dentist's Role as an Antimicrobial Steward",
            description: "Integrating stewardship principles into daily dental practice is a professional and ethical imperative.",
            items: [
                { term: "Prudent Prescribing", definition: "Adhering to guidelines, using narrow-spectrum agents, prescribing the shortest effective duration, and avoiding antibiotics for non-bacterial conditions like pulpitis." },
                { term: "Patient Education", definition: "Communicating the rationale for prescribing—or not prescribing—antibiotics and the importance of adherence." },
            ]
        }
    ]
  }
];

const teamMembers: TeamMember[] = [
    { name: "زياد السيد أمين صالح", isLeader: true },
    { name: "محمد محمد السيد إبتهاب", isLeader: false },
    { name: "أحمد أبوبكر نظير السيد", isLeader: false },
    { name: "أحمد محمد عبد الرحمن محمد سليم", isLeader: false },
    { name: "إسلام عبد المنعم إبراهيم محمد حمدي", isLeader: false },
    { name: "أسماء نادر عبد الظاهر علي", isLeader: false },
    { name: "أشرف عبد الفتاح عبد الدين عبد المنعم", isLeader: false },
    { name: "سجى محمد محمد موسى", isLeader: false },
    { name: "شذى رائد محمد عمر موسى", isLeader: false },
    { name: "شهد محمد توفيق عبد السلام", isLeader: false },
    { name: "صفوت محمد صفوت سليم قويدر", isLeader: false },
    { name: "عبد الرحمن بركات عباس أحمد", isLeader: false },
    { name: "عبد الرحمن جبر بركات علي الجمال", isLeader: false },
    { name: "عبد الله عبد الكريم سليمان محمد بدوي", isLeader: false },
    { name: "عمر حسن أحمد محمد", isLeader: false },
    { name: "فكري فايق فكري جرجس جرجس", isLeader: false },
    { name: "ماريان ماهر إبراهيم حبيب", isLeader: false },
    { name: "محمد السيد محمد عبد العال", isLeader: false },
    { name: "محمد سامي عبد الحميد رمضان متولي", isLeader: false },
    { name: "محمد نشأت عبد الباقي السباعي إبراهيم", isLeader: false },
    { name: "محمود إبراهيم عثمان إبراهيم شمس", isLeader: false },
    { name: "مروان محمود السيد عبد اللطيف", isLeader: false },
    { name: "مريم رمضان هرون يحيى نويجي", isLeader: false },
    { name: "مريم طارق عبد الرازق صقر", isLeader: false },
    { name: "مريم محمد صابر جوده سغفان", isLeader: false },
    { name: "ملك محمد محمود الشاعر", isLeader: false },
    { name: "منار هاني مهنا جويده", isLeader: false },
    { name: "نور بسطويسي محمد بسطويسي غنيم", isLeader: false },
    { name: "نورهان أحمد محمد السلطان المرسي", isLeader: false },
    { name: "وليد محمد سعيد محمد أبو بكر", isLeader: false },
    { name: "يوسف إيهاب لطفي عبد السلام عبد الدايم", isLeader: false },
    { name: "يوسف رضا عاشور محمد", isLeader: false },
    { name: "يوسف محمد فريد محمد علي", isLeader: false }
];

// --- SVG ICONS ---
const UserGroupIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0110 9c-1.55 0-2.958.68-3.93 1.67a6.97 6.97 0 00-1.5 4.33c0 .34.024.673.07 1h9.72zM12 14a5 5 0 015 5v1h-4v-1a3 3 0 00-3-3h-2a3 3 0 00-3 3v1H2v-1a5 5 0 015-5h5z" />
  </svg>
);

const ExternalLinkIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const ChevronDownIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-slate-500"><path d="m6 9 6 6 6-6"/></svg>
);
  
const MicroscopeIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-blue-500"><path d="M6 18h8"/><path d="m3 22 7-7"/><path d="M14 9 9 4"/><path d="M18 6 13 1"/><path d="m18 12 4-4"/><path d="m6 6 8 8"/><circle cx="12" cy="12" r="3"/><path d="M10 18a6 6 0 0 0 10-2.34"/><path d="M16 18a6 6 0 0 1-5.03-8.45"/></svg>
);

const SyringeIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-blue-500"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-2.6-2.6c-1-1-1-2.5 0-3.4L15 1"/><path d="m9 15 4-4"/><path d="m12 12 4-4"/></svg>
);

const BookOpenIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-blue-500"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);


// --- COMPONENTS ---
interface TeamModalProps {
  onClose: () => void;
  teamMembers: TeamMember[];
}
const TeamModal: React.FC<TeamModalProps> = ({ onClose, teamMembers }) => {
  const leader = teamMembers.find(m => m.isLeader);
  const members = teamMembers.filter(m => !m.isLeader);

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { y: "100vh", opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 30 } },
    exit: { y: "100vh", opacity: 0 },
  };

  return (
    <motion.div 
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <motion.div 
        variants={modalVariants}
        className="bg-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-4 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-blue-700">Team Members - Group 11</h2>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {leader && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-800 border-b-2 border-blue-500 pb-2 mb-3">Team Leader</h3>
              <div className="bg-blue-50 border border-blue-200 text-blue-800 font-semibold p-3 rounded-md text-center">
                {leader.name}
              </div>
            </div>
          )}
          
          <div>
            <h3 className="text-lg font-semibold text-slate-800 border-b-2 border-slate-300 pb-2 mb-3">Members</h3>
            <ul className="space-y-2">
              {members.map((member, index) => (
                <li key={index} className="bg-slate-50 p-3 rounded-md text-slate-700 text-center">
                  {member.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// FIX: Add explicit props type using React.FC to correctly handle React's `key` prop, resolving the error on line 400.
interface AccordionItemProps {
  section: Section;
  isOpen: boolean;
  onToggle: () => void;
}
const AccordionItem: React.FC<AccordionItemProps> = ({ section, isOpen, onToggle }) => {
  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex justify-between items-center w-full py-5 px-6 text-left hover:bg-slate-50 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <h2 className="text-lg font-semibold text-blue-700">{section.heading}</h2>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDownIcon />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.section
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapsed: { opacity: 0, height: 0 }
            }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="prose prose-slate max-w-none p-6 pt-0">
              <p>{section.description}</p>
              
              {section.video && (
                <div className="my-6 bg-slate-900 rounded-lg overflow-hidden shadow-xl aspect-video">
                  <video
                    className="w-full h-full object-cover"
                    src={section.video}
                    controls
                    playsInline
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}

              <div className="space-y-4 mt-6">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="p-4 bg-slate-50 border-l-4 border-blue-300 rounded-r-lg">
                    <h3 className="font-semibold text-slate-800">{item.term}</h3>
                    <p className="mt-1 text-slate-600">{item.definition}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

// FIX: Add explicit props type using React.FC to correctly handle the `key` prop required by AnimatePresence, resolving the error on line 602.
interface ChapterContentProps {
  chapter: Chapter;
}
const ChapterContent: React.FC<ChapterContentProps> = ({ chapter }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 lg:p-10 mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-blue-800 tracking-tight">{chapter.title}</h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">{chapter.description}</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {chapter.sections.map((section, index) => (
          <AccordionItem
            key={index}
            section={section}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </motion.div>
  );
};

interface IntroductionProps {
  onSelectChapter: (title: string) => void;
}
const Introduction: React.FC<IntroductionProps> = ({ onSelectChapter }) => {
  const chapterIcons = [
      <MicroscopeIcon key={1} />,
      <SyringeIcon key={2} />,
      <BookOpenIcon key={3} />,
      <MicroscopeIcon key={4} />,
      <SyringeIcon key={5} />,
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto"
    >
      <motion.div variants={itemVariants} className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          <span className="text-blue-600">Antibiotic Resistance</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
          An interactive guide to understanding the global challenge, its mechanisms, and its critical impact on modern medicine and dentistry.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-12 bg-slate-900 rounded-xl overflow-hidden shadow-2xl aspect-video">
        <video
          className="w-full h-full object-cover"
          src="v1.mp4"
          autoPlay
          muted
          loop
          playsInline
          controls
        >
          Your browser does not support the video tag.
        </video>
      </motion.div>
      
      <motion.div variants={itemVariants} className="text-center mb-10">
         <h2 className="text-3xl font-bold text-slate-800">Explore The Chapters</h2>
         <p className="mt-2 text-slate-500">Dive into the core topics of antibiotic resistance.</p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {chapters.map((chapter, index) => (
          <motion.div 
            key={chapter.title} 
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <button 
              onClick={() => onSelectChapter(chapter.title)} 
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 w-full text-left flex flex-col h-full"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">{chapter.shortTitle}</span>
                {chapterIcons[index % chapterIcons.length]}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mt-4">{chapter.title.split(': ')[1]}</h3>
              <p className="text-slate-600 text-sm mt-2 flex-grow">{chapter.description}</p>
              <span className="mt-4 text-sm font-semibold text-blue-600 group-hover:underline">
                Read More &rarr;
              </span>
            </button>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

interface HeaderProps {
    chapters: Chapter[];
    onSelectChapter: (chapter: Chapter) => void;
    onShowTeam: () => void;
    onGoHome: () => void;
    activeChapterTitle?: string;
}
const Header: React.FC<HeaderProps> = ({ chapters, onSelectChapter, onShowTeam, onGoHome, activeChapterTitle }) => {
  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-md fixed top-0 left-0 right-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
             <button onClick={onGoHome} className="text-xl font-bold text-blue-600 focus:outline-none whitespace-nowrap">
              Antibiotic Resistance
            </button>
            <span className="hidden sm:block text-sm font-semibold text-slate-500 bg-slate-200 px-2 py-1 rounded-full">Group 11</span>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            {chapters.map((chapter) => (
              <button
                key={chapter.title}
                onClick={() => onSelectChapter(chapter)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeChapterTitle === chapter.title
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 hover:bg-blue-100'
                }`}
              >
                {chapter.shortTitle}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onShowTeam}
              className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors duration-200"
              aria-label="View Team Members"
            >
              <UserGroupIcon />
              <span className="hidden md:inline">Team Members</span>
            </button>
            <a
              href="https://zead1254.github.io/G11/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors duration-200"
              aria-label="View Data Source"
            >
              <ExternalLinkIcon />
              <span className="hidden md:inline">Data Source</span>
            </a>
          </div>
        </div>
        <div className="md:hidden flex items-center overflow-x-auto py-2 -mx-4 px-4 space-x-2 border-t border-slate-200 mobile-nav-scrollbar">
             {chapters.map((chapter) => (
              <button
                key={chapter.title}
                onClick={() => onSelectChapter(chapter)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 ${
                  activeChapterTitle === chapter.title
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-blue-100 border border-slate-300'
                }`}
              >
                {chapter.shortTitle}
              </button>
            ))}
        </div>
      </div>
    </header>
  );
};

const App: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectChapter = (chapter: Chapter) => {
    if (activeChapter?.title === chapter.title) {
        setActiveChapter(null); // Allow closing the chapter view
    } else {
        setActiveChapter(chapter);
    }
  };
  
  const handleGoHome = () => {
    setActiveChapter(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen font-sans text-slate-800 bg-gray-50 selection:bg-blue-200"
    >
      <Header 
        chapters={chapters} 
        onSelectChapter={handleSelectChapter}
        onShowTeam={() => setIsModalOpen(true)}
        onGoHome={handleGoHome}
        activeChapterTitle={activeChapter?.title}
      />
      
      <main className="p-4 sm:p-6 lg:p-8 pt-32 md:pt-24">
        <AnimatePresence mode="wait">
          {activeChapter ? (
            <ChapterContent key={activeChapter.title} chapter={activeChapter} />
          ) : (
            <Introduction onSelectChapter={(title: string) => {
                const chapter = chapters.find(c => c.title === title);
                if (chapter) setActiveChapter(chapter);
            }}/>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {isModalOpen && (
          <TeamModal 
            onClose={() => setIsModalOpen(false)} 
            teamMembers={teamMembers}
          />
        )}
      </AnimatePresence>
      
      <footer className="text-center p-6 text-slate-500 text-sm border-t border-slate-200 mt-12">
        <p>Developed for Group 11. All scientific content provided by the team.</p>
        <p className="mt-2 font-semibold text-slate-600">Design by <span className="text-blue-600">The Boss</span></p>
      </footer>
    </motion.div>
  );
};

// --- RENDER THE APP ---
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);