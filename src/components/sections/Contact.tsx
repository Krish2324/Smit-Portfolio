import React, { useState, type FormEvent, type ChangeEvent } from 'react';
import {
  Github,
  Linkedin,
  MapPin,
  Check,
  Copy,
  MessageSquare,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    subject: 'SOC Analyst Internship Opportunity',
    message: ''
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const linkedinUrl = 'https://www.linkedin.com/in/smit-panchal-286485407';
  const githubUrl = 'https://github.com/smitpanchal2812-beep';

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formattedMessage = [
      `Hi Smit,`,
      ``,
      `Topic: ${formData.subject}`,
      `From: ${formData.name}${formData.organization ? ` (${formData.organization})` : ''}`,
      ``,
      formData.message
    ].join('\n');

    navigator.clipboard.writeText(formattedMessage);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 4000);
    window.open(linkedinUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative bg-slate-950/70 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono font-semibold uppercase tracking-wider text-blue-400 mb-3">
            06 // Get In Touch
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight max-w-3xl">
            Looking for a motivated Cyber Security / SOC Intern?
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl text-base sm:text-lg">
            Available for SOC Analyst internships, network security monitoring roles, and hands-on security lab collaborations in Ahmedabad or remote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Profiles & Coordinates (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
              <h3 className="text-xl font-display font-bold text-white">
                Contact Details
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Connect directly via LinkedIn or explore my GitHub profile for SOC monitoring, SIEM, and security lab work.
              </p>

              {/* LinkedIn Card with Copy */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex-shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      LinkedIn
                    </div>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-mono font-medium text-white hover:text-blue-400 transition-colors truncate block"
                    >
                      smit-panchal-286485407
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('linkedin', linkedinUrl)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex-shrink-0"
                  title="Copy LinkedIn URL"
                  aria-label="Copy LinkedIn URL"
                >
                  {copiedKey === 'linkedin' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* GitHub Card with Copy */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 flex-shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      GitHub
                    </div>
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-mono font-medium text-white hover:text-blue-400 transition-colors truncate block"
                    >
                      smitpanchal2812-beep
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('github', githubUrl)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex-shrink-0"
                  title="Copy GitHub URL"
                  aria-label="Copy GitHub URL"
                >
                  {copiedKey === 'github' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Location
                  </div>
                  <div className="text-sm font-medium text-white">
                    Ahmedabad, Gujarat, India
                  </div>
                </div>
              </div>

              {/* Social Buttons Row */}
              <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-mono text-white transition-colors shadow-md shadow-blue-600/20"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>
                  Declaration: I hereby declare that the information provided in this portfolio is true and accurate to the best of my knowledge.
                </span>
              </div>

            </div>

          </div>

          {/* Right Column: LinkedIn Message Composer (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-white">
                    Draft a Connection Message
                  </h3>
                  <p className="text-xs text-slate-400">
                    Formats your note, copies it to your clipboard, and opens Smit&apos;s LinkedIn profile.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-600 text-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="e.g. Security Ops Team"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-600 text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Opportunity Type
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white text-sm outline-none transition-colors"
                  >
                    <option value="SOC Analyst Internship Opportunity">
                      SOC Analyst Internship Opportunity
                    </option>
                    <option value="Network Security / Blue Team Internship">
                      Network Security / Blue Team Internship
                    </option>
                    <option value="Security Lab / Project Discussion">
                      Security Lab / Project Discussion
                    </option>
                    <option value="General Networking Inquiry">
                      General Networking Inquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Message Details <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Share details about the internship, SOC team, or project discussion..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-600 text-sm outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-98 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-600/30"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Copy Message &amp; Open LinkedIn</span>
                </button>

                {copiedMessage && (
                  <p className="text-center text-xs text-emerald-400 font-mono mt-2">
                    ✓ Message copied to clipboard and LinkedIn opened in a new tab!
                  </p>
                )}

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
