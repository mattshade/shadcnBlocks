import { motion } from "framer-motion"
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const milestones = [
  {
    title: "Project Initiation",
    date: "Q1 2026",
    status: "completed",
    description: "Successfully launched the foundational architecture and core design system.",
    tags: ["Core", "Architecture"],
  },
  {
    title: "Beta Testing Phase",
    date: "Q2 2026",
    status: "in-progress",
    description: "Current focus on user feedback loops and performance optimization.",
    tags: ["Beta", "Optimization"],
  },
  {
    title: "Global Rollout",
    date: "Q3 2026",
    status: "planned",
    description: "Expanding to international markets with full localization support.",
    tags: ["Expansion", "Global"],
  },
  {
    title: "AI Integration",
    date: "Q4 2026",
    status: "planned",
    description: "Introducing advanced machine learning models for predictive analytics.",
    tags: ["AI", "Innovation"],
  },
]

export function RoadmapTimeline() {
  return (
    <div className="w-full max-w-4xl mx-auto py-20 px-6">
      <div className="mb-12 space-y-2">
        <Badge variant="outline" className="rounded-none border-white/20 text-white/50 text-[10px] tracking-widest uppercase">
          Roadmap
        </Badge>
        <h2 className="text-3xl font-black tracking-tighter uppercase">Evolution</h2>
      </div>

      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
        {milestones.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-10 h-10 rounded-none bg-black border border-white/20 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors group-hover:border-white">
              {item.status === "completed" ? (
                <CheckCircle2 className="w-5 h-5 text-white" />
              ) : item.status === "in-progress" ? (
                <Clock className="w-5 h-5 text-white animate-pulse" />
              ) : (
                <Circle className="w-5 h-5 text-white/20" />
              )}
            </div>

            {/* Content */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 border border-white/10 bg-white/5 backdrop-blur-sm group-hover:border-white/30 transition-all">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-black text-xs uppercase tracking-widest">{item.title}</div>
                <time className="font-mono text-[10px] text-white/40">{item.date}</time>
              </div>
              <div className="text-white/60 text-xs leading-relaxed mb-4">{item.description}</div>
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="rounded-none bg-white/10 text-white text-[9px] font-bold tracking-tighter border-none px-2 py-0">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <Button variant="outline" className="rounded-none border-white/20 hover:border-white text-[10px] font-black uppercase tracking-[0.2em] h-12 px-10">
          View Full Strategy <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
