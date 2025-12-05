import { Cpu, Palette, ShieldCheck, Zap } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Cpu className="w-8 h-8 text-primary" />,
      title: "AI Creator Engine",
      description: "Generate unique, high-resolution nail art designs in seconds. No drawing skills required.",
    },
    {
      icon: <Palette className="w-8 h-8 text-secondary" />,
      title: "TrueTone CMYK",
      description: "What you see is what you print. Our proprietary color engine ensures 99% accuracy.",
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Premium Content Library",
      description: "Access thousands of curated, trend-setting designs from top global artists.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-secondary" />,
      title: "AuthID Protection",
      description: "Every design is uniquely watermarked and tracked on the blockchain for authenticity.",
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Revolutionizing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Nail Art</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We combine cutting-edge AI technology with high-fashion aesthetics to provide tools that empower your creativity and business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card p-8 rounded-2xl flex flex-col items-start gap-4 group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="font-heading font-bold text-xl text-white group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Feature Highlight Section */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-2xl opacity-20"></div>
            <img 
              src="/images/feature-bg.png" 
              alt="AI Nail Art Technology" 
              className="relative rounded-3xl border border-white/10 shadow-2xl w-full object-cover hover:scale-[1.02] transition-transform duration-500"
            />
            
            {/* Floating UI Card */}
            <div className="absolute -bottom-10 -right-10 glass p-6 rounded-xl border border-white/10 shadow-xl max-w-xs hidden md:block animate-bounce-slow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Verification Complete</h4>
                  <p className="text-xs text-muted-foreground">AuthID: #8X92-KL21</p>
                </div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-full bg-green-500"></div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h3 className="font-heading font-bold text-3xl md:text-4xl mb-6">
              From Imagination to <br />
              <span className="text-primary">Reality in Seconds</span>
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our AI Creator Engine understands your style. Simply describe your vision, and watch as NAILIUM generates production-ready, high-resolution designs that are perfectly sized for printing.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Instant generation from text prompts",
                "Style transfer from reference images",
                "Automatic sizing for all nail shapes",
                "One-click export to printing devices"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs">✓</div>
                  {item}
                </li>
              ))}
            </ul>

            <button className="text-primary font-bold hover:text-white transition-colors flex items-center gap-2 group">
              Learn more about our Tech <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
