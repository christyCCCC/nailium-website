import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-bg.png" 
          alt="Abstract Liquid Metal Background" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
      </div>

      {/* Floating Elements (Decorative) */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      <div className="container relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-xs font-medium tracking-wider uppercase text-primary">The Future of Nail Art is Here</span>
        </div>

        <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          Print Your Art. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
            Own Your Style.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-400">
          NAILIUM is the global premium AI nail art content provider. 
          We empower every nail artist with technology and style.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-600">
          <Button className="h-12 px-8 rounded-full bg-primary hover:bg-primary/90 text-background font-bold text-lg shadow-[0_0_30px_-5px_var(--color-primary)] hover:shadow-[0_0_50px_-10px_var(--color-primary)] transition-all duration-300 group">
            Start Creating
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button variant="outline" className="h-12 px-8 rounded-full border-white/20 hover:bg-white/10 text-white font-medium text-lg backdrop-blur-sm transition-all duration-300 group">
            <Play className="mr-2 w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
            Watch Demo
          </Button>
        </div>

        {/* Stats / Social Proof */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10 animate-in fade-in duration-1000 delay-1000">
          <div>
            <h3 className="font-heading font-bold text-3xl text-white mb-1">10K+</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">Artists</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-3xl text-white mb-1">500+</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">Premium Designs</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-3xl text-white mb-1">99%</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">Color Accuracy</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-3xl text-white mb-1">24/7</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">AI Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
