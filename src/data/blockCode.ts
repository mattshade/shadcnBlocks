export const ROADMAP_CODE = `import { motion } from "framer-motion"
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
`;

export const INFRA_CODE = `import { motion } from "framer-motion"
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
                    whileInView={{ width: \`\${item.usage}%\` }}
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
`;

export const DEPLOY_CODE = `import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Layout, Palette, Zap, Globe, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const steps = [
  { id: 1, name: "Layout", icon: Layout, desc: "Select your base grid architecture." },
  { id: 2, name: "Visuals", icon: Palette, desc: "Configure theme and typography." },
  { id: 3, name: "Engine", icon: Zap, desc: "Set performance and caching rules." },
  { id: 4, name: "Deploy", icon: Globe, desc: "Region selection and domain setup." },
]

export function ConfiguratorBlock() {
  const [activeStep, setActiveStep] = useState(1)
  const currentStep = steps.find(s => s.id === activeStep)
  const Icon = currentStep?.icon

  return (
    <div className="w-full py-20 px-6 bg-black border-y border-white/5">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Steps Navigation */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <Badge variant="outline" className="rounded-none border-white/20 text-white/50 text-[10px] tracking-widest uppercase mb-4">
                Setup
              </Badge>
              <h2 className="text-3xl font-black tracking-tighter uppercase leading-none">
                Deployment <br />Configurator
              </h2>
            </div>

            <div className="space-y-2">
              {steps.map((step) => {
                const StepIcon = step.icon
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={\`w-full flex items-center gap-4 p-4 transition-all border \${
                      activeStep === step.id 
                        ? "border-white bg-white/5 text-white" 
                        : "border-transparent text-white/40 hover:text-white/60"
                    }\`}
                  >
                    <StepIcon className={\`w-5 h-5 \${activeStep === step.id ? "text-white" : "text-white/20"}\`} />
                    <div className="text-left">
                      <div className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Step 0{step.id}</div>
                      <div className="text-xs font-bold uppercase tracking-tight">{step.name}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Step Content & Preview */}
          <div className="lg:col-span-8 flex flex-col h-[400px] border border-white/10 overflow-hidden">
            <div className="h-12 border-b border-white/10 bg-white/5 flex items-center justify-between px-6">
               <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                  <div className="w-2 h-2 rounded-full bg-white/20" />
               </div>
               <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  Preview // step_0{activeStep}.config
               </div>
            </div>
            
            <div className="flex-1 p-8 flex items-center justify-center relative">
               <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-center space-y-6"
                  >
                     <div className="w-20 h-20 border border-white/20 flex items-center justify-center mx-auto bg-white/5">
                        {Icon && <Icon className="w-8 h-8 text-white" />}
                     </div>
                     <div className="space-y-2">
                        <h3 className="text-2xl font-black tracking-tight uppercase">
                          {currentStep?.name}
                        </h3>
                        <p className="text-sm text-white/40 max-w-sm mx-auto">
                          {currentStep?.desc}
                        </p>
                     </div>
                     
                     <div className="flex gap-4 justify-center">
                        <div className="h-10 w-32 border border-white/10 bg-white/5" />
                        <div className="h-10 w-32 border border-white/10 bg-white/5" />
                     </div>
                  </motion.div>
               </AnimatePresence>

               {/* Grid Decoration */}
               <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:40px_40px]" />
            </div>

            <div className="h-16 border-t border-white/10 bg-white/5 flex items-center justify-between px-8">
               <Button 
                variant="ghost" 
                className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white" 
                disabled={activeStep === 1} 
                onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
               >
                  Previous
               </Button>
               {activeStep < 4 ? (
                  <Button 
                    className="rounded-none bg-white text-black hover:bg-white/90 px-8 font-black uppercase text-[10px] tracking-widest" 
                    onClick={() => setActiveStep(prev => Math.min(4, prev + 1))}
                  >
                     Next Step
                  </Button>
               ) : (
                  <Button className="rounded-none bg-green-500 text-black hover:bg-green-400 px-8 font-black uppercase text-[10px] tracking-widest">
                     Deploy <Save className="ml-2 h-3 w-3" />
                  </Button>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
`;

export const INSIGHTS_CODE = `import { motion } from "framer-motion"
import { Activity } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function DataSpotlight() {
  return (
    <div className="w-full py-20 px-6">
      <div className="container mx-auto max-w-6xl border border-white/10 p-12 bg-black relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
               <Badge className="bg-white text-black rounded-none text-[10px] font-black uppercase tracking-widest">
                  Performance
               </Badge>
               <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">
                  Real-time <br />Insights
               </h2>
            </div>
            
            <p className="text-white/40 text-sm leading-relaxed max-w-md">
               Our system processes millions of events per second to provide you with the most accurate and up-to-date performance metrics.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-1">
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">P99 Latency</div>
                  <div className="text-2xl font-black tracking-tighter">14.2ms</div>
                  <div className="text-[10px] text-green-500 font-bold uppercase tracking-tighter">-2.4% vs last week</div>
               </div>
               <div className="space-y-1">
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Throughput</div>
                  <div className="text-2xl font-black tracking-tighter">1.2M rps</div>
                  <div className="text-[10px] text-green-500 font-bold uppercase tracking-tighter">+12% vs last week</div>
               </div>
            </div>
          </div>

          <div className="relative aspect-square border border-white/10 bg-white/5 flex items-center justify-center">
             {/* Stylized Heatmap-like grid */}
             <div className="grid grid-cols-12 gap-1 w-full h-full p-4">
                {Array.from({ length: 144 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: (i % 12) * 0.05 + Math.floor(i / 12) * 0.05 }}
                    className={\`aspect-square \${
                       Math.random() > 0.8 ? "bg-white" : 
                       Math.random() > 0.6 ? "bg-white/40" : 
                       Math.random() > 0.4 ? "bg-white/20" : "bg-white/5"
                    } hover:bg-white transition-colors cursor-pointer\`}
                  />
                ))}
             </div>
             
             {/* Floating Info Overlay */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black border border-white p-4 shadow-2xl z-20 min-w-[200px]">
                <div className="flex items-center gap-2 mb-4">
                   <Activity className="w-4 h-4 text-white" />
                   <div className="text-[10px] font-black uppercase tracking-widest">Network Activity</div>
                </div>
                <div className="space-y-3">
                   <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase">
                      <span>Source</span>
                      <span>Target</span>
                   </div>
                   <div className="flex justify-between text-xs font-bold uppercase">
                      <span>US-EAST-1</span>
                      <span>EU-WEST-3</span>
                   </div>
                   <div className="h-0.5 w-full bg-white/10 overflow-hidden">
                      <motion.div 
                        animate={{ x: [-100, 200] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="h-full w-20 bg-white" 
                      />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
`;

export const FEEDBACK_CODE = `import { motion } from "framer-motion"
import { Star, Quote, ShieldCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const testimonials = [
  {
    content: "The most robust architecture we've integrated in years. Performance is unmatched.",
    author: "Alex Rivera",
    role: "Lead Architect @ Vercel",
    size: "large",
    rating: 5,
  },
  {
    content: "Speed and precision. Exactly what we needed.",
    author: "Jordan Lee",
    role: "Product Manager @ Linear",
    size: "small",
    rating: 3,
  },
  {
    content: "Integration was seamless. The documentation is top-tier.",
    author: "Sarah Smith",
    role: "SRE @ GitHub",
    size: "medium",
    rating: 4,
  },
  {
    content: "A game changer for our infrastructure.",
    author: "Mike Johnson",
    role: "CEO @ Stripe",
    size: "small",
    rating: 5,
  },
  {
    content: "Finally, a system that works at our scale without the overhead.",
    author: "Elena Petrova",
    role: "DevOps @ Shopify",
    size: "medium",
    rating: 2,
  },
  {
    content: "Clean, fast, and reliable. Can't ask for more.",
    author: "David Kim",
    role: "Engineer @ Airbnb",
    size: "small",
    rating: 5,
  },
]

export function FeedbackWall() {
  return (
    <div className="w-full py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Removed Headings */}

        <div className="columns-1 md:columns-2 lg:columns-3 gap-1 space-y-1">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="break-inside-avoid border border-white/10 bg-black p-8 hover:border-white transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                 <Quote className="w-8 h-8 text-white/10 group-hover:text-white/20 transition-colors" />
                 <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star 
                        key={s} 
                        className={\`w-3 h-3 \${s <= item.rating ? "fill-white text-white" : "fill-none text-white/20"}\`} 
                      />
                    ))}
                 </div>
              </div>
              
              <p className={\`font-black tracking-tight uppercase leading-snug mb-8 \${item.size === "large" ? "text-2xl" : item.size === "medium" ? "text-lg" : "text-sm"}\`}>
                 "\${item.content}"
              </p>
              
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                 <div className="space-y-0.5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-white">\${item.author}</div>
                    <div className="text-[9px] font-bold uppercase tracking-tighter text-white/40">\${item.role}</div>
                 </div>
                 <ShieldCheck className="w-4 h-4 text-white/20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
`;
