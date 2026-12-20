export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  badge: string;
  status: 'SOC & Threat Lab' | 'Embedded Systems';
  isLabProject: boolean;
  featured: boolean;
  organization: string;
  role: string;
  timeline: string;
  summary: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  keyHighlights: string[];
  contributions: string[];
  metrics: ProjectMetric[];
  architectureOverview: string;
  workflowSteps?: ProjectWorkflowStep[];
  technicalDecisions: {
    title: string;
    description: string;
  }[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  screenshotsNotice?: string;
}

export const projects: Project[] = [
  {
    id: 'ai-network-security-monitoring',
    slug: 'ai-network-security-monitoring',
    title: 'AI-Enhanced Enterprise Network Security Monitoring & Automated Threat Detection System',
    shortTitle: 'SOC & Threat Detection Lab',
    category: 'Final-Year / Capstone Project • SOC & Threat Detection Lab',
    badge: 'SOC & Threat Detection Lab',
    status: 'SOC & Threat Lab',
    isLabProject: true,
    featured: true,
    organization: 'B.Sc. IT (Cyber Security) Capstone',
    role: 'Security Lab Architect & Developer',
    timeline: 'Final-Year / Capstone',
    summary:
      'Virtualized multi-VM SOC environment hosting Ubuntu Server and Kali Linux for realistic network traffic and attack simulation, uniting Wazuh, Zeek, Suricata, Filebeat, the ELK Stack, Python ML workflows, and a custom monitoring dashboard.',
    problemStatement:
      'Detecting lateral movement, suspicious network traffic, and endpoint anomalies requires correlating host-level alerts with deep network packet telemetry—something isolated point tools cannot surface in a single operational view.',
    solution:
      'Built an end-to-end virtualized SOC monitoring stack combining Wazuh Manager on Ubuntu Server with Zeek and Suricata for deep intrusion detection. Logs ship via Filebeat into the ELK Stack, paired with Python-based ML workflows and an initial front-end dashboard for clear threat visibility.',
    technologies: [
      'Ubuntu Server',
      'Kali Linux',
      'Wazuh',
      'Zeek',
      'Suricata',
      'ELK Stack',
      'Filebeat',
      'Python (ML)'
    ],
    keyHighlights: [
      'Virtualized multi-VM SOC lab (Ubuntu Server & Kali Linux) for attack simulation',
      'Installed & configured Wazuh Manager on Ubuntu Server for endpoint alerting',
      'Integrated Zeek & Suricata for deep network visibility & intrusion detection',
      'Forwarded security telemetry via Filebeat into the ELK Stack',
      'Developed front-end monitoring dashboard & explored Python ML threat detection'
    ],
    contributions: [
      'Built a virtualized multi-VM SOC environment hosting Ubuntu Server and Kali Linux for realistic network traffic and attack simulation.',
      'Installed and configured a working Wazuh Manager on Ubuntu Server for endpoint monitoring and security alerting.',
      'Integrated Zeek and Suricata for deep network visibility and intrusion detection across simulated lab traffic.',
      'Configured Filebeat log pipelines to reliably ship host and network telemetry into the ELK Stack (Elasticsearch, Logstash, Kibana).',
      'Developed an initial front-end dashboard to visualize backend network security monitoring data clearly.',
      'Explored Python-based machine learning workflows to support automated threat detection on collected security logs.'
    ],
    metrics: [
      { label: 'Pipeline Stages', value: '5 Stages' },
      { label: 'SIEM & Logs', value: 'Wazuh + ELK' },
      { label: 'IDS / NSM', value: 'Suricata & Zeek' },
      { label: 'Lab Setup', value: 'Multi-VM' }
    ],
    architectureOverview:
      'Ubuntu Server & Kali Linux Lab -> Wazuh Manager, Zeek & Suricata -> Filebeat Log Pipeline -> ELK Stack + Python ML -> Custom Front-End Monitoring Dashboard.',
    workflowSteps: [
      {
        step: 'STAGE 01',
        title: 'Ubuntu Server & Kali Linux Lab',
        description:
          'Virtualized multi-VM SOC environment hosting Ubuntu Server targets and Kali Linux for realistic network traffic and attack simulation.'
      },
      {
        step: 'STAGE 02',
        title: 'Wazuh Manager, Zeek & Suricata',
        description:
          'Wazuh Manager handles endpoint monitoring and security alerting while Zeek and Suricata provide deep network visibility and intrusion detection.'
      },
      {
        step: 'STAGE 03',
        title: 'Filebeat Log Pipeline',
        description:
          'Ships structured endpoint, IDS, and network connection logs reliably from monitored hosts into the centralized ingestion tier.'
      },
      {
        step: 'STAGE 04',
        title: 'ELK Stack + Python ML',
        description:
          'Centralizes indexing and analysis in Elasticsearch, Logstash, and Kibana alongside Python-based ML workflows for automated threat detection.'
      },
      {
        step: 'STAGE 05',
        title: 'Custom Front-End Monitoring Dashboard',
        description:
          'Presents backend network security monitoring data clearly for faster SOC triage and visual inspection.'
      }
    ],
    technicalDecisions: [
      {
        title: 'Combining Wazuh with Zeek & Suricata',
        description:
          'Paired host-based SIEM monitoring (Wazuh) with signature-based IDS/IPS (Suricata) and protocol-level network metadata (Zeek) for layered visibility.'
      },
      {
        title: 'Filebeat to ELK Log Pipeline',
        description:
          'Used Filebeat to decouple log collection from indexing so endpoint and IDS telemetry flow cleanly into Elasticsearch and Kibana.'
      },
      {
        title: 'Isolated Multi-VM Attack Simulation',
        description:
          'Separated Kali Linux attacker nodes and Ubuntu Server defenders in VirtualBox/VMware to test detection rules safely and reproducibly.'
      }
    ],
    image: '/project_soc_threat_lab.jpg',
    screenshotsNotice: 'SOC Lab Visualization: Illustrates the 5-stage Wazuh, Suricata, Zeek, Filebeat, ELK, and Python ML monitoring pipeline.'
  },
  {
    id: 'human-following-robot',
    slug: 'human-following-robot',
    title: 'Human-Following Robot with Bluetooth Control',
    shortTitle: 'Human-Following Robot',
    category: 'DIY Hardware / Arduino Project • Embedded Systems',
    badge: 'Embedded Systems',
    status: 'Embedded Systems',
    isLabProject: true,
    featured: true,
    organization: 'DIY Hardware / Embedded Project',
    role: 'Hardware & Firmware Builder',
    timeline: 'Hardware Build',
    summary:
      'Built and programmed an autonomous mobile robot capable of tracking human movement, integrated with smartphone Bluetooth control and LED status indicators for real-time operational feedback.',
    problemStatement:
      'Autonomous mobile platforms need reliable short-range obstacle and target tracking combined with manual override capabilities and clear physical state signaling.',
    solution:
      'Programmed an Arduino-based mobile robot pairing Ultrasonic and IR sensors for autonomous human movement tracking, a Bluetooth module for smartphone manual control, and LED status indicators for immediate operational feedback.',
    technologies: [
      'Arduino',
      'Ultrasonic / IR Sensors',
      'Bluetooth Module',
      'LED Indicators'
    ],
    keyHighlights: [
      'Autonomous human movement tracking using Ultrasonic & IR sensors',
      'Smartphone Bluetooth control for manual steering & mode switching',
      'Real-time LED status indicators for operational state feedback',
      'End-to-end Arduino firmware & motor driver integration'
    ],
    contributions: [
      'Assembled and wired the Arduino microcontroller, motor driver chassis, Ultrasonic/IR sensors, Bluetooth module, and status LEDs.',
      'Programmed distance and directional tracking logic on Arduino to follow human movement smoothly while avoiding close obstacles.',
      'Implemented smartphone Bluetooth serial command handling for responsive manual control.',
      'Added LED status indicators to display autonomous tracking, Bluetooth connection, and operational states in real time.'
    ],
    metrics: [
      { label: 'Controller', value: 'Arduino' },
      { label: 'Tracking', value: 'Ultrasonic + IR' },
      { label: 'Control Mode', value: 'Auto + Bluetooth' },
      { label: 'Feedback', value: 'LED Indicators' }
    ],
    architectureOverview:
      'Ultrasonic & IR sensors feed proximity and lateral target readings into the Arduino microcontroller, while the Bluetooth module accepts smartphone commands and LED indicators signal active tracking or manual mode.',
    technicalDecisions: [
      {
        title: 'Dual Sensor Fusion (Ultrasonic + IR)',
        description:
          'Combined ultrasonic distance measurement with lateral IR detection so the robot maintains a safe following distance and turns accurately toward movement.'
      },
      {
        title: 'Bluetooth Override & Mode Switching',
        description:
          'Integrated wireless smartphone Bluetooth control alongside autonomous following for flexible testing and manual navigation.'
      },
      {
        title: 'On-Board LED Operational Indicators',
        description:
          'Added dedicated LED indicators for instant visual debugging of sensor lock, Bluetooth link, and movement states without needing a serial monitor.'
      }
    ],
    image: '/project_human_following_robot.jpg',
    screenshotsNotice: 'Hardware Project Visualization: Arduino-powered human-following robot with Ultrasonic/IR sensors, Bluetooth control, and LED indicators.'
  }
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
