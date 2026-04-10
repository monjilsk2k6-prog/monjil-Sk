import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Building2, FileText, CheckCircle, ShieldCheck } from "lucide-react";

export default function Business() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Business Verification</h1>
          <p className="text-lg text-slate-600">
            Register your business numbers to prevent them from being marked as spam and build trust with your customers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl font-bold mb-6">Why verify your business?</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-blue-100 p-3 rounded-lg h-fit">
                  <ShieldCheck className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Prevent Spam Flags</h3>
                  <p className="text-slate-600">Ensure your legitimate business calls aren't blocked or flagged as spam by telecom operators or third-party apps.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-lg h-fit">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Build Customer Trust</h3>
                  <p className="text-slate-600">Verified numbers show a "Verified Business" badge in our lookup tool, increasing answer rates.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-purple-100 p-3 rounded-lg h-fit">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Compliance Ready</h3>
                  <p className="text-slate-600">Stay compliant with TRAI regulations regarding commercial communication.</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-slate-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Apply for Verification</CardTitle>
              <CardDescription>Submit your details and our team will review your application within 24-48 hours.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Company Name</label>
                  <Input placeholder="Acme Corp Pvt Ltd" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">GSTIN / CIN</label>
                  <Input placeholder="Enter GST or CIN number" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Official Email</label>
                  <Input type="email" placeholder="you@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Numbers to Verify (Comma separated)</label>
                  <textarea 
                    className="flex w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    rows={3}
                    placeholder="+91 9876543210, +91 9876543211"
                  />
                </div>
                <Button className="w-full h-12 text-lg mt-4" type="button">Submit Application</Button>
                <p className="text-xs text-slate-500 text-center mt-4">
                  By submitting, you agree to our verification terms and conditions.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
