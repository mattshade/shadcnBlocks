import { useState } from "react"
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
                    className={`w-full flex items-center gap-4 p-4 transition-all border ${
                      activeStep === step.id 
                        ? "border-white bg-white/5 text-white" 
                        : "border-transparent text-white/40 hover:text-white/60"
                    }`}
                  >
                    <StepIcon className={`w-5 h-5 ${activeStep === step.id ? "text-white" : "text-white/20"}`} />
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
