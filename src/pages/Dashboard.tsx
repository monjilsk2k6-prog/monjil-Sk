import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Key, Users, Settings, LogOut, BarChart3, Download } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', calls: 4000 },
  { name: 'Tue', calls: 3000 },
  { name: 'Wed', calls: 2000 },
  { name: 'Thu', calls: 2780 },
  { name: 'Fri', calls: 1890 },
  { name: 'Sat', calls: 2390 },
  { name: 'Sun', calls: 3490 },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-slate-300 hidden md:flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold text-white tracking-tight">Dashboard</h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-3 py-2 bg-blue-600 text-white rounded-md">
            <BarChart3 className="h-5 w-5" /> Analytics
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-900 rounded-md transition-colors">
            <Key className="h-5 w-5" /> API Keys
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-900 rounded-md transition-colors">
            <Users className="h-5 w-5" /> Verified Numbers
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-900 rounded-md transition-colors">
            <Settings className="h-5 w-5" /> Settings
          </a>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <a href="#" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-900 rounded-md transition-colors text-red-400 hover:text-red-300">
            <LogOut className="h-5 w-5" /> Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Welcome back, Acme Corp</h1>
            <p className="text-slate-500">Here's what's happening with your API usage today.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Total API Calls (This Month)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">24,593</div>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <Activity className="h-3 w-3" /> +12% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Spam Detected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">1,204</div>
              <p className="text-xs text-slate-500 mt-1">Numbers flagged with score &gt; 70</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">API Latency (Avg)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">42ms</div>
              <p className="text-xs text-green-600 mt-1">Healthy</p>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>API Usage Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={data}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="calls" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorCalls)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Lookups */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Lookups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3">Number</th>
                    <th className="px-6 py-3">Operator</th>
                    <th className="px-6 py-3">Spam Score</th>
                    <th className="px-6 py-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white border-b border-slate-100">
                    <td className="px-6 py-4 font-medium text-slate-900">+91 98765 43210</td>
                    <td className="px-6 py-4">Airtel</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-medium">12</span></td>
                    <td className="px-6 py-4 text-slate-500">2 mins ago</td>
                  </tr>
                  <tr className="bg-white border-b border-slate-100">
                    <td className="px-6 py-4 font-medium text-slate-900">+91 87654 32109</td>
                    <td className="px-6 py-4">Jio</td>
                    <td className="px-6 py-4"><span className="text-red-600 font-medium">85</span></td>
                    <td className="px-6 py-4 text-slate-500">15 mins ago</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-6 py-4 font-medium text-slate-900">+91 76543 21098</td>
                    <td className="px-6 py-4">Vi</td>
                    <td className="px-6 py-4"><span className="text-yellow-600 font-medium">45</span></td>
                    <td className="px-6 py-4 text-slate-500">1 hour ago</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
