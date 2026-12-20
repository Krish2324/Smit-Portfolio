import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  MapPin,
  GraduationCap,
  Shield,
  Server,
  Terminal,
  Cpu,
  Mail
} from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle Engineering Grid & Glow Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,99,235,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center">

          {/* Top Status & Role Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-slate-300 mb-8 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="tracking-wider uppercase font-semibold text-slate-300">
              AVAILABLE FOR INTERNSHIPS • AHMEDABAD, INDIA
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl"
          >
            Smit Panchal.{' '}
            <span className="block mt-2 bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
              Aspiring SOC Analyst &amp; Network Security Engineer.
            </span>
          </motion.h1>

          {/* Supporting Narrative */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-normal"
          >
            Focused and practical B.Sc. IT (Cyber Security) student with hands-on lab experience in network security monitoring, vulnerability assessment, and SOC workflows using open-source SIEM and IDS/IPS tools.
          </motion.p>

          {/* Key Meta Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400 font-mono"
          >
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
              <span>B.Sc. IT – Cyber Security Student</span>
            </div>
            <div className="hidden sm:inline text-slate-700">•</div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>Ahmedabad, Gujarat, India</span>
            </div>
            <div className="hidden sm:inline text-slate-700">•</div>
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Ready for SOC / Security Internships</span>
            </div>
          </motion.div>

          {/* Primary & Secondary Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-medium text-sm transition-all shadow-lg shadow-blue-600/25 border border-blue-400/20 group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-medium text-sm transition-all shadow-sm"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Verified Social Profile Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-5"
          >
            <a
              href="https://github.com/smitpanchal2812-beep"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors py-1 px-2.5 rounded-md hover:bg-slate-800/60"
            >
              <Github className="w-4 h-4" />
              <span>GitHub (smitpanchal2812-beep)</span>
            </a>
            <span className="text-slate-800">•</span>
            <a
              href="https://www.linkedin.com/in/smit-panchal-286485407"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors py-1 px-2.5 rounded-md hover:bg-slate-800/60"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
              <span>LinkedIn Profile</span>
            </a>
          </motion.div>

          {/* Terminal Profile & Core Focus Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-12 w-full max-w-3xl text-left rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-slate-300">smit@soc-lab:~</span>
              </div>
              <span className="text-[11px] uppercase tracking-wider text-blue-400">bash</span>
            </div>
            <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm space-y-2 text-slate-300">
              <div>
                <span className="text-emerald-400">smit@soc-lab:~$</span>{' '}
                <span className="text-white">whoami</span>
              </div>
              <div className="text-blue-300">
                smit_panchal — B.Sc. IT (Cyber Security)
              </div>
              <div className="pt-1">
                <span className="text-emerald-400">smit@soc-lab:~$</span>{' '}
                <span className="text-white">cat profile.json</span>
              </div>
              <pre className="text-xs text-slate-300 overflow-x-auto leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">{`{
  "location": "Ahmedabad, Gujarat, India",
  "focus_areas": ["SOC Monitoring", "SIEM", "IDS/IPS", "Threat Detection"],
  "core_tools": ["Wazuh", "ELK Stack", "Suricata", "Zeek", "Kali Linux"],
  "status": "Ready for SOC / Security Internships"
}`}</pre>
            </div>
          </motion.div>

          {/* Lab & Security Highlights Bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-left"
          >
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700/80 transition-colors backdrop-blur-sm">
              <div className="flex items-center gap-2 text-blue-400 mb-1">
                <Server className="w-4 h-4" />
                <span className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">
                  SIEM &amp; Logs
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Wazuh + ELK
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Centralized endpoint alerting &amp; Filebeat log pipelines
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700/80 transition-colors backdrop-blur-sm">
              <div className="flex items-center gap-2 text-indigo-400 mb-1">
                <Shield className="w-4 h-4" />
                <span className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">
                  IDS / IPS
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Suricata &amp; Zeek
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Deep network traffic visibility &amp; intrusion detection
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700/80 transition-colors backdrop-blur-sm">
              <div className="flex items-center gap-2 text-emerald-400 mb-1">
                <Terminal className="w-4 h-4" />
                <span className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">
                  SOC Lab Setup
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Multi-VM
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Ubuntu Server &amp; Kali Linux traffic/attack simulation
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700/80 transition-colors backdrop-blur-sm">
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <Cpu className="w-4 h-4" />
                <span className="text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">
                  Automation &amp; DIY
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Python &amp; IoT
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                ML threat detection workflows &amp; Arduino embedded builds
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
