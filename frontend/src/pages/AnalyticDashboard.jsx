import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { Leaf, Trash2, Users, Award, TreePine, Recycle, MapPin, Clock, Calendar, Target, TrendingUp, Sparkles } from 'lucide-react';

const WasteZeroAnalytics = () => {
  const [timeRange, setTimeRange] = useState('month');

  // Mock volunteer data
  const volunteerData = {
    name: "Sarah Johnson",
    totalEvents: 18,
    hoursVolunteered: 124,
    wasteCollected: 245,
    treesPlanted: 12,
    co2Saved: 89,
    impactScore: 850,
    joinDate: "March 2024",
    level: "Eco Champion"
  };

  // Mock environmental events (reduced for compact view)
  const environmentalEvents = [
    { 
      id: 1, 
      name: "Beach Cleanup Drive", 
      date: "Sep 15", 
      type: "Cleanup", 
      location: "Marina Beach",
      status: "Completed", 
      wasteCollected: 45,
      ngo: "Ocean Guardians"
    },
    { 
      id: 2, 
      name: "E-Waste Recycling", 
      date: "Sep 10", 
      type: "Recycling", 
      location: "Tech Park",
      status: "Completed", 
      wasteCollected: 78,
      ngo: "Digital Green"
    },
    { 
      id: 3, 
      name: "Tree Plantation", 
      date: "Sep 8", 
      type: "Plantation", 
      location: "City Park",
      status: "Completed", 
      treesPlanted: 8,
      ngo: "Green Earth"
    },
    { 
      id: 4, 
      name: "Plastic-Free Campaign", 
      date: "Sep 22", 
      type: "Awareness", 
      location: "Mall",
      status: "Upcoming", 
      expectedVolunteers: 20,
      ngo: "Zero Waste"
    }
  ];

  // Chart data
  const monthlyImpact = [
    { month: 'May', waste: 28, hours: 12 },
    { month: 'Jun', waste: 41, hours: 20 },
    { month: 'Jul', waste: 35, hours: 18 },
    { month: 'Aug', waste: 52, hours: 24 },
    { month: 'Sep', waste: 42, hours: 26 }
  ];

  const activityTypeData = [
    { name: 'Cleanup', value: 40, color: '#166534' },
    { name: 'Recycling', value: 25, color: '#14532d' },
    { name: 'Plantation', value: 20, color: '#052e16' },
    { name: 'Awareness', value: 15, color: '#0f172a' }
  ];

  const weeklyTrend = [
    { week: 'W1', impact: 85 },
    { week: 'W2', impact: 78 },
    { week: 'W3', impact: 92 },
    { week: 'W4', impact: 88 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-gray-100 text-green-800';
      case 'Upcoming': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Cleanup': return <Trash2 className="h-3 w-3" />;
      case 'Recycling': return <Recycle className="h-3 w-3" />;
      case 'Plantation': return <TreePine className="h-3 w-3" />;
      case 'Awareness': return <Users className="h-3 w-3" />;
      default: return <Leaf className="h-3 w-3" />;
    }
  };

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Compact Header */}
      <div className="bg-green-800 text-white rounded-2xl p-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Leaf className="h-8 w-8 mr-3" />
            <div>
              <h1 className="text-2xl font-bold">WasteZero Analytics</h1>
              <p className="text-green-100 text-sm">Environmental Impact Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-lg font-bold">Level 5</p>
              <p className="text-green-200 text-xs">Eco Champion</p>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Award className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Row 1: Key Metrics - 4 containers horizontally */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-green-800">{volunteerData.wasteCollected}kg</p>
              <p className="text-xs text-gray-600 font-medium">WASTE COLLECTED</p>
            </div>
            <Trash2 className="h-8 w-8 text-green-800" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-green-800">{volunteerData.hoursVolunteered}</p>
              <p className="text-xs text-gray-600 font-medium">HOURS VOLUNTEERED</p>
            </div>
            <Clock className="h-8 w-8 text-green-800" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-green-800">{volunteerData.treesPlanted}</p>
              <p className="text-xs text-gray-600 font-medium">TREES PLANTED</p>
            </div>
            <TreePine className="h-8 w-8 text-green-800" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-green-800">{volunteerData.co2Saved}kg</p>
              <p className="text-xs text-gray-600 font-medium">CO₂ SAVED</p>
            </div>
            <Leaf className="h-8 w-8 text-green-800" />
          </div>
        </div>
      </div>

      {/* Row 2: Charts - 2 containers horizontally */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Monthly Impact Chart */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-700 flex items-center">
              <BarChart className="h-4 w-4 mr-2 text-green-800" />
              MONTHLY IMPACT
            </h3>
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="text-xs border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="month">5 MONTHS</option>
              <option value="quarter">QUARTER</option>
              <option value="year">YEAR</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyImpact}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="waste" fill="#166534" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Trend */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <TrendingUp className="h-4 w-4 mr-2 text-green-800" />
            WEEKLY IMPACT TREND
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="impact" stroke="#166534" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Mixed Content - 3 containers horizontally */}
      <div className="grid grid-cols-3 gap-4">
        {/* User Profile */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-2 text-green-800" />
            USER PROFILE
          </h3>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-800 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h4 className="font-bold text-gray-800">{volunteerData.name}</h4>
            <p className="text-green-800 font-semibold text-sm">{volunteerData.level}</p>
            <p className="text-gray-500 text-xs mb-3">Since {volunteerData.joinDate}</p>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Impact Score</p>
              <p className="text-2xl font-bold text-green-800">{volunteerData.impactScore}</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-800 h-2 rounded-full" style={{width: '85%'}}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <Target className="h-4 w-4 mr-2 text-green-800" />
            ACTIVITY TYPES
          </h3>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie
                data={activityTypeData}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={60}
                dataKey="value"
              >
                {activityTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1">
            {activityTypeData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-xs">
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: item.color}}></div>
                  <span>{item.name}</span>
                </div>
                <span className="font-semibold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-700 flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-green-800" />
              RECENT ACTIVITIES
            </h3>
            <span className="text-xs text-green-800 bg-gray-50 px-2 py-1 rounded-full">
              {environmentalEvents.length}
            </span>
          </div>
          
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {environmentalEvents.map((event) => (
              <div key={event.id} className="border border-gray-100 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center mr-2">
                      {getTypeIcon(event.type)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{event.name}</p>
                      <p className="text-xs text-gray-500">{event.date}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(event.status)}`}>
                    {event.status}
                  </span>
                </div>
                
                <div className="flex items-center text-xs text-gray-600 mb-2">
                  <MapPin className="h-3 w-3 mr-1" />
                  <span>{event.location}</span>
                </div>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-700 font-medium">{event.ngo}</span>
                  {event.wasteCollected && (
                    <span className="text-green-800 font-semibold">{event.wasteCollected}kg</span>
                  )}
                  {event.treesPlanted && (
                    <span className="text-green-800 font-semibold">{event.treesPlanted} trees</span>
                  )}
                  {event.expectedVolunteers && (
                    <span className="text-gray-700 font-semibold">{event.expectedVolunteers} vol.</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteZeroAnalytics;