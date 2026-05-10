import { Users, Map, Activity, Globe, TrendingUp } from "lucide-react";
import { mockTrips, mockCities, mockActivities, mockUser } from "../data/mockData";

// TODO: replace with admin API calls

function StatCard({ icon: Icon, label, value, color = "text-[#006CE4]", bg = "bg-[#E8F1FD]" }) {
  return (
    <div className="bg-white border border-[#E5E9F2] rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-[#6B7280] uppercase tracking-wider font-bold">{label}</p>
        <div className={`p-2 ${bg} rounded-xl`}>
          <Icon size={16} className={color} />
        </div>
      </div>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

const statusStyle = {
  Upcoming: "bg-[#E8F1FD] text-[#006CE4]",
  Ongoing:  "bg-[#E6F7EE] text-[#00A651]",
  Past:     "bg-[#F3F4F6] text-[#6B7280]",
};

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-[#EEF2FF] p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]">Admin Dashboard</h1>
          <p className="text-xs text-[#6B7280] mt-1 font-medium">Platform overview</p>
        </div>
        <span className="text-xs px-3 py-1.5 bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA] rounded-full font-bold">
          Admin
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Users}    label="Total Users"  value="1,284"                  color="text-[#006CE4]" bg="bg-[#E8F1FD]" />
        <StatCard icon={Map}      label="Total Trips"  value={mockTrips.length * 256} color="text-[#3B82F6]" bg="bg-[#EFF6FF]" />
        <StatCard icon={Globe}    label="Cities"       value={mockCities.length}       color="text-[#00A651]" bg="bg-[#E6F7EE]" />
        <StatCard icon={Activity} label="Activities"   value={mockActivities.length}   color="text-[#8B5CF6]" bg="bg-[#F5F3FF]" />
      </div>

      {/* Recent trips table */}
      <div className="bg-white border border-[#E5E9F2] rounded-2xl overflow-hidden mb-6 shadow-sm">
        <div className="px-5 py-4 border-b border-[#E5E9F2] flex items-center justify-between bg-[#F8FAFF]">
          <h2 className="text-base font-bold text-[#1A1A2E]">Recent Trips</h2>
          <TrendingUp size={16} className="text-[#9CA3AF]" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E9F2] bg-[#F8FAFF]">
                {["Trip Name", "User", "Cities", "Status", "Budget"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs text-[#6B7280] uppercase tracking-wider font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {mockTrips.map((trip) => (
                <tr key={trip.id} className="hover:bg-[#F8FAFF] transition-colors">
                  <td className="px-5 py-3 text-[#374151] font-semibold">{trip.name}</td>
                  <td className="px-5 py-3 text-[#6B7280] font-medium">{mockUser.name}</td>
                  <td className="px-5 py-3 text-[#6B7280] font-medium">{trip.stops?.length || 0}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${statusStyle[trip.status] || statusStyle.Past}`}>
                      {trip.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-[#374151] font-semibold">${trip.totalBudget?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cities table */}
      <div className="bg-white border border-[#E5E9F2] rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-[#E5E9F2] bg-[#F8FAFF]">
          <h2 className="text-base font-bold text-[#1A1A2E]">Top Cities</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E9F2] bg-[#F8FAFF]">
                {["City", "Country", "Region", "Cost Index", "Popularity"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs text-[#6B7280] uppercase tracking-wider font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {mockCities.slice(0, 10).map((city) => (
                <tr key={city.id} className="hover:bg-[#F8FAFF] transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span>{city.flag}</span>
                      <span className="text-[#374151] font-semibold">{city.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-[#6B7280] font-medium">{city.country}</td>
                  <td className="px-5 py-3 text-[#6B7280] font-medium">{city.region}</td>
                  <td className="px-5 py-3 text-[#006CE4] font-bold">{"$".repeat(city.costIndex)}</td>
                  <td className="px-5 py-3 text-[#374151] font-semibold">{city.popularity} ⭐</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
