import React, { useState, useEffect, useCallback, memo } from 'react'
import {
  Users,
  Calendar,
  TrendingUp,
  MapPin,
  MessageSquare,
  RefreshCw,
  Plus,
  X,
  Save,
  Clock,
  Phone,
  Mail,
  Eye,
  Edit,
  UserCheck,
  Heart,
  Award,
  Target,
  Activity,
  BarChart3,
  CheckCircle,
  XCircle,
  Trash2,
  Upload,
  Image,
  FileText,
  AlertCircle
} from 'lucide-react'
import { ngoAPI } from '../services/api'
import { toast } from 'react-toastify'

// Modern CreateEventModal component with enhanced UI
const CreateEventModal = memo(({ 
  showModal, 
  setShowModal, 
  newEvent, 
  handleNewEventChange, 
  handleCreateEvent, 
  loading 
}) => {
  if (!showModal) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Image size should be less than 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        handleNewEventChange('imagePreview', e.target.result);
        handleNewEventChange('image', file);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    handleNewEventChange('image', null);
    handleNewEventChange('imagePreview', null);
  };

  const handleSkillToggle = (skill) => {
    const currentSkills = newEvent.requiredSkills || [];
    const updatedSkills = currentSkills.includes(skill)
      ? currentSkills.filter(s => s !== skill)
      : [...currentSkills, skill];
    handleNewEventChange('requiredSkills', updatedSkills);
  };

  const availableSkills = [
    'Environmental Conservation',
    'Community Organizing',
    'Event Management',
    'Public Speaking',
    'Social Media',
    'Photography',
    'First Aid',
    'Teaching',
    'Fundraising',
    'Technical Skills'
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 rounded-t-3xl">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Create New Event</h3>
              <p className="text-gray-500 mt-1">Organize impactful community events</p>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Image Upload Section */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Event Banner Image
            </label>
            {!newEvent.imagePreview ? (
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-700 mb-2">Upload Event Image</h4>
                  <p className="text-gray-500 mb-4">Drag and drop or click to browse</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl cursor-pointer transition-colors font-medium"
                  >
                    Choose Image
                  </label>
                  <p className="text-xs text-gray-400 mt-2">PNG, JPG up to 5MB</p>
                </div>
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={newEvent.imagePreview}
                  alt="Event preview"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <button
                    onClick={removeImage}
                    className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Event Title *
                </label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => handleNewEventChange('title', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter an engaging event title"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  value={newEvent.location}
                  onChange={(e) => handleNewEventChange('location', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Event venue or address"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => handleNewEventChange('date', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={newEvent.duration}
                    onChange={(e) => handleNewEventChange('duration', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="e.g., 4 hours"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Capacity *
                  </label>
                  <input
                    type="number"
                    value={newEvent.capacity}
                    onChange={(e) => handleNewEventChange('capacity', e.target.value)}
                    min="1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Max participants"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Category
                  </label>
                  <select
                    value={newEvent.category}
                    onChange={(e) => handleNewEventChange('category', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="environmental">Environmental</option>
                    <option value="social">Social</option>
                    <option value="education">Education</option>
                    <option value="health">Health</option>
                    <option value="community">Community</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Application Deadline
                </label>
                <input
                  type="date"
                  value={newEvent.applicationDeadline}
                  onChange={(e) => handleNewEventChange('applicationDeadline', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Description *
                </label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => handleNewEventChange('description', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  placeholder="Describe your event, its goals, and what volunteers will do..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3">
                  Required Skills
                </label>
                <div className="bg-gray-50 rounded-xl p-4 max-h-40 overflow-y-auto">
                  <div className="grid grid-cols-2 gap-2">
                    {availableSkills.map((skill) => (
                      <label
                        key={skill}
                        className="flex items-center space-x-2 cursor-pointer p-2 rounded-lg hover:bg-white transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={newEvent.requiredSkills?.includes(skill) || false}
                          onChange={() => handleSkillToggle(skill)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tips Section */}
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">Tips for Success</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Use clear, action-oriented titles</li>
                      <li>• Include specific location details</li>
                      <li>• Add an engaging banner image</li>
                      <li>• Specify required skills honestly</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={() => setShowModal(false)}
              className="px-6 py-3 text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateEvent}
              disabled={loading}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 transition-all font-medium shadow-lg flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4" />
                  <span>Create Event</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

CreateEventModal.displayName = 'CreateEventModal';

// Extracted EditEventModal component
const EditEventModal = memo(({ 
  showModal, 
  setShowModal, 
  editEvent, 
  handleEditEventChange, 
  handleUpdateEvent, 
  loading 
}) => {
  if (!showModal) return null; return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-90vh overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-800">Edit Event</h3>
            <button
              onClick={() => setShowModal(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Title *
              </label>
              <input
                type="text"
                value={editEvent.title}
                onChange={(e) => handleEditEventChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter event title"
                autoComplete="off"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                value={editEvent.description}
                onChange={(e) => handleEditEventChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe the event"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location *
              </label>
              <input
                type="text"
                value={editEvent.location}
                onChange={(e) => handleEditEventChange('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Event location"
                autoComplete="off"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date *
              </label>
              <input
                type="date"
                value={editEvent.date}
                onChange={(e) => handleEditEventChange('date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacity *
              </label>
              <input
                type="number"
                value={editEvent.capacity}
                onChange={(e) => handleEditEventChange('capacity', e.target.value)}
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Maximum participants"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={editEvent.category}
                onChange={(e) => handleEditEventChange('category', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="environmental">Environmental</option>
                <option value="social">Social</option>
                <option value="education">Education</option>
                <option value="health">Health</option>
                <option value="community">Community</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowModal(false)}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdateEvent}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Updating...' : 'Update Event'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

EditEventModal.displayName = 'EditEventModal';

const NGODashboard = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showCreateEventModal, setShowCreateEventModal] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard') // dashboard, events, volunteers

  // Check if mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024 // lg breakpoint
      setIsMobile(mobile)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // NGO Events State (limited to NGO-created events)
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Community Garden Project',
      description: 'Create sustainable community gardens in urban areas',
      location: 'Green Valley Community Center',
      date: '2025-09-20',
      capacity: 30,
      registered: 15,
      status: 'active',
      category: 'Environmental',
      createdBy: 'Green Earth NGO'
    },
    {
      id: 2,
      title: 'Recycling Awareness Workshop',
      description: 'Educational workshop on proper recycling practices',
      location: 'Community Library',
      date: '2025-09-25',
      capacity: 25,
      registered: 18,
      status: 'active',
      category: 'Education',
      createdBy: 'Green Earth NGO'
    },
    {
      id: 3,
      title: 'River Cleanup Drive',
      description: 'Clean the local river and restore its natural beauty',
      location: 'Riverside Park',
      date: '2025-09-30',
      capacity: 50,
      registered: 35,
      status: 'active',
      category: 'Environmental',
      createdBy: 'Green Earth NGO'
    }
  ])

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    capacity: '',
    category: 'environmental',
    image: null,
    imagePreview: null,
    duration: '',
    requiredSkills: [],
    applicationDeadline: ''
  })

  // Edit Event State
  const [showEditEventModal, setShowEditEventModal] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [editEvent, setEditEvent] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    capacity: '',
    category: 'environmental',
    image: null,
    imagePreview: null,
    duration: '',
    requiredSkills: [],
    applicationDeadline: ''
  })

  // Handle input changes for new event
  const handleNewEventChange = useCallback((field, value) => {
    setNewEvent(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  // Handle input changes for edit event
  const handleEditEventChange = useCallback((field, value) => {
    setEditEvent(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  // Volunteer Management State (volunteers registered for NGO events)
  const [volunteers, setVolunteers] = useState([
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice.johnson@email.com',
      phone: '+1 234-567-8901',
      skills: ['Environmental Advocacy', 'Event Planning'],
      registeredEvents: ['Community Garden Project', 'River Cleanup Drive'],
      totalHours: 25,
      status: 'active',
      joinDate: '2024-08-15'
    },
    {
      id: 2,
      name: 'Robert Chen',
      email: 'robert.chen@email.com',
      phone: '+1 234-567-8902',
      skills: ['Education', 'Public Speaking'],
      registeredEvents: ['Recycling Awareness Workshop'],
      totalHours: 12,
      status: 'active',
      joinDate: '2024-09-01'
    },
    {
      id: 3,
      name: 'Maria Garcia',
      email: 'maria.garcia@email.com',
      phone: '+1 234-567-8903',
      skills: ['Community Outreach', 'Social Media'],
      registeredEvents: ['Community Garden Project', 'Recycling Awareness Workshop'],
      totalHours: 18,
      status: 'active',
      joinDate: '2024-07-20'
    }
  ])

  // NGO Dashboard Stats
  const [stats, setStats] = useState([
    {
      title: 'Active Events',
      value: '0',
      change: '+0',
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      title: 'Total Volunteers',
      value: '0',
      change: '+0',
      icon: Users,
      color: 'bg-green-500'
    },
    {
      title: 'Total Impact Hours',
      value: '0',
      change: '+0',
      icon: Clock,
      color: 'bg-purple-500'
    },
    {
      title: 'Events Completed',
      value: '0',
      change: '+0',
      icon: Award,
      color: 'bg-orange-500'
    }
  ]);

  // Load dashboard data
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      console.log('Loading dashboard data...');
      
      const [statsResponse, eventsResponse] = await Promise.all([
        ngoAPI.getDashboardStats(),
        ngoAPI.getMyEvents()
      ]);

      console.log('Stats response:', statsResponse);
      console.log('Events response:', eventsResponse);

      // Extract data from API response
      const statsData = statsResponse.data || statsResponse;
      const eventsData = eventsResponse.data || eventsResponse;

      console.log('Processed stats data:', statsData);
      console.log('Processed events data:', eventsData);

      setStats([
        {
          title: 'Active Events',
          value: statsData.activeEvents || '0',
          change: '+2',
          icon: Calendar,
          color: 'bg-blue-500'
        },
        {
          title: 'Total Volunteers',
          value: statsData.totalVolunteers || '0',
          change: '+12',
          icon: Users,
          color: 'bg-green-500'
        },
        {
          title: 'Total Impact Hours',
          value: statsData.totalHours || statsData.totalImpactHours || '0',
          change: '+45',
          icon: Clock,
          color: 'bg-purple-500'
        },
        {
          title: 'Events Completed',
          value: statsData.completedEvents || statsData.eventsCompleted || '0',
          change: '+3',
          icon: Award,
          color: 'bg-orange-500'
        }
      ]);
      setEvents(eventsData);
      console.log('Dashboard data loaded successfully');
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      toast.error(`Failed to load dashboard data: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Create new event
  const handleCreateEvent = async () => {
    console.log('Create event called with:', newEvent); // Debug log
    
    if (!newEvent.title || !newEvent.description || !newEvent.location || 
        !newEvent.date || !newEvent.capacity) {
      console.log('Validation failed:', {
        title: newEvent.title,
        description: newEvent.description,
        location: newEvent.location,
        date: newEvent.date,
        capacity: newEvent.capacity
      }); // Debug log
      toast.error('Please fill in all required fields')
      return
    }

    try {
      setLoading(true)
      const eventData = {
        ...newEvent,
        capacity: parseInt(newEvent.capacity)
      };
      
      console.log('Sending event data:', eventData); // Debug log
      const response = await ngoAPI.createEvent(eventData);
      console.log('Event creation response:', response); // Debug log
      
      setNewEvent({
        title: '',
        description: '',
        location: '',
        date: '',
        capacity: '',
        category: 'environmental',
        image: null,
        imagePreview: null,
        duration: '',
        requiredSkills: [],
        applicationDeadline: ''
      })
      setShowCreateEventModal(false)
      toast.success('Event created successfully!')
      loadDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error creating event:', error);
      toast.error(error.response?.data?.message || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  // Handle edit event
  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setEditEvent({
      title: event.title,
      description: event.description,
      location: event.location,
      date: event.date,
      capacity: event.capacity.toString(),
      category: event.category || 'environmental',
      image: null,
      imagePreview: event.imageUrl || null,
      duration: event.duration || '',
      requiredSkills: event.requiredSkills || [],
      applicationDeadline: event.applicationDeadline || ''
    });
    setShowEditEventModal(true);
  };

  // Handle update event
  const handleUpdateEvent = async () => {
    if (!editEvent.title || !editEvent.description || !editEvent.location || 
        !editEvent.date || !editEvent.capacity) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      setLoading(true)
      const eventData = {
        ...editEvent,
        capacity: parseInt(editEvent.capacity)
      };
      
      await ngoAPI.updateEvent(editingEvent._id || editingEvent.id, eventData);
      
      setShowEditEventModal(false);
      setEditingEvent(null);
      setEditEvent({
        title: '',
        description: '',
        location: '',
        date: '',
        capacity: '',
        category: 'environmental',
        image: null,
        imagePreview: null,
        duration: '',
        requiredSkills: [],
        applicationDeadline: ''
      });
      
      toast.success('Event updated successfully!');
      loadDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error updating event:', error);
      toast.error(error.response?.data?.message || 'Failed to update event');
    } finally {
      setLoading(false);
    }
  };

  // Handle delete event
  const handleDeleteEvent = async (event) => {
    if (!window.confirm(`Are you sure you want to delete "${event.title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      setLoading(true);
      await ngoAPI.deleteEvent(event._id || event.id);
      toast.success('Event deleted successfully!');
      loadDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error deleting event:', error);
      toast.error(error.response?.data?.message || 'Failed to delete event');
    } finally {
      setLoading(false);
    }
  };

  // Handle application review
  const handleReviewApplication = async (eventId, applicationId, status, reviewNote = '') => {
    try {
      await ngoAPI.reviewApplication(eventId, applicationId, { status, reviewNote });
      toast.success(`Application ${status} successfully!`);
      // Refresh data after review
      loadDashboardData();
    } catch (error) {
      console.error('Error reviewing application:', error);
      toast.error('Failed to review application');
    }
  };
  //   } catch (error) {
  //     toast.error('Failed to create event')
  //     console.error('Error creating event:', error)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  // Handle event status update
  const updateEventStatus = async (eventId, newStatus) => {
    try {
      setLoading(true)
      // In real app: await ngoAPI.updateEvent(eventId, { status: newStatus })
      
      setEvents(events.map(event => 
        event.id === eventId ? { ...event, status: newStatus } : event
      ))
      toast.success(`Event ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully!`)
    } catch (error) {
      toast.error('Failed to update event status')
    } finally {
      setLoading(false)
    }
  }

  // Load data on component mount
  useEffect(() => {
    // In real app, load NGO data from API
    // loadNGODashboardData()
  }, [])

  const renderDashboardTab = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-xs text-green-600 mt-1">{stat.change} this month</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setShowCreateEventModal(true)}
            className="flex items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5 text-blue-600 mr-3" />
            <span className="text-blue-800 font-medium">Create New Event</span>
          </button>
          <button
            onClick={() => setActiveTab('volunteers')}
            className="flex items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
          >
            <Users className="w-5 h-5 text-green-600 mr-3" />
            <span className="text-green-800 font-medium">Manage Volunteers</span>
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className="flex items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
          >
            <Calendar className="w-5 h-5 text-purple-600 mr-3" />
            <span className="text-purple-800 font-medium">View All Events</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <UserCheck className="w-5 h-5 text-green-500 mr-3" />
            <div>
              <p className="text-sm text-gray-800">New volunteer registered for River Cleanup Drive</p>
              <p className="text-xs text-gray-500">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-500 mr-3" />
            <div>
              <p className="text-sm text-gray-800">Recycling Workshop event updated</p>
              <p className="text-xs text-gray-500">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <Heart className="w-5 h-5 text-red-500 mr-3" />
            <div>
              <p className="text-sm text-gray-800">Community Garden Project received positive feedback</p>
              <p className="text-xs text-gray-500">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderEventsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">My Events</h2>
        <button
          onClick={() => setShowCreateEventModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Event
        </button>
      </div>

      <div className="grid gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">{event.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    event.status === 'active' ? 'bg-green-100 text-green-800' :
                    event.status === 'full' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {event.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{event.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    {event.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    {event.registered}/{event.capacity} registered
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditEvent(event)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  title="Edit Event"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteEvent(event)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  title="Delete Event"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => updateEventStatus(event.id, event.status === 'active' ? 'inactive' : 'active')}
                  className={`p-2 rounded-lg ${
                    event.status === 'active' 
                      ? 'text-orange-600 hover:bg-orange-50' 
                      : 'text-green-600 hover:bg-green-50'
                  }`}
                  title={event.status === 'active' ? 'Deactivate Event' : 'Activate Event'}
                >
                  {event.status === 'active' ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                </button>
                <button
                  className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                  title="View Details"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${(event.registered / event.capacity) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderVolunteersTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Registered Volunteers</h2>
      
      <div className="grid gap-4">
        {volunteers.map((volunteer) => (
          <div key={volunteer.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{volunteer.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    volunteer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {volunteer.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    {volunteer.email}
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    {volunteer.phone}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    {volunteer.totalHours} volunteer hours
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Joined {new Date(volunteer.joinDate).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-sm text-gray-600 mb-1">Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {volunteer.skills.map((skill, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-1">Registered Events:</p>
                  <div className="flex flex-wrap gap-2">
                    {volunteer.registeredEvents.map((event, index) => (
                      <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        {event}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                  title="Contact Volunteer"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Clean Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-900">
                  NGO Dashboard
                </h1>
                <p className="text-gray-500 text-sm">Event & Volunteer Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => window.location.reload()}
                disabled={loading}
                className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button
                onClick={() => setShowCreateEventModal(true)}
                disabled={loading}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center space-x-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Create Event</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-14 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 py-3">
            {[
              { id: 'dashboard', label: 'Overview', icon: BarChart3, hideOnMobile: false },
              { id: 'events', label: 'My Events', icon: Calendar, hideOnMobile: false },
              { id: 'volunteers', label: 'Volunteers', icon: Users, hideOnMobile: false }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors flex-shrink-0 focus:outline-none  ${
                  activeTab === tab.id
                    ? 'text-green-700 bg-green-50 border border-green-200'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && renderDashboardTab()}
        {activeTab === 'events' && renderEventsTab()}
        {activeTab === 'volunteers' && renderVolunteersTab()}
      </div>

      {/* Modals */}
      <CreateEventModal 
        showModal={showCreateEventModal}
        setShowModal={setShowCreateEventModal}
        newEvent={newEvent}
        handleNewEventChange={handleNewEventChange}
        handleCreateEvent={handleCreateEvent}
        loading={loading}
      />
      
      <EditEventModal 
        showModal={showEditEventModal}
        setShowModal={setShowEditEventModal}
        editEvent={editEvent}
        handleEditEventChange={handleEditEventChange}
        handleUpdateEvent={handleUpdateEvent}
        loading={loading}
      />
    </div>
  )
}

export default NGODashboard
