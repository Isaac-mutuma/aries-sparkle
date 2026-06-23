import { Sparkles, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Sofa, BedDouble, Flame, Home as HomeIcon, Droplets, HardHat,
  ShieldCheck, Wallet, Users, Zap, Clock, Award,
  Star, Facebook, Instagram, Mail, MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { useState, type FormEvent } from "react";

import { Navbar } from "@/components/site/Navbar";
import { WhatsAppButton, WHATSAPP_URL } from "@/components/site/WhatsAppButton";

import heroImg from "@/assets/hero.jpg";
import upholsteryImg from "@/assets/upholstery.jpg";
import kitchenImg from "@/assets/kitchen.jpg";
import mattressImg from "@/assets/mattress.jpg";
import sofaCompareImg from "@/assets/after-sofa.jpg";

const services = [
  { icon: Sofa, title: "Upholstery Cleaning", desc: "Deep cleaning for sofas, chairs, and curtains — restoring fabrics to like-new." },
  { icon: BedDouble, title: "Mattress Deep Cleaning", desc: "Hot-extraction cleaning that removes dust mites, allergens, and stains." },
  { icon: Flame, title: "Gas & Oven Cleaning", desc: "Degreasing of stovetops, ovens, and hoods — safe, food-grade products." },
  { icon: HomeIcon, title: "Residential Cleaning", desc: "Top-to-bottom home cleaning by a vetted, professional team." },
  { icon: Droplets, title: "Steam Cleaning", desc: "High-temperature steam sanitization for carpets, tiles, and surfaces." },
  { icon: HardHat, title: "Post-Construction", desc: "Dust, debris, and paint removal so your space is move-in ready." },
];

const features = [
  { icon: Award, title: "Professional Equipment", desc: "Industry-grade machines and eco-safe detergents for spotless results." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Transparent quotes with no hidden fees — premium quality, fair price." },
  { icon: Users, title: "Trusted & Reliable Team", desc: "Trained, vetted, and uniformed cleaners you can welcome home." },
  { icon: Zap, title: "Fast Response", desc: "Same-day quotes and quick turnaround across Kiambu County." },
  { icon: Clock, title: "24/7 Availability", desc: "Open around the clock — book a cleaning whenever it suits you." },
  { icon: ShieldCheck, title: "Deep Cleaning Experts", desc: "Years of experience tackling the toughest stains and surfaces." },
];

const gallery = [
  { img: sofaCompareImg, label: "Sofa Restoration" },
  { img: upholsteryImg, label: "Upholstery Refresh" },
  { img: kitchenImg, label: "Kitchen Deep Clean" },
  { img: mattressImg, label: "Mattress Sanitization" },
];

const testimonials = [
  { name: "Wanjiru K.", role: "Ruiru, Kiambu", text: "My sofa looks brand new! The team was punctual, polite and incredibly thorough. Worth every shilling." },
  { name: "Brian O.", role: "Kikuyu", text: "Booked a post-construction clean for our new home. They left it spotless — even the windows were sparkling." },
  { name: "Mercy N.", role: "Thika Road", text: "I had no idea my mattress could look this clean. Friendly service and great pricing. Highly recommended." },
];

export function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pt-24 overflow-hidden">
      <img
        src={heroImg}
        alt="Spotless modern living room cleaned by Aries Cleaning Services"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 w-full">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-[--color-aqua-soft] px-4 py-1.5 text-xs font-medium text-[--color-navy] ring-1 ring-primary/20">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Kiambu County's Trusted Cleaners
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-[--color-navy]">
            Professional Deep Cleaning <br />
            <span className="text-gradient-aqua">You Can Trust</span>
          </h1>
          <p className="mt-6 text-lg text-[--color-navy]/70 max-w-xl">
            Affordable, reliable, and professional upholstery, mattress, steam, and
            residential cleaning services in Kiambu County and surrounding areas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7 h-12 gradient-aqua text-white shadow-glow">
              <a href="#contact">
                Book a Cleaning <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-7 h-12 border-2 border-[#25D366] text-[#1ea952] hover:bg-[#25D366] hover:text-white"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "500+", v: "Homes cleaned" },
              { k: "24/7", v: "Availability" },
              { k: "5★", v: "Rated service" },
            ].map((s) => (
              <div key={s.v}>
                <div className="text-2xl font-semibold text-[--color-navy]">{s.k}</div>
                <div className="text-xs text-[--color-navy]/60">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <img
            src={upholsteryImg}
            alt="Aries Cleaning Services professional cleaner at work"
            width={1024}
            height={768}
            loading="lazy"
            className="rounded-3xl shadow-soft w-full"
          />
          <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-soft p-5 hidden sm:flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl gradient-aqua flex items-center justify-center text-white">
              <ShieldCheck />
            </div>
            <div>
              <div className="text-sm font-semibold text-[--color-navy]">Eco-friendly</div>
              <div className="text-xs text-[--color-navy]/60">Safe for kids & pets</div>
            </div>
          </div>
        </div>
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">About Us</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[--color-navy]">
            Cleaning done with <span className="text-gradient-aqua">care & precision.</span>
          </h2>
          <p className="mt-6 text-[--color-navy]/70 text-lg leading-relaxed">
            Aries Cleaning Services provides reliable and affordable professional cleaning
            across Kiambu County. From upholstery and mattresses to entire homes,
            our team brings sharp attention to detail, eco-friendly products, and
            commercial-grade equipment to every visit.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Meticulous attention to detail",
              "Customer satisfaction guaranteed",
              "Eco-friendly cleaning solutions",
              "Professional, commercial-grade equipment",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[--color-navy]/80">
                <span className="mt-1 h-5 w-5 rounded-full bg-[--color-aqua-soft] flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-[--color-aqua-soft]/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Our Services</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[--color-navy]">
            A spotless solution for <span className="text-gradient-aqua">every space.</span>
          </h2>
          <p className="mt-4 text-[--color-navy]/70">
            Tailored cleaning packages for homes, sofas, mattresses, kitchens and more.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <Card
              key={title}
              className="group p-7 rounded-3xl border-border/60 bg-red hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-14 w-14 rounded-2xl bg-[--color-aqua-soft] text-primary flex items-center justify-center">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[--color-navy]">{title}</h3>
              <p className="mt-2 text-sm text-[--color-navy]/65 leading-relaxed">{desc}</p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center text-sm font-semibold text-primary hover:gap-2 gap-1 transition-all"
              >
                Learn More <ArrowRight className="h-4 w-4" />
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Why Choose Us</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[--color-navy]">
            The details that make us <span className="text-gradient-aqua">different.</span>
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group p-7 rounded-3xl border border-border/70 bg-white hover:bg-[--color-navy] hover:text-red transition-all duration-300 hover:shadow-glow"
            >
              <div className="h-12 w-12 rounded-xl gradient-aqua text-white flex items-center justify-center">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm opacity-70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-[--color-aqua-soft]/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Before & After</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[--color-navy]">
            Real transformations, <span className="text-gradient-aqua">real results.</span>
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gallery.map((g, i) => (
            <div
              key={g.label}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${
                i === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square" : "aspect-[4/5]"
              }`}
            >
              <img
                src={g.img}
                alt={g.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[--color-navy]/80 via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-xs uppercase tracking-widest opacity-80">Aries Cleaning</div>
                <div className="text-lg font-semibold">{g.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-[--color-navy]">
            Loved by clients across <span className="text-gradient-aqua">Kiambu.</span>
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-7 rounded-3xl border-border/60 bg-white shadow-soft">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-[--color-navy]/80 leading-relaxed">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full gradient-aqua text-white flex items-center justify-center font-semibold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-[--color-navy]">{t.name}</div>
                  <div className="text-xs text-[--color-navy]/60">{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.79a8.16 8.16 0 0 0 4.77 1.52V6.86a4.84 4.84 0 0 1-1.84-.17z" />
    </svg>
  );
}

function Contact() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const service = data.get("service");
    const message = `Hello Aries Cleaning Services, I'm ${name}. I'd like to book: ${service}. ${data.get("message") || ""}`;
    setTimeout(() => {
      toast.success("Thanks! Opening WhatsApp to confirm your booking…");
      window.open(`https://wa.me/254701628834?text=${encodeURIComponent(message)}`, "_blank");
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 500);
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[--color-navy] text-white relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start">
          <div className="rounded-[2rem] border border-white/10 bg-white p-8 shadow-soft text-black">
            <span className="text-xs uppercase tracking-[0.2em] text-[--color-aqua] font-semibold">Contact Info</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl text-[--color-navy]">Ready to book? Reach out now.</h2>
            <p className="mt-4 text-black/70 max-w-xl">Choose a service and send us your contact details. We&apos;ll get back to you quickly with availability and pricing.</p>

            <div className="mt-10 space-y-4">
              <div className="flex gap-4 rounded-3xl bg-black/10 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[--color-aqua] text-[--color-navy]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-turquoise/60">Phone</div>
                  <div className="mt-1 text-lg font-semibold">0701 628 834</div>
                </div>
              </div>

              <div className="flex gap-4 rounded-3xl bg-black/10 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[--color-aqua] text-[--color-navy]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-turquoise/60">Location</div>
                  <div className="mt-1 text-lg font-semibold">Kiambu County, Kenya</div>
                </div>
              </div>

              <div className="flex gap-4 rounded-3xl bg-black/10 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[--color-aqua] text-[--color-navy]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-turquoise/60">Hours</div>
                  <div className="mt-1 text-lg font-semibold">Open 24 Hours</div>
                </div>
              </div>
            </div>
          </div>

          <Card className="p-8 rounded-[2rem] bg-white text-black shadow-glow border-0">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-black/70 font-semibold">Book a callback</span>
              <h3 className="text-3xl sm:text-4xl font-semibold text-black">Send us your details</h3>
              <p className="text-sm text-black/70">Fill in your name, phone number, and select the cleaning service you need.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-5 mt-6">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required placeholder="Name" className="mt-2 h-12 rounded-xl" />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" required placeholder="07XX XXX XXX" className="mt-2 h-12 rounded-xl" />
              </div>

              <div>
                <Label htmlFor="service">Service Needed</Label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="mt-2 w-full h-12 rounded-xl border border-input bg-white px-3 text-sm text-[--color-navy]"
                >
                  <option value="" disabled>Select a service</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-12 rounded-full bg-[#d7b033] text-white font-semibold shadow-glow"
              >
                {submitting ? "Sending…" : "Request Callback"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[--color-navy] text-black/80 border-t border-black/15">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-9 w-9 rounded-xl gradient-aqua flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </span>
            <span className="font-semibold text-black">Aries Cleaning</span>
          </div>
          <p className="mt-4 text-sm text-00B3D4/60 max-w-xs">
            Premium, eco-friendly cleaning services across Kiambu County and surrounding areas.
          </p>
        </div>
        <div>
          <h4 className="text-00B3D4 font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["About", "Services", "Gallery", "Contact"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-[#00b3d4]">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-00B3D4 font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}><a href="#services" className="hover:text-[#00b3d4]">{s.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-00B3D4 font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-black">
            <li className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#00b3d4]/15 text-[#00b3d4]">
                <Phone className="h-4 w-4" />
              </span>
              0701 628 834
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#00b3d4]/15 text-[#00b3d4]">
                <Mail className="h-4 w-4" />
              </span>
              hello@ariescleaning.co.ke
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#00b3d4]/15 text-[#00b3d4]">
                <MapPin className="h-4 w-4" />
              </span>
              Kiambu County, Kenya
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#00b3d4]/15 text-[#00b3d4]">
                <Clock className="h-4 w-4" />
              </span>
              Open 24 Hours
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/50">
          <span>© {new Date().getFullYear()} Aries Cleaning Services. All rights reserved.</span>
          <span>Crafted with care in Kiambu County</span>
        </div>
      </div>
    </footer>
  );
}
