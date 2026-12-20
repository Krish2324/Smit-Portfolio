export interface LabExperience {
  title: string;
  context: string;
  location: string;
  duration: string;
  isCurrent: boolean;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  keyDeliverables: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
  status: string;
  highlights?: string[];
}

export interface WorkEthicItem {
  number: string;
  title: string;
  description: string;
  category: string;
}

export interface FocusTrack {
  title: string;
  subtitle: string;
  type: string;
}

export const labExperiences: LabExperience[] = [
  {
    title: 'SOC & Threat Detection Lab Architect',
    context: 'B.Sc. IT (Cyber Security) — Capstone & Hands-On Labs',
    location: 'Ahmedabad, Gujarat, India',
    duration: 'Hands-On Lab Practice',
    isCurrent: true,
    type: 'SOC & Network Security',
    summary:
      'Building virtualized multi-VM SOC environments hosting Ubuntu Server and Kali Linux for realistic network traffic monitoring, attack simulation, and automated threat detection.',
    responsibilities: [
      'Installed and configured a working Wazuh Manager on Ubuntu Server for endpoint monitoring and security alerting.',
      'Integrated Zeek and Suricata for deep network visibility and intrusion detection, forwarding telemetry via Filebeat into the ELK Stack.',
      'Simulated attack traffic from Kali Linux in isolated VirtualBox/VMware multi-VM topologies and inspected packets using Wireshark and Nmap.',
      'Developed an initial front-end monitoring dashboard to visualize backend network security monitoring data clearly.',
      'Explored Python-based machine learning workflows to support automated threat detection.'
    ],
    technologies: [
      'Wazuh',
      'ELK Stack',
      'Filebeat',
      'Suricata',
      'Zeek',
      'Wireshark',
      'Nmap',
      'Kali Linux',
      'Ubuntu Server',
      'VirtualBox',
      'VMware',
      'Python (ML)'
    ],
    keyDeliverables: [
      'Working Wazuh Manager deployment on Ubuntu Server with endpoint alerts',
      'Suricata + Zeek network inspection pipeline feeding Filebeat & ELK Stack',
      'Custom front-end dashboard visualizing network security monitoring data',
      'Python ML exploration for automated threat detection workflows'
    ]
  }
];

export const education: Education[] = [
  {
    institution: 'B.Sc. IT (Specialization in Cyber Security)',
    degree: 'Bachelor of Science in Information Technology',
    field: 'Cyber Security & Network Defense',
    duration: 'Pursuing',
    location: 'Ahmedabad, Gujarat, India',
    status: 'Available for Internships',
    highlights: [
      'SOC Monitoring & SIEM',
      'IDS / IPS & Packet Analysis',
      'Network Security',
      'Vulnerability Assessment',
      'Linux & Multi-VM Labs',
      'Python Threat Detection'
    ]
  },
  {
    institution: 'Higher Secondary (12th)',
    degree: 'GSEB / CBSE',
    field: 'Higher Secondary Education',
    duration: 'Completed',
    location: 'Gujarat, India',
    status: 'Completed'
  },
  {
    institution: 'Secondary (10th)',
    degree: 'GSEB / CBSE',
    field: 'Secondary School Education',
    duration: 'Completed',
    location: 'Gujarat, India',
    status: 'Completed'
  }
];

export const focusTracks: FocusTrack[] = [
  {
    title: 'SOC Analyst & Tier-1 Security Monitoring',
    subtitle: 'Wazuh alerting, ELK log triage, Suricata/Zeek event correlation',
    type: 'Target Internship Track'
  },
  {
    title: 'Network Security & Blue Team Labs',
    subtitle: 'Traffic visibility, Nmap/Wireshark analysis, multi-VM attack simulation',
    type: 'Core Lab Practice'
  }
];

export const workEthic: WorkEthicItem[] = [
  {
    number: '01',
    title: 'Structured Troubleshooting',
    description:
      'Methodical step-by-step debugging in Linux environments and multi-VM networks to isolate root causes efficiently.',
    category: 'Problem Solving'
  },
  {
    number: '02',
    title: 'Hands-On Lab Builder',
    description:
      'Setting up, integrating, and documenting enterprise-style security stacks (Wazuh, ELK, Suricata, Zeek) from scratch.',
    category: 'Infrastructure & SIEM'
  },
  {
    number: '03',
    title: 'Detail-Oriented Documentation',
    description:
      'Building clean dashboards, maintaining clear configurations, and continuously learning modern SOC workflows.',
    category: 'SOC Operations'
  }
];
