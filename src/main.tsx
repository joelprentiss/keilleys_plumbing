import React from "react";
import ReactDOM from "react-dom/client";
import {
  Bath,
  Check,
  Droplets,
  Gauge,
  Home,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShowerHead,
  Star,
  Wrench,
  X,
} from "lucide-react";
import "./styles.css";

const phoneDisplay = "(512) 419-8553";
const phoneHref = "tel:5124198553";
const navItems = ["Home", "Services", "Reviews", "About", "Contact"];

const services = [
  {
    title: "Leak Repair",
    description: "Help identifying and fixing leaks before they create bigger damage.",
    icon: Droplets,
  },
  {
    title: "Water Heater Service",
    description: "Support for water heater issues, low hot water flow, and draining or repair needs.",
    icon: Gauge,
  },
  {
    title: "Faucet Replacement",
    description: "Kitchen and bathroom faucet replacement and repair.",
    icon: Wrench,
  },
  {
    title: "Drain & Flow Issues",
    description: "Help diagnosing low water flow, slow drains, and general plumbing problems.",
    icon: ShowerHead,
  },
  {
    title: "Bathroom Plumbing",
    description: "Toilets, tubs, sinks, showers, and related repair needs.",
    icon: Bath,
  },
  {
    title: "Kitchen Plumbing",
    description: "Faucets, sinks, garbage disposal connections, and common kitchen plumbing issues.",
    icon: Home,
  },
  {
    title: "General Plumbing Repairs",
    description: "Local plumbing repair support for everyday plumbing problems.",
    icon: Wrench,
  },
  {
    title: "Plumbing Diagnostics",
    description: "Professional troubleshooting to identify the source of plumbing issues.",
    icon: Gauge,
  },
];

const reviewHighlights = [
  "Quick and friendly service",
  "Professional and courteous technicians",
  "Helpful explanations during repairs",
  "Walked customers through water heater issues",
];

const reviewThemes = [
  {
    title: "Quick Diagnosis",
    text: "Customers mention fast diagnosis and helpful explanations.",
  },
  {
    title: "Professional Technicians",
    text: "Customers mention punctual, professional, and courteous service.",
  },
  {
    title: "Water Heater Help",
    text: "Customers mention support with water heater issues and low hot water flow.",
  },
  {
    title: "Helpful Service",
    text: "Customers mention technicians answering questions and explaining the work.",
  },
];

const commonProblems = [
  "Leaking pipes or fixtures",
  "No hot water",
  "Low hot water flow",
  "Faucet replacement",
  "Water heater concerns",
  "Toilet issues",
  "Kitchen sink problems",
  "Bathroom plumbing repairs",
  "Plumbing inspections and diagnosis",
];

const imageUrls = {
  hero: "/images/plumber-under-sink.png",
  sink: "/images/plumber-under-sink.png",
  heater: "/images/plumber-under-sink.png",
};

function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/95 text-white shadow-lg shadow-navy/10 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="Keillys Plumbing home">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-white text-navy">
            <Wrench size={23} strokeWidth={2.5} />
          </span>
          <span>
            <span className="block text-base font-extrabold leading-tight tracking-wide">Keillys Plumbing</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-sky-100">LLC</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sky-50 transition hover:text-white">
              {item}
            </a>
          ))}
        </nav>

        <a
          href={phoneHref}
          className="hidden items-center gap-2 rounded-md bg-teal px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#0b8683] lg:inline-flex"
        >
          <Phone size={18} />
          Call Now
        </a>

        <button
          className="grid h-11 w-11 place-items-center rounded-md border border-white/20 lg:hidden"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy px-4 pb-5 pt-2 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1 text-base font-semibold" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-md px-2 py-3 text-sky-50"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href={phoneHref} className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-teal px-5 py-3 font-extrabold">
              <Phone size={18} />
              Call {phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
}) {
  const variants = {
    primary: "bg-teal text-white hover:bg-[#0b8683] shadow-soft",
    secondary: "bg-white text-navy ring-1 ring-slate-200 hover:bg-sky-50",
    light: "bg-white/12 text-white ring-1 ring-white/25 hover:bg-white/20",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-base font-extrabold transition ${variants[variant]}`}
    >
      {children}
    </a>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy pt-28 text-white sm:pt-32">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,47,87,0.97),rgba(11,47,87,0.88)_48%,rgba(19,95,159,0.68))]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8 lg:pb-20">
        <div className="min-w-0 max-w-2xl">
          <h1 className="max-w-full text-3xl font-black leading-[1.08] sm:text-5xl lg:text-6xl">
            <span className="block">Reliable Plumbing</span>
            <span className="block">Service in</span>
            <span className="block">Bartlett, TX</span>
          </h1>
          <p className="mt-5 max-w-[calc(100vw-2rem)] text-lg leading-8 text-sky-50 sm:max-w-xl sm:text-xl">
            Local plumbing help for leaks, water heaters, faucets, low water flow, and general plumbing repairs.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={phoneHref}>
              <Phone size={19} />
              Call {phoneDisplay}
            </ButtonLink>
            <ButtonLink href="#contact" variant="light">
              Request Service
            </ButtonLink>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["4.3 Google Rating", "56 Local Reviews", "Serving Bartlett & Nearby Areas"].map((point) => (
              <div key={point} className="rounded-md border border-white/15 bg-white/10 p-4">
                <p className="text-sm font-extrabold text-white">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="overflow-hidden rounded-lg border-8 border-white shadow-2xl">
            <img
              src={imageUrls.hero}
              alt="Residential plumbing repair work"
              className="h-[360px] w-full object-cover sm:h-[430px] lg:h-[520px]"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 rounded-md bg-white p-5 text-ink shadow-soft sm:left-auto sm:w-80">
            <div className="flex items-center gap-2 text-amber-500" aria-label="4.3 star Google rating">
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={18} fill="currentColor" className={index === 4 ? "opacity-45" : ""} />
              ))}
              <span className="ml-1 text-sm font-extrabold text-ink">4.3</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-600">56 Google reviews from local customers</p>
          </div>
        </div>
      </div>
      <div className="relative h-12 bg-white" />
    </section>
  );
}

function TrustSection() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue">Review highlights</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">Trusted by local homeowners</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              Keillys Plumbing is a Bartlett business with a visible local review history and practical help for common home plumbing needs.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {reviewHighlights.map((highlight) => (
              <div key={highlight} className="flex items-start gap-3 rounded-md border border-slate-200 bg-cloud p-5">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal text-white">
                  <Check size={15} strokeWidth={3} />
                </span>
                <p className="font-bold text-ink">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-cloud py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">Plumbing Services for Homes and Properties</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Straightforward help for the plumbing issues homeowners run into most often.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-blue/10 text-blue">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-ink">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Problems() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <div className="overflow-hidden rounded-lg shadow-soft">
          <img src={imageUrls.sink} alt="Plumber working near a sink" className="h-[360px] w-full object-cover" />
        </div>
        <div>
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">Plumbing Problems We Can Help With</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {commonProblems.map((problem) => (
              <div key={problem} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal text-white">
                  <Check size={16} strokeWidth={3} />
                </span>
                <span className="font-semibold text-slate-700">{problem}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-md bg-navy p-6 text-white">
            <p className="text-xl font-extrabold">Not sure what the issue is?</p>
            <p className="mt-2 text-sky-50">Call and describe the problem.</p>
            <a href={phoneHref} className="mt-5 inline-flex items-center gap-2 rounded-md bg-teal px-5 py-3 font-extrabold">
              <Phone size={18} />
              Call {phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="bg-navy py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Serving Bartlett and Nearby Communities</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-sky-50">
            Keillys Plumbing, LLC is located in Bartlett, Texas and serves homeowners and property owners in Bartlett and nearby areas.
          </p>
          <div className="mt-7 flex items-start gap-3 text-sky-50">
            <MapPin className="mt-1 text-teal" size={24} />
            <p className="text-lg font-bold">
              7050 FM 972
              <br />
              Bartlett, TX 76511
            </p>
          </div>
        </div>
        <div className="rounded-lg border border-white/15 bg-white/10 p-5">
          <div className="grid min-h-[280px] place-items-center rounded-md bg-[radial-gradient(circle_at_30%_20%,rgba(15,157,154,0.35),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))] p-8 text-center">
            <div>
              <MapPin className="mx-auto text-teal" size={44} />
              <p className="mt-4 text-2xl font-black">Bartlett, TX</p>
              <p className="mt-2 text-sky-50">Local service area placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">What Customers Mention</h2>
            <p className="mt-4 text-lg text-slate-600">Review-based themes, summarized without fake names or invented testimonials.</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-cloud px-5 py-4">
            <p className="font-black text-ink">4.3 stars from 56 Google reviews</p>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reviewThemes.map((theme) => (
            <article key={theme.title} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
              <Star className="text-amber-500" size={24} fill="currentColor" />
              <h3 className="mt-5 text-xl font-extrabold text-ink">{theme.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{theme.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutProcess() {
  return (
    <section id="about" className="bg-cloud py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:px-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">Local Plumbing Help You Can Call</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Keillys Plumbing, LLC provides local plumbing service from Bartlett, Texas. The company helps homeowners and property owners with common plumbing repairs, diagnostics, water heater issues, faucet replacement, and general plumbing needs.
          </p>
          <img src={imageUrls.heater} alt="Technician working near home service equipment" className="mt-8 h-72 w-full rounded-lg object-cover shadow-soft" />
        </div>
        <div className="rounded-lg bg-white p-6 shadow-soft sm:p-8">
          <h2 className="text-2xl font-black text-ink">How Service Works</h2>
          <div className="mt-6 grid gap-5">
            {[
              ["1", "Call or Request Service", "Tell the team what plumbing issue you’re dealing with."],
              ["2", "Get the Problem Diagnosed", "A technician reviews the issue and explains the next steps."],
              ["3", "Get the Repair Handled", "The repair or installation is completed as clearly and professionally as possible."],
            ].map(([step, title, text]) => (
              <div key={step} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-blue text-lg font-black text-white">{step}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{title}</h3>
                  <p className="mt-1 leading-7 text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <section id="contact" className="bg-white py-16 pb-28 sm:py-20 lg:pb-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">Need a Plumber? Contact Keillys Plumbing</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Call for service or send a request with a few details about the plumbing issue.
          </p>
          <div className="mt-8 grid gap-4">
            <a href={phoneHref} className="flex items-center gap-4 rounded-md bg-navy p-5 text-white transition hover:bg-blue">
              <Phone className="text-teal" size={26} />
              <span>
                <span className="block text-sm font-bold text-sky-100">Phone</span>
                <span className="block text-xl font-black">{phoneDisplay}</span>
              </span>
            </a>
            <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-cloud p-5">
              <MapPin className="mt-1 text-blue" size={26} />
              <p className="font-bold text-ink">7050 FM 972, Bartlett, TX 76511</p>
            </div>
            <a href="https://keillysplumbing.com" className="flex items-center gap-4 rounded-md border border-slate-200 bg-cloud p-5 text-ink hover:border-blue">
              <Mail className="text-blue" size={26} />
              <span className="font-bold">keillysplumbing.com</span>
            </a>
          </div>
        </div>

        <form
          className="rounded-lg border border-slate-200 bg-cloud p-5 shadow-soft sm:p-7"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-ink">
              Name
              <input className="rounded-md border border-slate-300 bg-white px-4 py-3 text-base font-medium outline-none ring-blue/20 transition focus:ring-4" name="name" type="text" autoComplete="name" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-ink">
              Phone
              <input className="rounded-md border border-slate-300 bg-white px-4 py-3 text-base font-medium outline-none ring-blue/20 transition focus:ring-4" name="phone" type="tel" autoComplete="tel" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-ink">
              Email
              <input className="rounded-md border border-slate-300 bg-white px-4 py-3 text-base font-medium outline-none ring-blue/20 transition focus:ring-4" name="email" type="email" autoComplete="email" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-ink">
              Service Needed
              <select className="rounded-md border border-slate-300 bg-white px-4 py-3 text-base font-medium outline-none ring-blue/20 transition focus:ring-4" name="service">
                <option>Leak repair</option>
                <option>Water heater service</option>
                <option>Faucet replacement</option>
                <option>Drain or flow issue</option>
                <option>Bathroom plumbing</option>
                <option>Kitchen plumbing</option>
                <option>Plumbing diagnostics</option>
                <option>General repair</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold text-ink sm:col-span-2">
              Brief Description of Problem
              <textarea className="min-h-32 rounded-md border border-slate-300 bg-white px-4 py-3 text-base font-medium outline-none ring-blue/20 transition focus:ring-4" name="description" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-ink sm:col-span-2">
              Preferred Contact Method
              <select className="rounded-md border border-slate-300 bg-white px-4 py-3 text-base font-medium outline-none ring-blue/20 transition focus:ring-4" name="contactMethod">
                <option>Phone</option>
                <option>Email</option>
                <option>Either is fine</option>
              </select>
            </label>
          </div>
          {submitted && (
            <p className="mt-5 rounded-md border border-teal/30 bg-white px-4 py-3 text-sm font-bold text-ink">
              Thanks. This demo form is ready for backend integration; please call for the fastest response.
            </p>
          )}
          <button type="submit" className="mt-6 w-full rounded-md bg-teal px-5 py-4 text-base font-extrabold text-white transition hover:bg-[#0b8683]">
            Request Service
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-xl font-black">Keillys Plumbing, LLC</p>
          <p className="mt-2 text-slate-300">Local plumbing service in Bartlett, TX</p>
          <p className="mt-2 text-slate-300">7050 FM 972, Bartlett, TX 76511</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <a href={phoneHref} className="font-black text-white">{phoneDisplay}</a>
          <nav className="flex flex-wrap gap-4 text-sm font-semibold text-slate-300" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl px-4 text-sm text-slate-400 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Keillys Plumbing, LLC. All rights reserved.
      </div>
    </footer>
  );
}

function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-navy p-3 shadow-2xl lg:hidden">
      <a href={phoneHref} className="flex items-center justify-center gap-2 rounded-md bg-teal px-5 py-3 text-base font-extrabold text-white">
        <Phone size={19} />
        Call {phoneDisplay}
      </a>
    </div>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <Problems />
        <ServiceArea />
        <Reviews />
        <AboutProcess />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
