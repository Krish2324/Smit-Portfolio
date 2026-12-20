import { motion } from 'framer-motion';
import { 
  Code2, 
  Database, 
  Cloud, 
  Layout, 
  Server, 
  Smartphone, 
  GitBranch, 
  Terminal, 
  Palette, 
  Boxes, 
  Lock, 
  Gauge,
  type LucideIcon 
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Code2, 
  Database, 
  Cloud, 
  Layout, 
  Server, 
  Smartphone, 
  GitBranch, 
  Terminal, 
  Palette, 
  Boxes, 
  Lock, 
  Gauge
};

interface SkillCardProps {
  icon: string;
  name: string;
  index: number;
}

const SkillCard: React.FC<SkillCardProps> = ({ icon, name, index }) => {
  const Icon = iconMap[icon] || Code2;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-500/50 rounded-xl p-6 transition-all duration-300"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="p-3 bg-accent-500/10 rounded-lg group-hover:bg-accent-500/20 transition-colors">
          <Icon className="w-8 h-8 text-accent-500" />
        </div>
        <span className="font-medium text-foreground">{name}</span>
      </div>
    </motion.div>
  );
};

export default SkillCard;
