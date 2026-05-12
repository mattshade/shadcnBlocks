import { motion } from "framer-motion"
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
                    className={`aspect-square ${
                       Math.random() > 0.8 ? "bg-white" : 
                       Math.random() > 0.6 ? "bg-white/40" : 
                       Math.random() > 0.4 ? "bg-white/20" : "bg-white/5"
                    } hover:bg-white transition-colors cursor-pointer`}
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
