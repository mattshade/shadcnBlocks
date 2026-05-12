import { useState } from "react"
import { RoadmapTimeline } from "./components/blocks/RoadmapTimeline"
import { ResourceHub } from "./components/blocks/ResourceHub"
import { ConfiguratorBlock } from "./components/blocks/ConfiguratorBlock"
import { DataSpotlight } from "./components/blocks/DataSpotlight"
import { FeedbackWall } from "./components/blocks/FeedbackWall"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"
import { ROADMAP_CODE, INFRA_CODE, DEPLOY_CODE, INSIGHTS_CODE, FEEDBACK_CODE } from "./data/blockCode"
import { cn } from "./lib/utils"

function App() {
  return (
    <div className="min-h-screen bg-black font-sans antialiased text-white selection:bg-white selection:text-black">
      {/* Design System Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="container mx-auto h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 bg-white flex items-center justify-center">
              <span className="text-black font-black text-lg italic">B</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-sm font-black uppercase tracking-tighter">shadcnBlocks</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40">Design System</span>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <nav className="hidden lg:flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-white/40">
              <a href="#roadmap" className="hover:text-white transition-colors">Roadmap</a>
              <a href="#infrastructure" className="hover:text-white transition-colors">Infra</a>
              <a href="#deployment" className="hover:text-white transition-colors">Deploy</a>
              <a href="#insights" className="hover:text-white transition-colors">Insights</a>
              <a href="#feedback" className="hover:text-white transition-colors">Feedback</a>
            </nav>
            <div className="h-4 w-px bg-white/20 hidden lg:block" />
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-widest">Live Gallery</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Removed Hero Section */}

        {/* The Blocks Gallery */}
        <div className="space-y-0">
          <BlockWrapper 
            title="01 // Evolution" 
            description="A highly structured vertical timeline for project roadmaps and strategic tracking." 
            id="roadmap"
            code={ROADMAP_CODE}
          >
            <RoadmapTimeline />
          </BlockWrapper>

          <BlockWrapper 
            title="02 // Infrastructure" 
            description="Real-time monitoring and resource allocation hub for complex backend integrations." 
            id="infrastructure"
            code={INFRA_CODE}
          >
            <ResourceHub />
          </BlockWrapper>

          <BlockWrapper 
            title="03 // Deployment" 
            description="Interactive multi-step configuration engine with live preview state management." 
            id="deployment"
            code={DEPLOY_CODE}
          >
            <ConfiguratorBlock />
          </BlockWrapper>

          <BlockWrapper 
            title="04 // Insights" 
            description="Focused data visualization spotlight for critical system health and performance metrics." 
            id="insights"
            code={INSIGHTS_CODE}
          >
            <DataSpotlight />
          </BlockWrapper>

          <BlockWrapper 
            title="05 // Trust" 
            description="Architectural social proof wall with masonry layout and verified badge integration." 
            id="feedback"
            code={FEEDBACK_CODE}
          >
            <FeedbackWall />
          </BlockWrapper>
        </div>
      </main>

      {/* Design System Footer */}
      <footer className="py-20 px-6 border-t border-white/10 bg-black">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4">
             <div className="h-10 w-10 bg-white flex items-center justify-center">
                <span className="text-black font-black text-xl italic">B</span>
             </div>
             <div className="text-left">
                <div className="text-sm font-black uppercase tracking-widest">shadcnBlocks</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Open Source Component Library</div>
             </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function BlockWrapper({ children, title, description, id, code }: { children: React.ReactNode, title: string, description: string, id: string, code: string }) {
  const [view, setView] = useState<"preview" | "code">("preview")

  return (
    <section className="border-b border-white/5 bg-black overflow-hidden" id={id}>
      <div className="container mx-auto px-6 pt-20 pb-8 flex flex-col md:flex-row justify-between items-end gap-6">
         <div className="space-y-2">
            <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em]">{title}</div>
            <p className="text-xs font-bold text-white/40 max-w-sm uppercase tracking-wider leading-relaxed">{description}</p>
         </div>
         <div className="flex gap-1 bg-white/5 p-1">
            <button 
              onClick={() => setView("preview")}
              className={cn(
                "h-10 px-6 text-[10px] font-black uppercase tracking-widest transition-all",
                view === "preview" ? "bg-white text-black" : "text-white/40 hover:text-white"
              )}
            >
               Preview
            </button>
            <button 
              onClick={() => setView("code")}
              className={cn(
                "h-10 px-6 text-[10px] font-black uppercase tracking-widest transition-all",
                view === "code" ? "bg-white text-black" : "text-white/40 hover:text-white"
              )}
            >
               Code
            </button>
         </div>
      </div>
      
      <div className="relative min-h-[400px]">
         {view === "preview" ? (
            <div className="animate-in fade-in duration-500">
               {children}
            </div>
         ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-h-[600px] overflow-auto border-y border-white/10">
               <SyntaxHighlighter 
                language="tsx" 
                style={vscDarkPlus}
                customStyle={{
                  margin: 0,
                  padding: "2rem",
                  background: "transparent",
                  fontSize: "12px",
                  lineHeight: "1.5",
                }}
               >
                  {code}
               </SyntaxHighlighter>
            </div>
         )}
      </div>
    </section>
  )
}

export default App
