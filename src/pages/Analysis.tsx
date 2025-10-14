import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
  BarElement,
  Filler
} from 'chart.js';
import { Line, Doughnut, Radar, Bar } from 'react-chartjs-2';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon,
  ChartBarIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { ChevronRightIcon } from '@heroicons/react/24/solid';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
  BarElement,
  Filler
);

interface AnalysisMetrics {
  completenessScore: number;
  complianceScore: number;
  technicalFeasibility: number;
  financialViability: number;
  riskScore: number;
  environmentalImpact: number;
  socialImpact: number;
}

interface Issue {
  id: string;
  severity: 'high' | 'medium' | 'low';
  category: string;
  description: string;
  recommendation: string;
}

interface ProjectData {
  id: string;
  name: string;
  state: string;
  district: string;
  projectType: string;
  estimatedCost: number;
  duration: number;
  uploadDate: string;
  status: string;
}

const Analysis: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('overview');
  
  // Mock data - in production, this would come from an API
  const [projectData, setProjectData] = useState<ProjectData>({
    id: id || '1',
    name: 'North East Highway Development Project',
    state: 'Assam',
    district: 'Kamrup',
    projectType: 'road',
    estimatedCost: 50000000,
    duration: 24,
    uploadDate: '2025-10-10',
    status: 'under_review'
  });

  const [metrics, setMetrics] = useState<AnalysisMetrics>({
    completenessScore: 85,
    complianceScore: 92,
    technicalFeasibility: 78,
    financialViability: 88,
    riskScore: 35,
    environmentalImpact: 72,
    socialImpact: 90
  });

  const [issues, setIssues] = useState<Issue[]>([
    {
      id: '1',
      severity: 'high',
      category: 'Documentation',
      description: 'Environmental clearance certificate not attached',
      recommendation: 'Obtain and attach environmental clearance from State Pollution Control Board'
    },
    {
      id: '2',
      severity: 'medium',
      category: 'Budget',
      description: 'Contingency fund allocation is below recommended 10%',
      recommendation: 'Increase contingency fund allocation to 10-15% of total project cost'
    },
    {
      id: '3',
      severity: 'low',
      category: 'Timeline',
      description: 'Monsoon season not adequately considered in project timeline',
      recommendation: 'Adjust timeline to account for monsoon delays'
    }
  ]);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, [id]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // Chart configurations
  const radarData = {
    labels: [
      t('analysis.completenessScore'),
      t('analysis.complianceCheck'),
      t('analysis.technicalFeasibility'),
      t('analysis.financialViability'),
      t('analysis.environmentalImpact'),
      t('analysis.socialImpact')
    ],
    datasets: [
      {
        label: 'Score',
        data: [
          metrics.completenessScore,
          metrics.complianceScore,
          metrics.technicalFeasibility,
          metrics.financialViability,
          metrics.environmentalImpact,
          metrics.socialImpact
        ],
        backgroundColor: 'rgba(6, 182, 212, 0.2)',
        borderColor: 'rgba(6, 182, 212, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(6, 182, 212, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(6, 182, 212, 1)'
      }
    ]
  };

  const doughnutData = {
    labels: ['Completed', 'Pending', 'Issues'],
    datasets: [
      {
        data: [65, 25, 10],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(251, 191, 36, 1)',
          'rgba(239, 68, 68, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const barData = {
    labels: ['Budget', 'Timeline', 'Resources', 'Quality', 'Compliance'],
    datasets: [
      {
        label: 'Current Status',
        data: [88, 75, 92, 85, 95],
        backgroundColor: 'rgba(6, 182, 212, 0.8)',
        borderColor: 'rgba(6, 182, 212, 1)',
        borderWidth: 1
      },
      {
        label: 'Target',
        data: [100, 100, 100, 100, 100],
        backgroundColor: 'rgba(156, 163, 175, 0.3)',
        borderColor: 'rgba(156, 163, 175, 1)',
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100
      }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  };

  const handleGenerateReport = () => {
    // In production, this would generate and download a PDF report
    alert('Generating analysis report...');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('analysis.title')}</h1>
            <div className="flex items-center mt-2 text-sm text-gray-500">
              <span>{projectData.name}</span>
              <ChevronRightIcon className="h-4 w-4 mx-2" />
              <span>{projectData.state}</span>
              <ChevronRightIcon className="h-4 w-4 mx-2" />
              <span>{projectData.district}</span>
            </div>
          </div>
          <button
            onClick={handleGenerateReport}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
            {t('analysis.generateReport')}
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'detailed', 'budget', 'timeline', 'impact'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === tab
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab === 'overview' && t('analysis.executiveSummary')}
                {tab === 'detailed' && t('analysis.detailedAnalysis')}
                {tab === 'budget' && t('analysis.budgetAnalysis')}
                {tab === 'timeline' && t('analysis.timelineAssessment')}
                {tab === 'impact' && 'Impact Assessment'}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {selectedTab === 'overview' && (
        <>
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries({
              completenessScore: { icon: DocumentTextIcon, label: t('analysis.completenessScore') },
              complianceScore: { icon: ShieldCheckIcon, label: t('analysis.complianceCheck') },
              technicalFeasibility: { icon: ChartBarIcon, label: t('analysis.technicalFeasibility') },
              financialViability: { icon: CurrencyRupeeIcon, label: t('analysis.financialViability') }
            }).map(([key, { icon: Icon, label }]) => (
              <div key={key} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon className="h-8 w-8 text-gray-400" />
                  <span className={`text-3xl font-bold ${getScoreColor(metrics[key as keyof AnalysisMetrics])}`}>
                    {metrics[key as keyof AnalysisMetrics]}%
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-900">{label}</h3>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      metrics[key as keyof AnalysisMetrics] >= 80 ? 'bg-green-500' :
                      metrics[key as keyof AnalysisMetrics] >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${metrics[key as keyof AnalysisMetrics]}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Overall Assessment</h3>
              <div className="h-80">
                <Radar data={radarData} options={chartOptions} />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Compliance Status</h3>
              <div className="h-80">
                <Doughnut data={doughnutData} options={{ ...chartOptions, scales: undefined }} />
              </div>
            </div>
          </div>

          {/* Issues and Recommendations */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">{t('analysis.identifiedIssues')}</h3>
            <div className="space-y-4">
              {issues.map((issue) => (
                <div key={issue.id} className="border-l-4 border-gray-200 pl-4 py-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-1">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getSeverityColor(issue.severity)}`}>
                          {issue.severity.toUpperCase()}
                        </span>
                        <span className="ml-2 text-sm font-medium text-gray-700">{issue.category}</span>
                      </div>
                      <p className="text-gray-900 mb-1">{issue.description}</p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Recommendation:</span> {issue.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {selectedTab === 'detailed' && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">{t('analysis.detailedAnalysis')}</h3>
          <div className="h-96">
            <Bar data={barData} options={barOptions} />
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Strengths</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Strong compliance with regulatory requirements</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Comprehensive stakeholder engagement plan</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Well-defined project milestones</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Areas for Improvement</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Risk mitigation strategies need enhancement</span>
                </li>
                <li className="flex items-start">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Budget allocation for contingencies is insufficient</span>
                </li>
                <li className="flex items-start">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Environmental impact assessment requires updates</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'budget' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">{t('analysis.budgetAnalysis')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total Budget</p>
                <p className="text-2xl font-bold text-gray-900">₹{(projectData.estimatedCost / 10000000).toFixed(2)} Cr</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Cost per km</p>
                <p className="text-2xl font-bold text-gray-900">₹2.5 Cr</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Contingency Fund</p>
                <p className="text-2xl font-bold text-yellow-600">7.5%</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Civil Works</span>
                <span className="font-semibold">40%</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Land Acquisition</span>
                <span className="font-semibold">25%</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Equipment & Machinery</span>
                <span className="font-semibold">15%</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-700">Labor Costs</span>
                <span className="font-semibold">12.5%</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700">Contingency</span>
                <span className="font-semibold">7.5%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'timeline' && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">{t('analysis.timelineAssessment')}</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Project Duration</p>
                <p className="text-sm text-gray-600">{projectData.duration} months</p>
              </div>
              <ClockIcon className="h-8 w-8 text-gray-400" />
            </div>
            <div className="space-y-3">
              <div className="relative">
                <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-gray-300"></div>
                {[
                  { phase: 'Planning & Design', duration: '3 months', status: 'completed' },
                  { phase: 'Land Acquisition', duration: '6 months', status: 'in-progress' },
                  { phase: 'Construction Phase 1', duration: '8 months', status: 'pending' },
                  { phase: 'Construction Phase 2', duration: '7 months', status: 'pending' }
                ].map((item, index) => (
                  <div key={index} className="relative flex items-center mb-6">
                    <div className={`absolute left-0 w-8 h-8 rounded-full border-4 bg-white ${
                      item.status === 'completed' ? 'border-green-500' :
                      item.status === 'in-progress' ? 'border-yellow-500' :
                      'border-gray-300'
                    }`}>
                      {item.status === 'completed' && (
                        <CheckCircleIcon className="h-4 w-4 text-green-500 absolute inset-0 m-auto" />
                      )}
                    </div>
                    <div className="ml-12">
                      <h4 className="font-medium text-gray-900">{item.phase}</h4>
                      <p className="text-sm text-gray-600">{item.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'impact' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">{t('analysis.environmentalImpact')}</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Air Quality Impact</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Moderate</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Water Resources</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">Low</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Forest Cover</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Moderate</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Wildlife Habitat</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">Low</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Noise Pollution</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Moderate</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">{t('analysis.socialImpact')}</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Employment Generation</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">High Positive</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Displacement</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">Minimal</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Local Economy</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">High Positive</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Public Services Access</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">Improved</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Cultural Heritage</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">No Impact</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analysis;
