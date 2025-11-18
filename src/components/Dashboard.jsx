import AccessTime from '@mui/icons-material/AccessTime';
import Add from '@mui/icons-material/Add';
import ArrowUpward from '@mui/icons-material/ArrowUpward';
import CalendarToday from '@mui/icons-material/CalendarToday';
import Chat from '@mui/icons-material/Chat';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Delete from '@mui/icons-material/Delete';
import Download from '@mui/icons-material/Download';
import FilterList from '@mui/icons-material/FilterList';
import Group from '@mui/icons-material/Group';
import Insights from '@mui/icons-material/Insights';
import LocationCity from '@mui/icons-material/LocationCity';
import Mail from '@mui/icons-material/Mail';
import MoreVert from '@mui/icons-material/MoreVert';
import Notifications from '@mui/icons-material/Notifications';
import Reply from '@mui/icons-material/Reply';
import Search from '@mui/icons-material/Search';
import Settings from '@mui/icons-material/Settings';
import Star from '@mui/icons-material/Star';
import TrendingUp from '@mui/icons-material/TrendingUp';
import Visibility from '@mui/icons-material/Visibility';
import Work from '@mui/icons-material/Work';
import { useState } from 'react';

import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Sample data - in real app this would come from API/database
  const [submissions, setSubmissions] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@company.com',
      company: 'Tech Solutions Inc',
      position: 'Software Developer',
      experience: '5 years',
      salary: '$85,000',
      location: 'San Francisco, CA',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
      message: 'Tell me about the role, your company culture, and what you\'re looking for in a candidate. I have extensive experience in React, Node.js, and cloud technologies. I\'ve led multiple projects from conception to deployment and am passionate about creating scalable solutions.',
      submittedAt: '2024-01-15T10:30:00Z',
      status: 'new',
      priority: 'high',
      rating: 4.5
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      company: 'Digital Innovations',
      position: 'UX Designer',
      experience: '3 years',
      salary: '$72,000',
      location: 'New York, NY',
      skills: ['Figma', 'Sketch', 'User Research', 'Prototyping'],
      message: 'I\'m interested in learning more about your design team and the projects you\'re working on. I have 5 years of experience in user-centered design and have worked with cross-functional teams to deliver exceptional user experiences.',
      submittedAt: '2024-01-14T14:20:00Z',
      status: 'reviewed',
      priority: 'medium',
      rating: 4.2
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'mchen@startup.io',
      company: 'StartupXYZ',
      position: 'Product Manager',
      experience: '6 years',
      salary: '$95,000',
      location: 'Austin, TX',
      skills: ['Strategy', 'Analytics', 'Agile', 'Roadmapping'],
      message: 'Looking for new opportunities in product management. Would love to discuss how I can contribute to your product strategy and growth initiatives. I have experience scaling products from 0 to 1M+ users.',
      submittedAt: '2024-01-13T09:15:00Z',
      status: 'contacted',
      priority: 'high',
      rating: 4.8
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      email: 'emily.r@consulting.com',
      company: 'Global Consulting',
      position: 'Business Analyst',
      experience: '4 years',
      salary: '$68,000',
      location: 'Chicago, IL',
      skills: ['SQL', 'Python', 'Tableau', 'Excel'],
      message: 'I\'m passionate about data-driven decision making and would like to explore opportunities with your analytics team. My background includes financial modeling, process optimization, and stakeholder management.',
      submittedAt: '2024-01-12T16:45:00Z',
      status: 'new',
      priority: 'medium',
      rating: 4.0
    },
    {
      id: 5,
      name: 'David Kim',
      email: 'dkim@techcorp.com',
      company: 'TechCorp',
      position: 'DevOps Engineer',
      experience: '7 years',
      salary: '$90,000',
      location: 'Seattle, WA',
      skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
      message: 'Experienced in cloud infrastructure and CI/CD pipelines. Interested in discussing how I can help scale your operations and improve deployment processes. I have hands-on experience with microservices architecture.',
      submittedAt: '2024-01-11T11:30:00Z',
      status: 'reviewed',
      priority: 'high',
      rating: 4.6
    },
    {
      id: 6,
      name: 'Lisa Wong',
      email: 'lisa.wong@design.co',
      company: 'Creative Agency',
      position: 'Frontend Developer',
      experience: '4 years',
      salary: '$78,000',
      location: 'Los Angeles, CA',
      skills: ['Vue.js', 'CSS', 'Animation', 'WebGL'],
      message: 'Frontend developer with a passion for creating beautiful, interactive web experiences. I specialize in modern JavaScript frameworks and have experience with complex animations and 3D graphics.',
      submittedAt: '2024-01-10T13:20:00Z',
      status: 'new',
      priority: 'medium',
      rating: 4.3
    }
  ]);

  // Chart data
  const weeklyData = [
    { day: 'Mon', applications: 12, contacted: 5, hired: 2 },
    { day: 'Tue', applications: 19, contacted: 8, hired: 3 },
    { day: 'Wed', applications: 15, contacted: 6, hired: 1 },
    { day: 'Thu', applications: 25, contacted: 12, hired: 4 },
    { day: 'Fri', applications: 22, contacted: 10, hired: 3 },
    { day: 'Sat', applications: 8, contacted: 3, hired: 1 },
    { day: 'Sun', applications: 5, contacted: 2, hired: 0 }
  ];

  const statusData = [
    { name: 'New', value: submissions.filter(s => s.status === 'new').length, color: '#3B82F6' },
    { name: 'Reviewed', value: submissions.filter(s => s.status === 'reviewed').length, color: '#F59E0B' },
    { name: 'Contacted', value: submissions.filter(s => s.status === 'contacted').length, color: '#10B981' },
  ];

  const positionData = submissions.reduce((acc, item) => {
    acc[item.position] = (acc[item.position] || 0) + 1;
    return acc;
  }, {});

  const positionChartData = Object.entries(positionData).map(([position, count]) => ({
    position: position.length > 15 ? position.substring(0, 15) + '...' : position,
    count
  }));

  const handleStatusChange = (itemId, newStatus) => {
    setSubmissions(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, status: newStatus }
          : item
      )
    );
    setShowDropdown(null);
  };

  const handleDelete = (itemId) => {
    setSubmissions(prev => prev.filter(item => item.id !== itemId));
    setShowDropdown(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border-blue-300';
      case 'reviewed': return 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border-yellow-300';
      case 'contacted': return 'bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300';
      default: return 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border-gray-300';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-gradient-to-r from-red-100 to-red-200 text-red-800';
      case 'medium': return 'bg-gradient-to-r from-orange-100 to-orange-200 text-orange-800';
      case 'low': return 'bg-gradient-to-r from-green-100 to-green-200 text-green-800';
      default: return 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800';
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredSubmissions = submissions.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const statusCounts = submissions.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  const avgRating = submissions.reduce((sum, item) => sum + item.rating, 0) / submissions.length;

  const DropdownMenu = ({ item, onClose }) => (
    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 z-10 overflow-hidden">
      <div className="py-2">
        <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50">Status</div>
        <button
          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 flex items-center transition-all duration-200"
          onClick={() => handleStatusChange(item.id, 'new')}
        >
          <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full mr-3"></div>
          Mark as New
        </button>
        <button
          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-yellow-50 hover:to-yellow-100 flex items-center transition-all duration-200"
          onClick={() => handleStatusChange(item.id, 'reviewed')}
        >
          <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mr-3"></div>
          Mark as Reviewed
        </button>
        <button
          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 flex items-center transition-all duration-200"
          onClick={() => handleStatusChange(item.id, 'contacted')}
        >
          <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-500 rounded-full mr-3"></div>
          Mark as Contacted
        </button>
        <hr className="my-2 border-gray-100" />
        <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50">Actions</div>
        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 flex items-center transition-all duration-200">
          <Visibility  className="w-4 h-4 mr-3 text-gray-400" />
          View Details
        </button>
        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 flex items-center transition-all duration-200">
          <Reply className="w-4 h-4 mr-3 text-gray-400" />
          Send Reply
        </button>
        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 flex items-center transition-all duration-200">
          <Download className="w-4 h-4 mr-3 text-gray-400" />
          Export Data
        </button>
        <hr className="my-2 border-gray-100" />
        <button
          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100 flex items-center transition-all duration-200"
          onClick={() => handleDelete(item.id)}
        >
          <Delete  className="w-4 h-4 mr-3" />
          Delete Application
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-3 rounded-xl shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Opportunities Dashboard
                </h1>
                <p className="text-gray-600 text-sm">Manage candidate applications efficiently</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <Notifications className="w-5 h-5 text-gray-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              <button className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-pink-600 transition-all duration-200 flex items-center shadow-lg">
                <Add  className="w-4 h-4 mr-2" />
                New Position
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <Group  className="w-6 h-6" />
              </div>
              <div className="flex items-center text-blue-100 text-sm">
                <ArrowUpward  className="w-4 h-4 mr-1" />
                +12%
              </div>
            </div>
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Applications</p>
              <p className="text-3xl font-bold">{submissions.length}</p>
              <p className="text-blue-200 text-xs mt-1">Last 30 days</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <AccessTime  className="w-6 h-6" />
              </div>
              <div className="flex items-center text-orange-100 text-sm">
                <ArrowUpward  className="w-4 h-4 mr-1" />
                +8%
              </div>
            </div>
            <div>
              <p className="text-orange-100 text-sm font-medium">Pending Review</p>
              <p className="text-3xl font-bold">{statusCounts.new || 0}</p>
              <p className="text-orange-200 text-xs mt-1">Needs attention</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 via-yellow-600 to-amber-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <Visibility  className="w-6 h-6" />
              </div>
              <div className="flex items-center text-yellow-100 text-sm">
                <ArrowUpward  className="w-4 h-4 mr-1" />
                +15%
              </div>
            </div>
            <div>
              <p className="text-yellow-100 text-sm font-medium">Under Review</p>
              <p className="text-3xl font-bold">{statusCounts.reviewed || 0}</p>
              <p className="text-yellow-200 text-xs mt-1">In progress</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="flex items-center text-green-100 text-sm">
                <ArrowUpward  className="w-4 h-4 mr-1" />
                +22%
              </div>
            </div>
            <div>
              <p className="text-green-100 text-sm font-medium">Contacted</p>
              <p className="text-3xl font-bold">{statusCounts.contacted || 0}</p>
              <p className="text-green-200 text-xs mt-1">Response sent</p>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Weekly Applications Trend */}
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Application Trends</h3>
              <div className="flex space-x-2">
                {['7d', '30d', '90d'].map((period) => (
                  <button
                    key={period}
                    className={`px-3 py-1 rounded-lg text-sm transition-all ${
                      selectedTimeframe === period
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    onClick={() => setSelectedTimeframe(period)}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="applicationsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="contactedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '12px', 
                    border: 'none',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Area type="monotone" dataKey="applications" stroke="#3B82F6" fillOpacity={1} fill="url(#applicationsGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="contacted" stroke="#10B981" fillOpacity={1} fill="url(#contactedGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Status Distribution */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Positions Chart */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Applications by Position</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={positionChartData}>
              <XAxis dataKey="position" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  borderRadius: '12px', 
                  border: 'none',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Bar dataKey="count" fill="url(#barGradient)" radius={[4, 4, 0, 0]}   barSize={20} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={1}/>
                  <stop offset="95%" stopColor="#F97316" stopOpacity={1}/>
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search applications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all backdrop-blur-sm"
              />
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 text-gray-600 bg-white/50 border border-gray-200 rounded-xl hover:bg-white/70 transition-all backdrop-blur-sm">
                <FilterList className="w-4 h-4 mr-2" />
                Filters
              </button>
              <div className="flex border border-gray-200 rounded-xl overflow-hidden bg-white/50 backdrop-blur-sm">
                <button
                  className={`px-4 py-2 text-sm transition-all ${
                    viewMode === 'grid' 
                      ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white' 
                      : 'text-gray-600 hover:bg-white/70'
                  }`}
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </button>
                <button
                  className={`px-4 py-2 text-sm transition-all ${
                    viewMode === 'list' 
                      ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white' 
                      : 'text-gray-600 hover:bg-white/70'
                  }`}
                  onClick={() => setViewMode('list')}
                >
                  List
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Applications List/Grid */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 gap-6' : 'space-y-4'}>
          {filteredSubmissions.map((item) => (
            <div key={item.id} className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 overflow-hidden group">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        {getInitials(item.name)}
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1">
                        <div className={`w-3 h-3 rounded-full ${item.status === 'new' ? 'bg-blue-500' : item.status === 'reviewed' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">{item.name}</h3>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <CalendarToday  className="w-4 h-4 mr-1" />
                        {formatDate(item.submittedAt)}
                      </div>
                      <div className="flex items-center mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(item.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600 ml-2">{item.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-xl text-sm font-medium border ${getStatusColor(item.status)}`}>
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                    <span className={`px-3 py-1 rounded-xl text-xs font-medium ${getPriorityColor(item.priority)}`}>
                      {item.priority.toUpperCase()}
                    </span>
                    <div className="relative">
                      <button
                        className="p-2 hover:bg-white/50 rounded-xl transition-all duration-200 backdrop-blur-sm"
                        onClick={() => setShowDropdown(showDropdown === item.id ? null : item.id)}
                      >
                        <MoreVert className="w-5 h-5 text-gray-500" />
                      </button>
                      {showDropdown === item.id && (
                        <DropdownMenu 
                          item={item} 
                          onClose={() => setShowDropdown(null)} 
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-xs text-blue-600 font-medium">Email</p>
                        <p className="text-sm text-gray-800 truncate">{item.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                      <LocationCity  className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-xs text-green-600 font-medium">Company</p>
                        <p className="text-sm text-gray-800 truncate">{item.company}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                      <Work  className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-xs text-purple-600 font-medium">Position</p>
                        <p className="text-sm text-gray-800 truncate">{item.position}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100">
                      <Insights  className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="text-xs text-orange-600 font-medium">Experience</p>
                        <p className="text-sm text-gray-800">{item.experience}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-500 font-medium">Salary Expectation</p>
                    <p className="text-lg font-bold text-gray-800">{item.salary}</p>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl border border-gray-100">
                    <p className="text-xs text-gray-500 font-medium">Location</p>
                    <p className="text-sm font-semibold text-gray-800">{item.location}</p>
                  </div>
             
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-800 text-xs font-medium rounded-full border border-indigo-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Message Preview */}
                <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center mb-3">
                    <Chat  className="w-4 h-4 text-gray-500 mr-2" />
                    <p className="text-sm font-semibold text-gray-700">Application Message</p>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {item.message.length > 200 
                      ? `${item.message.substring(0, 200)}...` 
                      : item.message
                    }
                  </p>
                  {item.message.length > 200 && (
                    <button className="text-orange-600 text-sm font-medium mt-2 hover:text-orange-700 transition-colors">
                      Read more
                    </button>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-6 pt-6 border-t border-gray-100">
                  <button className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 px-4 rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center shadow-lg">
                    <Visibility  className="w-4 h-4 mr-2" />
                    View Details
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 px-4 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center shadow-lg">
                    <Reply className="w-4 h-4 mr-2" />
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSubmissions.length === 0 && (
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
            <div className="text-center py-16">
              <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                <Group  className="w-8 h-8 text-gray-500 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No applications found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters</p>
            </div>
          </div>
        )}

        {/* Summary Stats */}
        <div className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl p-4 mb-3">
                <Group  className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{submissions.length}</p>
              </div>
              <p className="text-sm text-gray-600">Total Applications</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl p-4 mb-3">
                <Star className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{avgRating.toFixed(1)}</p>
              </div>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl p-4 mb-3">
                <Work  className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">{Object.keys(positionData).length}</p>
              </div>
              <p className="text-sm text-gray-600">Unique Positions</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl p-4 mb-3">
                <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                <p className="text-2xl font-bold">+15%</p>
              </div>
              <p className="text-sm text-gray-600">Growth Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showDropdown && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setShowDropdown(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;