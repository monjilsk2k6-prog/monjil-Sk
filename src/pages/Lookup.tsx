import { useSearchParams, Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShieldAlert, ShieldCheck, MapPin, Smartphone, Activity, AlertTriangle } from "lucide-react";

// Mock data generator based on prefix
const generateMockData = (phone: string) => {
  const prefix = parseInt(phone.substring(0, 4));
  
  let operator = "Unknown";
  if (prefix >= 9000 && prefix <= 9999) operator = "Airtel";
  else if (prefix >= 8000 && prefix <= 8999) operator = "Jio";
  else if (prefix >= 7000 && prefix <= 7999) operator = "Vi";
  else operator = "BSNL";

  const circles = ["Delhi", "Mumbai", "Maharashtra & Goa", "Karnataka", "Tamil Nadu", "Andhra Pradesh", "Gujarat"];
  const circle = circles[prefix % circles.length];

  const spamScore = Math.floor((prefix % 100) / 100 * 100); // 0-99
  
  return {
    number: `+91 ${phone.substring(0, 5)} ${phone.substring(5)}`,
    operator,
    circle,
    simType: "GSM / 4G LTE",
    spamScore,
    isDND: prefix % 2 === 0,
    status: "Active",
    lastChecked: new Date().toISOString().split('T')[0]
  };
};

export default function Lookup() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPhone = searchParams.get("phone") || "";
  
  const [phoneInput, setPhoneInput] = useState(initialPhone);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof generateMockData> | null>(null);

  useEffect(() => {
    if (initialPhone && initialPhone.length === 10) {
      handleLookup(initialPhone);
    }
  }, [initialPhone]);

  const handleLookup = (phoneToLookup: string) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResult(generateMockData(phoneToLookup));
      setIsLoading(false);
    }, 800);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.length === 10) {
      setSearchParams({ phone: phoneInput });
      handleLookup(phoneInput);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Mobile Number Lookup</h1>
          <p className="text-slate-600">Enter any 10-digit Indian mobile number to view public metadata.</p>
        </div>

        <Card className="mb-8 border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 flex items-center">
                <span className="absolute left-4 text-slate-500 font-medium">+91</span>
                <Input 
                  type="tel" 
                  placeholder="Enter 10-digit number" 
                  className="pl-12 h-12 text-lg"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  maxLength={10}
                  required
                />
              </div>
              <Button type="submit" disabled={isLoading || phoneInput.length !== 10} className="h-12 px-8">
                {isLoading ? "Searching..." : <><Search className="mr-2 h-4 w-4" /> Lookup</>}
              </Button>
            </form>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {result && !isLoading && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader className="pb-4 border-b border-slate-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardDescription>Number Details</CardDescription>
                      <CardTitle className="text-2xl mt-1">{result.number}</CardTitle>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {result.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <dl className="divide-y divide-slate-100">
                    <div className="px-6 py-4 flex justify-between items-center">
                      <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                        <Activity className="h-4 w-4" /> Operator
                      </dt>
                      <dd className="text-sm font-semibold text-slate-900">{result.operator}</dd>
                    </div>
                    <div className="px-6 py-4 flex justify-between items-center">
                      <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> Telecom Circle
                      </dt>
                      <dd className="text-sm font-semibold text-slate-900">{result.circle}</dd>
                    </div>
                    <div className="px-6 py-4 flex justify-between items-center">
                      <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                        <Smartphone className="h-4 w-4" /> SIM Type
                      </dt>
                      <dd className="text-sm font-semibold text-slate-900">{result.simType}</dd>
                    </div>
                    <div className="px-6 py-4 flex justify-between items-center">
                      <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4" /> DND Status
                      </dt>
                      <dd className="text-sm font-semibold text-slate-900">
                        {result.isDND ? "Active (Do Not Disturb)" : "Inactive"}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-4 items-start">
                <ShieldAlert className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900">Privacy Notice</h4>
                  <p className="text-sm text-blue-800 mt-1">
                    This data is sourced from public numbering plan allocations and crowdsourced reports. We do not provide exact location tracking, owner names, or private information.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Spam Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center justify-center py-4">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-slate-100"
                          strokeWidth="3"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className={result.spamScore > 70 ? "text-red-500" : result.spamScore > 30 ? "text-yellow-500" : "text-green-500"}
                          strokeDasharray={`${result.spamScore}, 100`}
                          strokeWidth="3"
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-3xl font-bold text-slate-900">{result.spamScore}</span>
                        <span className="text-xs text-slate-500">/ 100</span>
                      </div>
                    </div>
                    <p className="mt-4 text-center text-sm font-medium">
                      {result.spamScore > 70 ? (
                        <span className="text-red-600 flex items-center gap-1"><AlertTriangle className="h-4 w-4"/> High Spam Risk</span>
                      ) : result.spamScore > 30 ? (
                        <span className="text-yellow-600">Moderate Risk</span>
                      ) : (
                        <span className="text-green-600">Low Spam Risk</span>
                      )}
                    </p>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
                      Report as Spam
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
