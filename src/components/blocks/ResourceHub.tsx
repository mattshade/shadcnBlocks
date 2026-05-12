import { motion } from "framer-motion"
import { Github, Figma, Slack, Database, Cloud, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const resources = [
  {
    name: "Version Control",
    provider: "GitHub",
    icon: Github,
    status: "active",
    usage: 78,
    metrics: "2.4k commits / mo",
  },
  {
    name: "Design Systems",
    provider: "Figma",
    icon: Figma,
    status: "active",
    usage: 45,
    metrics: "12 active files",
  },
  {
    name: "Communication",
    provider: "Slack",
    icon: Slack,
    status: "active",
    usage: 92,
    metrics: "14.2k messages / d",
  },
  {
    name: "Cloud Storage",
    provider: "AWS S3",
    icon: Cloud,
    status: "maintenance",
    usage: 30,
    metrics: "4.1TB stored",
  },
  {
    name: "Database Cluster",
    provider: "PostgreSQL",
    icon: Database,
    status: "active",
    usage: 65,
    metrics: "850 req / s",
  },
]

export function ResourceHub() {
  return (
    <div className="w-full py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <Badge className="bg-white text-black rounded-none text-[10px] font-black uppercase tracking-widest">
              Resources
            </Badge>
            <h2 className="text-4xl font-black tracking-tighter uppercase">Infrastructure</h2>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Active</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Maintenance</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {resources.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-white/10 bg-black hover:border-white/40 transition-all p-6 group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="p-3 bg-white/5 border border-white/10 group-hover:border-white/30 transition-colors">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-white transition-colors cursor-pointer" />
              </div>

              <div className="space-y-1 mb-6">
                <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{item.provider}</div>
                <div className="text-lg font-black tracking-tight uppercase">{item.name}</div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="text-[10px] font-black uppercase tracking-widest">Resource Load</div>
                  <div className="text-[10px] font-mono text-white/60">{item.usage}%</div>
                </div>
                <div className="h-1 w-full bg-white/5 overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.usage}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-white" 
                   />
                </div>
                <div className="text-[10px] font-mono text-white/40 italic">{item.metrics}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
