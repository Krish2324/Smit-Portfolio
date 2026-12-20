export interface SkillItem {
  name: string;
  category: string;
  highlight?: boolean;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'SIEM & Log Management',
    subtitle: 'Centralized Detection',
    description:
      'Centralized security event collection, endpoint alerting, and real-time log indexing pipelines.',
    iconName: 'Server',
    skills: [
      { name: 'Wazuh', category: 'SIEM / XDR', highlight: true },
      { name: 'ELK Stack (Elasticsearch, Logstash, Kibana)', category: 'Log Analytics', highlight: true },
      { name: 'Filebeat', category: 'Log Shipper', highlight: true },
      { name: 'Security Alerting', category: 'SOC Ops' }
    ]
  },
  {
    title: 'IDS / IPS & Network Tools',
    subtitle: 'Traffic Visibility',
    description:
      'Deep packet inspection, intrusion detection rules, network scanning, and protocol analysis.',
    iconName: 'Shield',
    skills: [
      { name: 'Suricata', category: 'IDS / IPS', highlight: true },
      { name: 'Zeek', category: 'Network Security Monitor', highlight: true },
      { name: 'Wireshark', category: 'Packet Analysis', highlight: true },
      { name: 'Nmap', category: 'Network Discovery', highlight: true }
    ]
  },
  {
    title: 'OS & Virtualization',
    subtitle: 'Multi-VM SOC Labs',
    description:
      'Configuring isolated multi-VM attack and defense lab environments across Linux and Windows.',
    iconName: 'Terminal',
    skills: [
      { name: 'Kali Linux', category: 'Security OS', highlight: true },
      { name: 'Ubuntu Server', category: 'Server OS', highlight: true },
      { name: 'Windows', category: 'Desktop OS' },
      { name: 'VirtualBox', category: 'Hypervisor', highlight: true },
      { name: 'VMware', category: 'Hypervisor' }
    ]
  },
  {
    title: 'Programming & Automation',
    subtitle: 'Scripting & ML Workflows',
    description:
      'Python scripting and foundational machine learning workflows for automated threat detection.',
    iconName: 'Brain',
    skills: [
      { name: 'Python', category: 'Language', highlight: true },
      { name: 'Basic ML Workflows (Threat Detection)', category: 'Automation', highlight: true },
      { name: 'Security Monitoring Dashboard', category: 'Visualization' }
    ]
  },
  {
    title: 'Core Security Areas',
    subtitle: 'Defensive Operations',
    description:
      'Practical defensive workflows spanning alert triage, packet inspection, and vulnerability checks.',
    iconName: 'Lock',
    skills: [
      { name: 'SOC Monitoring', category: 'Blue Team', highlight: true },
      { name: 'Network Security', category: 'Defense', highlight: true },
      { name: 'Vulnerability Assessment', category: 'Security Testing', highlight: true },
      { name: 'Log & Packet Analysis', category: 'Investigation', highlight: true }
    ]
  },
  {
    title: 'Embedded & Hardware Labs',
    subtitle: 'DIY Robotics & IoT',
    description:
      'Microcontroller programming, sensor integration, Bluetooth telemetry, and hardware status feedback.',
    iconName: 'Cpu',
    skills: [
      { name: 'Arduino', category: 'Microcontroller', highlight: true },
      { name: 'Ultrasonic / IR Sensors', category: 'Sensors', highlight: true },
      { name: 'Bluetooth Module', category: 'Wireless Control' },
      { name: 'LED Status Indicators', category: 'Hardware Feedback' }
    ]
  }
];
