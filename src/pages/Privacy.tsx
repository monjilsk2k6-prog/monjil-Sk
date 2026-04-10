export default function Privacy() {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-4 max-w-4xl prose prose-slate">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy & Legal Compliance</h1>
        <p className="text-slate-500 mb-8">Last updated: October 2023</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            IndiaNum ("we", "our", or "us") is committed to protecting your privacy and ensuring legal compliance with Indian laws, including the Information Technology Act, 2000 and TRAI regulations. This policy outlines how we collect, use, and protect data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Data We Provide</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Our service strictly provides <strong>publicly available metadata</strong> related to Indian mobile numbering plans. This includes:
          </p>
          <ul className="list-disc pl-6 text-slate-700 mb-4 space-y-2">
            <li>Telecom Operator (e.g., Airtel, Jio, BSNL) based on prefix allocations.</li>
            <li>Telecom Circle / State based on prefix allocations.</li>
            <li>Crowdsourced spam risk scores.</li>
          </ul>
          <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4">
            <p className="text-red-800 font-medium">
              We DO NOT provide real-time GPS tracking, exact live locations, street addresses, subscriber names, or any private tracking capabilities.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Data Collection</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            When you use our website or API, we may collect:
          </p>
          <ul className="list-disc pl-6 text-slate-700 mb-4 space-y-2">
            <li>Search queries (mobile numbers entered) for analytics and spam scoring purposes.</li>
            <li>IP addresses and browser metadata for security and rate-limiting.</li>
            <li>Account information (email, company details) when you register for an API key or business verification.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Legal Compliance</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Our operations comply with the guidelines set forth by the Telecom Regulatory Authority of India (TRAI) regarding public numbering resources. We act as a metadata aggregator and do not interface directly with telecom operator subscriber databases (HLR/VLR) for private data extraction.
          </p>
        </section>
      </div>
    </div>
  );
}
