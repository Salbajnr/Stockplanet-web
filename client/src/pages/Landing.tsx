import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield, BarChart3, Lock, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-gradient-to-br from-primary to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              F
            </div>
            <span className="font-display font-bold text-xl tracking-tight">FinDash</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:flex text-muted-foreground hover:text-foreground">Features</Button>
            <Button variant="ghost" className="hidden sm:flex text-muted-foreground hover:text-foreground">Pricing</Button>
            <Button asChild>
              <a href="/api/login" className="font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
                Sign In
              </a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                New: Admin Controls v2.0
              </div>
              
              <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                Financial management <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">reimagined.</span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                The complete solution for managing user balances, tracking transactions, and overseeing your platform's economy with precision and ease.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-12 px-8 text-base shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1" asChild>
                  <a href="/api/login">Get Started Now</a>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 hover:bg-background border-2">
                  View Demo
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>14-day free trial</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-3xl blur-3xl opacity-50 animate-pulse"></div>
              {/* Unsplash image for dashboard preview */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 ring-1 ring-black/5 bg-slate-900">
                {/* Descriptive comment for dashboard screenshot */}
                {/* modern dark interface dashboard analytics graph */}
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop" 
                  alt="Dashboard Preview" 
                  className="w-full h-auto object-cover opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Floating UI Element */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-xs font-medium">Total Revenue</p>
                      <p className="text-white text-xl font-bold">$124,500.00</p>
                    </div>
                    <div className="bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded text-xs font-bold">
                      +12.5%
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl font-bold mb-4">Everything you need</h2>
            <p className="text-muted-foreground">Powerful features to help you manage your platform's financial operations.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Secure Authentication", desc: "Enterprise-grade security with Replit Auth integration out of the box." },
              { icon: BarChart3, title: "Real-time Analytics", desc: "Track user balances and transaction flows in real-time." },
              { icon: Lock, title: "Role-Based Access", desc: "Granular control with dedicated admin panels and user dashboards." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border hover:shadow-lg hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
