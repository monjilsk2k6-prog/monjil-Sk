import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Simple, transparent API pricing</h1>
          <p className="text-lg text-slate-600">
            Integrate our powerful number lookup API into your application. Pay only for what you use.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <Card className="border-slate-200 shadow-sm flex flex-col">
            <CardHeader>
              <CardTitle className="text-2xl">Developer</CardTitle>
              <CardDescription>Perfect for testing and small projects.</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">₹0</span>
                <span className="text-slate-500"> / month</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">100 API calls per month</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">Basic metadata (Operator, Circle)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">Community support</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">Get Started Free</Button>
            </CardFooter>
          </Card>

          {/* Pro Tier */}
          <Card className="border-blue-600 shadow-md relative flex flex-col">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium tracking-wide uppercase">
              Most Popular
            </div>
            <CardHeader>
              <CardTitle className="text-2xl text-blue-600">Business</CardTitle>
              <CardDescription>For growing startups and businesses.</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">₹999</span>
                <span className="text-slate-500"> / month</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">10,000 API calls per month</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">Full metadata + Spam Score</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">DND Status Check</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">Email support</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Subscribe Now</Button>
            </CardFooter>
          </Card>

          {/* Enterprise Tier */}
          <Card className="border-slate-200 shadow-sm flex flex-col">
            <CardHeader>
              <CardTitle className="text-2xl">Enterprise</CardTitle>
              <CardDescription>For large scale operations.</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">Custom</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">Unlimited API calls</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">Dedicated account manager</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">SLA guarantee (99.99%)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                  <span className="text-slate-600">Custom integrations</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">Contact Sales</Button>
            </CardFooter>
          </Card>
        </div>

        {/* FAQ */}
        <div className="mt-32 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Is this legal?</h3>
              <p className="text-slate-600">Yes. We only provide data based on public numbering plan allocations by TRAI and crowdsourced spam reports. We do not provide private subscriber information or exact location tracking.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">How accurate is the spam score?</h3>
              <p className="text-slate-600">Our spam score is highly accurate, relying on a combination of machine learning algorithms analyzing call patterns and thousands of daily user reports.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Can I upgrade or downgrade my plan?</h3>
              <p className="text-slate-600">Absolutely. You can change your plan at any time from your dashboard. Changes will be reflected in your next billing cycle.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
