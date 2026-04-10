import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShieldCheck, Zap, Database, CheckCircle2 } from "lucide-react";
import React, { useState } from "react";

export default function Home() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      navigate(`/lookup?phone=${phone}`);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-24 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-slate-950"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <ShieldCheck className="h-4 w-4" />
            <span>100% Legal & Compliant Public Metadata</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Verify Indian Mobile <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Numbers Instantly
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Access telecom operator, circle, SIM type, and spam risk scores. Built for businesses and individuals to verify identities safely and legally.
          </p>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1 flex items-center">
              <span className="absolute left-4 text-slate-400 font-medium">+91</span>
              <Input 
                type="tel" 
                placeholder="Enter 10-digit mobile number" 
                className="pl-12 h-14 bg-white/10 border-transparent text-white placeholder:text-slate-500 focus-visible:ring-blue-500 text-lg rounded-xl"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
                required
              />
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 rounded-xl text-lg font-semibold bg-blue-600 hover:bg-blue-500">
              <Search className="mr-2 h-5 w-5" />
              Lookup
            </Button>
          </form>
          <p className="text-xs text-slate-500 mt-4">
            By searching, you agree to our Terms of Service. No exact location tracking provided.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need to know</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We aggregate public numbering plan data and crowdsourced spam reports to give you a complete picture.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <Database className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Telecom Metadata</h3>
              <p className="text-slate-600">
                Instantly identify the current telecom operator (Jio, Airtel, Vi, BSNL) and the registered telecom circle/state.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Spam Risk Score</h3>
              <p className="text-slate-600">
                Protect yourself from fraud. Our algorithms analyze call patterns and user reports to assign a spam probability score.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Developer API</h3>
              <p className="text-slate-600">
                Integrate our lightning-fast REST API into your CRM, onboarding flow, or application with 99.99% uptime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-semibold text-slate-800 mb-8">Trusted by forward-thinking companies</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Placeholder logos */}
            <div className="text-xl font-bold font-serif">Acme Corp</div>
            <div className="text-xl font-bold font-sans tracking-widest">GLOBEX</div>
            <div className="text-xl font-bold italic">Soylent</div>
            <div className="text-xl font-bold uppercase">Initech</div>
            <div className="text-xl font-bold">Umbrella</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to verify numbers at scale?</h2>
          <p className="text-blue-100 text-lg mb-10">
            Join thousands of businesses using IndiaNum to reduce fraud, improve delivery rates, and clean their databases.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/pricing">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 h-14 px-8 text-lg w-full sm:w-auto">
                View API Pricing
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-blue-400 text-blue-600 hover:bg-blue-700 hover:text-white h-14 px-8 text-lg w-full sm:w-auto">
                Contact Sales
              </Button>
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-blue-200">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> No credit card required</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> 100 free API calls/mo</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Cancel anytime</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
