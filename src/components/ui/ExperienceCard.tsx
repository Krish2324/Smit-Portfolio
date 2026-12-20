import { motion } from 'framer-motion';

interface ExperienceCardProps {
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  role,
  company,
  duration,
  responsibilities,
  technologies,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline Line */}
      <div className="absolute left-0 top-2 bottom-0 w-px bg-white/10" />
      
      {/* Timeline Dot */}
      <div className="absolute left-0 top-2 w-2 h-2 -translate-x-[3.5px] rounded-full bg-accent-500 ring-4 ring-background" />

      {/* Content Card */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-accent-500/50 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
          <div>
            <h3 className="text-xl font-display font-semibold text-foreground">{role}</h3>
            <p className="text-accent-500 font-medium">{company}</p>
          </div>
          <span className="text-sm text-muted-foreground whitespace-nowrap">{duration}</span>
        </div>

        <ul className="space-y-2 mb-4 text-muted-foreground">
          {responsibilities.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-accent-500 mt-1.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs font-medium bg-accent-500/10 text-accent-400 rounded-full border border-accent-500/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
