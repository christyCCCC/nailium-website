import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "STARTER",
      price: "99",
      description: "Perfect for independent artists starting their journey.",
      features: [
        "Access to Basic Content Library",
        "50 AI Generations / month",
        "Standard Resolution Downloads",
        "Personal Use License",
        "Email Support"
      ],
      highlight: false
    },
    {
      name: "PROFESSIONAL",
      price: "249",
      description: "The choice for professional salons and busy artists.",
      features: [
        "Access to Premium Content Library",
        "Unlimited AI Generations",
        "TrueTone CMYK Export",
        "Commercial Use License",
        "Priority Support",
        "Trend Reports"
      ],
      highlight: true
    },
    {
      name: "ELITE",
      price: "499",
      description: "For regional leaders demanding exclusivity and protection.",
      features: [
        "Everything in Professional",
        "Exclusive Regional Protection",
        "AuthID Blockchain Verification",
        "White-label Client App",
        "Dedicated Account Manager",
        "Early Access to New Features"
      ],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that fits your business scale. Upgrade or cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlight 
                  ? "glass border-primary/50 shadow-[0_0_50px_-20px_var(--color-primary)] scale-105 z-10" 
                  : "glass-card border-white/5"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-background font-bold px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}

              <h3 className="font-heading font-bold text-2xl text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-white">${plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <p className="text-muted-foreground text-sm mb-8 h-10">
                {plan.description}
              </p>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full rounded-full font-bold ${
                  plan.highlight 
                    ? "bg-primary hover:bg-primary/90 text-background" 
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                Choose {plan.name}
              </Button>
            </div>
          ))}
        </div>

        {/* Startup Suite Banner */}
        <div className="mt-24 max-w-5xl mx-auto glass rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-secondary/10 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="font-heading font-bold text-3xl text-white mb-4">
                Startup Suite Franchise
              </h3>
              <p className="text-muted-foreground mb-6">
                Ready to launch your own AI Nail Art salon? Get our complete "Business in a Box" solution including hardware, software, training, and marketing materials.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-white"><Check className="w-4 h-4 text-secondary" /> Full Hardware Setup</li>
                <li className="flex items-center gap-2 text-sm text-white"><Check className="w-4 h-4 text-secondary" /> Operational Training</li>
                <li className="flex items-center gap-2 text-sm text-white"><Check className="w-4 h-4 text-secondary" /> Marketing Assets</li>
                <li className="flex items-center gap-2 text-sm text-white"><Check className="w-4 h-4 text-secondary" /> Exclusive Territory</li>
              </ul>
            </div>
            <div>
              <Button className="bg-white text-background hover:bg-gray-200 font-bold rounded-full px-8 py-6 text-lg">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
