import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  DocumentArrowUpIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  DocumentTextIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProjects: 156,
    underReview: 23,
    approved: 98,
    rejected: 35,
    highRisk: 12,
    mediumRisk: 45,
    lowRisk: 99
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const projectTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Submitted',
        data: [12, 19, 23, 25, 22, 30],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Approved',
        data: [8, 15, 18, 20, 18, 25],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const projectTypeData = {
    labels: ['Road', 'Healthcare', 'Education', 'Tourism', 'Water Supply', 'Others'],
    datasets: [
      {
        data: [35, 25, 20, 15, 18, 12],
        backgroundColor: [
          'rgb(59, 130, 246)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(163, 99, 221)',
          'rgb(251, 191, 36)',
          'rgb(156, 163, 175)'
        ]
      }
    ]
  };

  const riskDistributionData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [
      {
        label: 'Projects',
        data: [stats.highRisk, stats.mediumRisk, stats.lowRisk],
        backgroundColor: ['rgb(239, 68, 68)', 'rgb(251, 191, 36)', 'rgb(34, 197, 94)']
      }
    ]
  };

  const recentActivities = [
    { id: 1, project: 'NH-37 Road Widening', state: 'Assam', status: 'approved', time: '2 hours ago' },
    { id: 2, project: 'Primary Health Center', state: 'Manipur', status: 'review', time: '4 hours ago' },
    { id: 3, project: 'Tourism Infrastructure', state: 'Meghalaya', status: 'rejected', time: '6 hours ago' },
    { id: 4, project: 'Water Supply Scheme', state: 'Tripura', status: 'approved', time: '1 day ago' },
    { id: 5, project: 'School Building Construction', state: 'Mizoram', status: 'review', time: '2 days ago' }
  ];

  const StatCard = ({ title, value, icon: Icon, change, changeType }: any) => (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900 mt-2">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              {changeType === 'increase' ? (
                <ArrowUpIcon className="h-4 w-4 text-green-500" />
              ) : (
                <ArrowDownIcon className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-sm ml-1 ${changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                {change}%
              </span>
            </div>
          )}
        </div>
        <div className="bg-primary-50 p-3 rounded-lg">
          <Icon className="h-6 w-6 text-primary-600" />
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.title')}</h1>
        <p className="text-gray-600 mt-1">{t('dashboard.welcome')}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title={t('dashboard.totalProjects')} 
          value={stats.totalProjects} 
          icon={DocumentTextIcon}
          change={12}
          changeType="increase"
        />
        <StatCard 
          title={t('dashboard.underReview')} 
          value={stats.underReview} 
          icon={ClockIcon}
          change={8}
          changeType="decrease"
        />
        <StatCard 
          title={t('dashboard.approved')} 
          value={stats.approved} 
          icon={CheckCircleIcon}
          change={15}
          changeType="increase"
        />
        <StatCard 
          title={t('dashboard.rejected')} 
          value={stats.rejected} 
          icon={XCircleIcon}
          change={3}
          changeType="decrease"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Trends */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.projectTrends')}</h3>
          <Line 
            data={projectTrendData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom' as const
                }
              },
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }}
          />
        </div>

        {/* Risk Distribution */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.riskAssessment')}</h3>
          <Doughnut 
            data={riskDistributionData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom' as const
                }
              }
            }}
          />
        </div>
      </div>

      {/* Project Types and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Types */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Categories</h3>
          <Bar
            data={projectTypeData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }}
          />
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.recentActivity')}</h3>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.project}</p>
                  <p className="text-xs text-gray-500">{activity.state} • {activity.time}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  activity.status === 'approved' 
                    ? 'bg-green-100 text-green-800'
                    : activity.status === 'rejected'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.quickActions')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/upload')}
            className="flex items-center justify-center p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
          >
            <DocumentArrowUpIcon className="h-6 w-6 text-primary-600 mr-2" />
            <span className="text-primary-700 font-medium">{t('dashboard.uploadNewDPR')}</span>
          </button>
          <button
            onClick={() => navigate('/reports')}
            className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
          >
            <DocumentTextIcon className="h-6 w-6 text-green-600 mr-2" />
            <span className="text-green-700 font-medium">{t('dashboard.viewAllReports')}</span>
          </button>
          <button
            onClick={() => navigate('/analysis')}
            className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
          >
            <ChartBarIcon className="h-6 w-6 text-purple-600 mr-2" />
            <span className="text-purple-700 font-medium">View Analytics</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;