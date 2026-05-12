import { motion } from "framer-motion"
import { Star, Quote, ShieldCheck } from "lucide-react"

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
                        className={`w-3 h-3 ${s <= item.rating ? "fill-white text-white" : "fill-none text-white/20"}`} 
                      />
                    ))}
                 </div>
              </div>
              
              <p className={`font-black tracking-tight uppercase leading-snug mb-8 ${item.size === "large" ? "text-2xl" : item.size === "medium" ? "text-lg" : "text-sm"}`}>
                 "{item.content}"
              </p>
              
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                 <div className="space-y-0.5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-white">{item.author}</div>
                    <div className="text-[9px] font-bold uppercase tracking-tighter text-white/40">{item.role}</div>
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
