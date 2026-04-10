export default function Blog() {
  const posts = [
    {
      title: "Understanding TRAI's New DND Regulations",
      excerpt: "A comprehensive guide to the latest Do Not Disturb regulations and how they affect businesses.",
      date: "Oct 12, 2023",
      category: "Compliance"
    },
    {
      title: "How to Protect Yourself from Smishing Attacks",
      excerpt: "SMS phishing is on the rise. Learn the telltale signs and how to keep your personal data safe.",
      date: "Sep 28, 2023",
      category: "Security"
    },
    {
      title: "The Evolution of India's Mobile Numbering Plan",
      excerpt: "From 9-series to the new allocations, explore how India manages its massive telecom network.",
      date: "Sep 15, 2023",
      category: "Telecom"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Telecom Safety Blog</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Insights, guides, and updates on telecom security, compliance, and best practices in India.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="h-48 bg-slate-200 bg-gradient-to-br from-blue-100 to-slate-200"></div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{post.category}</span>
                  <span className="text-xs text-slate-500">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{post.title}</h3>
                <p className="text-slate-600 text-sm">{post.excerpt}</p>
                <div className="mt-4 text-blue-600 text-sm font-medium hover:underline">Read article &rarr;</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
