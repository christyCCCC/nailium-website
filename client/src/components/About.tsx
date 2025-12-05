import { Heart, Leaf, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative bg-black/20">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="text-xs font-medium tracking-wider uppercase text-white">Our Story</span>
            </div>
            
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-8">
              Technology in the Hands of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Artists</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                In the past, nail art creation required innate talent, years of practice, and a bit of luck. But at NAILIUM, we believe that every woman possesses her own unique aesthetic and power.
              </p>
              <p>
                We use AI to liberate creative limitations, premium content to elevate professional images, and true colors to present every bit of confidence.
              </p>
              <p className="text-white font-medium">
                Because art is not a privilege for the few. The fingertips are a stage that everyone deserves to own.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <Users className="w-8 h-8 text-primary mb-4" />
                <h4 className="font-bold text-white mb-2">Woman Up</h4>
                <p className="text-sm text-muted-foreground">Empowering female entrepreneurship through technology.</p>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <Heart className="w-8 h-8 text-secondary mb-4" />
                <h4 className="font-bold text-white mb-2">Care Nails</h4>
                <p className="text-sm text-muted-foreground">Supporting skill training for underprivileged women.</p>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <Leaf className="w-8 h-8 text-green-400 mb-4" />
                <h4 className="font-bold text-white mb-2">Green Nails</h4>
                <p className="text-sm text-muted-foreground">Promoting sustainable and eco-friendly practices.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-full blur-3xl opacity-20"></div>
            <div className="relative glass p-8 rounded-3xl border border-white/10">
              <div className="flex items-center justify-center mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary p-[2px]">
                  <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                    <span className="font-heading font-bold text-4xl text-white">N</span>
                  </div>
                </div>
              </div>
              <blockquote className="text-center">
                <p className="font-heading text-2xl md:text-3xl font-medium text-white mb-6">
                  "Print Your Art. <br/> Own Your Style."
                </p>
                <footer className="text-muted-foreground">
                  — The NAILIUM Vision
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
