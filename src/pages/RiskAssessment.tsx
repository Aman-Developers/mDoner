import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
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
  ExclamationTriangleIcon,
  ShieldExclamationIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  GlobeAsiaAustraliaIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import { FireIcon } from '@heroicons/react/24/solid';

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

interface RiskItem {
  id: string;
  category: string;
  description: string;
  probability: number; // 1-5
  impact: number; // 1-5
  score: number; // probability * impact
  trend: 'increasing' | 'stable' | 'decreasing';
  mitigation: string[];
  owner: string;
  status: 'identified' | 'analyzing' | 'mitigating' | 'monitoring' | 'closed';
}

interface RiskCategory {
  name: string;
  icon: any;
  color: string;
  bgColor: string;
  score: number;
}

const RiskAssessment: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(null);
  const [showMitigationModal, setShowMitigationModal] = useState(false);

  // Mock data
  const [risks, setRisks] = useState<RiskItem[]>([
    {
      id: '1',
      category: 'Financial',
      description: 'Budget overrun due to material cost inflation',
      probability: 4,
      impact: 4,
      score: 16,
      trend: 'increasing',
      mitigation: [
        'Lock in material prices with suppliers',
        'Include inflation adjustment clause in budget',
        'Maintain contingency fund of 15%'
      ],
      owner: 'Finance Director',
      status: 'mitigating'
    },
    {
      id: '2',
      category: 'Environmental',
      description: 'Delay in environmental clearance',
      probability: 3,
      impact: 5,
      score: 15,
      trend: 'stable',
      mitigation: [
        'Early engagement with environmental authorities',
        'Complete EIA assessment proactively',
        'Prepare alternative site options'
      ],
      owner: 'Environmental Officer',
      status: 'monitoring'
    },
    {
      id: '3',
      category: 'Technical',
      description: 'Skilled labor shortage in project area',
      probability: 3,
      impact: 3,
      score: 9,
      trend: 'decreasing',
      mitigation: [
        'Partner with local training institutes',
        'Plan for worker accommodation',
        'Implement skill development programs'
      ],
      owner: 'HR Manager',
      status: 'analyzing'
    },
    {
      id: '4',
      category: 'Schedule',
      description: 'Monsoon season causing construction delays',
      probability: 5,
      impact: 3,
      score: 15,
      trend: 'stable',
      mitigation: [
        'Adjust project timeline for monsoon',
        'Focus on indoor work during rainy season',
        'Implement weather monitoring system'
      ],
      owner: 'Project Manager',
      status: 'identified'
    },
    {
      id: '5',
      category: 'Regulatory',
      description: 'Changes in government policies or regulations',
      probability: 2,
      impact: 4,
      score: 8,
      trend: 'stable',
      mitigation: [
        'Regular monitoring of policy changes',
        'Maintain compliance buffer',
        'Engage legal counsel for updates'
      ],
      owner: 'Legal Advisor',
      status: 'monitoring'
    }
  ]);

  const riskCategories: RiskCategory[] = [
    {
      name: t('riskAssessment.costOverrun'),
      icon: CurrencyRupeeIcon,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      score: 65
    },
    {
      name: t('riskAssessment.delayRisk'),
      icon: ClockIcon,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      score: 45
    },
    {
      name: t('riskAssessment.environmentalRisk'),
      icon: GlobeAsiaAustraliaIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      score: 30
    },
    {
      name: t('riskAssessment.resourceRisk'),
      icon: UserGroupIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      score: 40
    },
    {
      name: t('riskAssessment.regulatoryRisk'),
      icon: DocumentTextIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      score: 25
    }
  ];

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, [id]);

  const getRiskLevel = (score: number) => {
    if (score >= 20) return { level: 'Critical', color: 'text-red-600', bg: 'bg-red-100' };
    if (score >= 15) return { level: 'High', color: 'text-orange-600', bg: 'bg-orange-100' };
    if (score >= 10) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    if (score >= 5) return { level: 'Low', color: 'text-blue-600', bg: 'bg-blue-100' };
    return { level: 'Very Low', color: 'text-green-600', bg: 'bg-green-100' };
  };

  const getOverallRiskScore = () => {
    const totalScore = risks.reduce((acc, risk) => acc + risk.score, 0);
    const maxPossibleScore = risks.length * 25; // 5 * 5 max score per risk
    return Math.round((totalScore / maxPossibleScore) * 100);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <ArrowTrendingUpIcon className="h-4 w-4 text-red-500" />;
      case 'decreasing':
        return <ArrowTrendingDownIcon className="h-4 w-4 text-green-500" />;
      default:
        return <span className="h-4 w-4 text-gray-500">→</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: any = {
      identified: { color: 'bg-gray-100 text-gray-700', label: 'Identified' },
      analyzing: { color: 'bg-blue-100 text-blue-700', label: 'Analyzing' },
      mitigating: { color: 'bg-yellow-100 text-yellow-700', label: 'Mitigating' },
      monitoring: { color: 'bg-purple-100 text-purple-700', label: 'Monitoring' },
      closed: { color: 'bg-green-100 text-green-700', label: 'Closed' }
    };
    const config = statusConfig[status] || statusConfig.identified;
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${config.color}`}>
        {config.label}
      </span>
    );
  };

  // Risk Matrix Data
  const riskMatrix = [
    [1, 2, 3, 4, 5],
    [2, 4, 6, 8, 10],
    [3, 6, 9, 12, 15],
    [4, 8, 12, 16, 20],
    [5, 10, 15, 20, 25]
  ];

  const getMatrixCellColor = (value: number) => {
    if (value >= 20) return 'bg-red-500';
    if (value >= 15) return 'bg-orange-500';
    if (value >= 10) return 'bg-yellow-500';
    if (value >= 5) return 'bg-blue-500';
    return 'bg-green-500';
  };

  // Chart data
  const radarData = {
    labels: riskCategories.map(cat => cat.name),
    datasets: [
      {
        label: 'Current Risk Level',
        data: riskCategories.map(cat => cat.score),
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(239, 68, 68, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(239, 68, 68, 1)'
      },
      {
        label: 'Acceptable Level',
        data: [30, 30, 30, 30, 30],
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderColor: 'rgba(34, 197, 94, 0.5)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(34, 197, 94, 0.5)',
        borderDash: [5, 5]
      }
    ]
  };

  const trendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Overall Risk Score',
        data: [45, 48, 52, 49, 46, 41],
        fill: true,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderColor: 'rgba(239, 68, 68, 1)',
        tension: 0.4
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

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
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
    alert('Generating risk assessment report...');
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
            <h1 className="text-2xl font-bold text-gray-900">{t('riskAssessment.title')}</h1>
            <p className="text-sm text-gray-500 mt-1">Project: North East Highway Development</p>
          </div>
          <button
            onClick={handleGenerateReport}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
            Generate Report
          </button>
        </div>

        {/* Overall Risk Score */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{t('riskAssessment.overallRisk')}</h2>
              <p className="text-sm text-gray-600 mt-1">Based on {risks.length} identified risks</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-orange-600">{getOverallRiskScore()}%</div>
              <div className="flex items-center mt-2">
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold">
                  MEDIUM-HIGH RISK
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 w-full bg-gray-200 rounded-full h-3">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500"
              style={{ width: `${getOverallRiskScore()}%` }}
            ></div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'matrix', 'mitigation', 'trend'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === tab
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab === 'overview' && 'Risk Overview'}
                {tab === 'matrix' && t('riskAssessment.riskMatrix')}
                {tab === 'mitigation' && t('riskAssessment.mitigationStrategies')}
                {tab === 'trend' && t('riskAssessment.riskTrend')}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {selectedTab === 'overview' && (
        <>
          {/* Risk Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {riskCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                  <category.icon className={`h-6 w-6 ${category.color}`} />
                  <span className={`text-2xl font-bold ${category.color}`}>
                    {category.score}%
                  </span>
                </div>
                <h3 className="text-xs font-medium text-gray-700">{category.name}</h3>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${
                      category.score >= 60 ? 'bg-red-500' :
                      category.score >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${category.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Risk Radar Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Risk Distribution</h3>
              <div className="h-80">
                <Radar data={radarData} options={chartOptions} />
              </div>
            </div>

            {/* Risk List */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Top Risks</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {risks
                  .sort((a, b) => b.score - a.score)
                  .map((risk) => {
                    const riskLevel = getRiskLevel(risk.score);
                    return (
                      <div
                        key={risk.id}
                        className="border-l-4 border-gray-200 pl-4 py-2 hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => setSelectedRisk(risk)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-1">
                              <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${riskLevel.bg} ${riskLevel.color}`}>
                                {riskLevel.level}
                              </span>
                              <span className="ml-2 text-sm font-medium text-gray-700">{risk.category}</span>
                              <span className="ml-2">{getTrendIcon(risk.trend)}</span>
                            </div>
                            <p className="text-sm text-gray-900">{risk.description}</p>
                            <div className="flex items-center mt-1 text-xs text-gray-500">
                              <span>P: {risk.probability}</span>
                              <span className="mx-2">×</span>
                              <span>I: {risk.impact}</span>
                              <span className="mx-2">=</span>
                              <span className="font-semibold">Score: {risk.score}</span>
                              <span className="ml-4">{getStatusBadge(risk.status)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </>
      )}

      {selectedTab === 'matrix' && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">{t('riskAssessment.riskMatrix')}</h3>
          <div className="flex space-x-8">
            {/* Risk Matrix Grid */}
            <div>
              <div className="mb-2 text-sm font-medium text-gray-700 text-center">Impact →</div>
              <div className="flex">
                <div className="mr-2">
                  <div className="text-sm font-medium text-gray-700 -rotate-90 origin-center mt-20">← Probability</div>
                </div>
                <div>
                  <div className="grid grid-cols-5 gap-1">
                    {/* Impact labels */}
                    <div className="h-8"></div>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="h-8 flex items-center justify-center text-xs font-medium text-gray-600">
                        {i}
                      </div>
                    ))}

                    {/* Matrix rows */}
                    {[4, 3, 2, 1, 0].map((rowIndex) => (
                      <React.Fragment key={rowIndex}>
                        <div className="h-16 w-8 flex items-center justify-center text-xs font-medium text-gray-600">
                          {5 - rowIndex}
                        </div>
                        {[0, 1, 2, 3, 4].map((colIndex) => {
                          const value = riskMatrix[rowIndex][colIndex];
                          const cellRisks = risks.filter(
                            r => r.probability === (5 - rowIndex) && r.impact === (colIndex + 1)
                          );
                          return (
                            <div
                              key={colIndex}
                              className={`h-16 w-16 flex items-center justify-center text-white font-bold relative ${getMatrixCellColor(value)} opacity-80 hover:opacity-100 transition-opacity cursor-pointer`}
                            >
                              <span className="text-lg">{value}</span>
                              {cellRisks.length > 0 && (
                                <div className="absolute top-1 right-1 bg-white text-gray-800 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                                  {cellRisks.length}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 mb-3">Risk Levels</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 mr-3"></div>
                  <span className="text-sm">Critical (20-25)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-orange-500 mr-3"></div>
                  <span className="text-sm">High (15-19)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-500 mr-3"></div>
                  <span className="text-sm">Medium (10-14)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 mr-3"></div>
                  <span className="text-sm">Low (5-9)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 mr-3"></div>
                  <span className="text-sm">Very Low (1-4)</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Matrix Summary</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>• Total Risks Identified: {risks.length}</p>
                  <p>• Critical Risks: {risks.filter(r => r.score >= 20).length}</p>
                  <p>• High Risks: {risks.filter(r => r.score >= 15 && r.score < 20).length}</p>
                  <p>• Medium Risks: {risks.filter(r => r.score >= 10 && r.score < 15).length}</p>
                  <p>• Low Risks: {risks.filter(r => r.score < 10).length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'mitigation' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">{t('riskAssessment.mitigationStrategies')}</h3>
            <div className="space-y-4">
              {risks
                .sort((a, b) => b.score - a.score)
                .map((risk) => {
                  const riskLevel = getRiskLevel(risk.score);
                  return (
                    <div key={risk.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center">
                            <FireIcon className={`h-5 w-5 mr-2 ${riskLevel.color}`} />
                            <h4 className="font-medium text-gray-900">{risk.description}</h4>
                          </div>
                          <div className="flex items-center mt-1 space-x-3">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${riskLevel.bg} ${riskLevel.color}`}>
                              {riskLevel.level} Risk
                            </span>
                            {getStatusBadge(risk.status)}
                            <span className="text-sm text-gray-500">Owner: {risk.owner}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">{risk.score}</div>
                          <div className="text-xs text-gray-500">Risk Score</div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3">
                        <h5 className="font-medium text-gray-700 mb-2">Mitigation Strategies:</h5>
                        <ul className="space-y-1">
                          {risk.mitigation.map((strategy, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircleIcon className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{strategy}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'trend' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">{t('riskAssessment.riskTrend')}</h3>
            <div className="h-80">
              <Line data={trendData} options={lineOptions} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Risk Movement</h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-red-900">Increasing Risks</span>
                  <ArrowTrendingUpIcon className="h-5 w-5 text-red-600" />
                </div>
                <div className="space-y-1">
                  {risks.filter(r => r.trend === 'increasing').map(risk => (
                    <div key={risk.id} className="text-sm text-red-700">
                      • {risk.description}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-yellow-900">Stable Risks</span>
                  <span className="text-yellow-600">→</span>
                </div>
                <div className="space-y-1">
                  {risks.filter(r => r.trend === 'stable').map(risk => (
                    <div key={risk.id} className="text-sm text-yellow-700">
                      • {risk.description}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-green-900">Decreasing Risks</span>
                  <ArrowTrendingDownIcon className="h-5 w-5 text-green-600" />
                </div>
                <div className="space-y-1">
                  {risks.filter(r => r.trend === 'decreasing').map(risk => (
                    <div key={risk.id} className="text-sm text-green-700">
                      • {risk.description}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Risk Detail Modal */}
      {selectedRisk && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50" onClick={() => setSelectedRisk(null)}>
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full m-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold">Risk Details</h3>
              <button
                onClick={() => setSelectedRisk(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircleIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Description</p>
                <p className="font-medium">{selectedRisk.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="font-medium">{selectedRisk.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Owner</p>
                  <p className="font-medium">{selectedRisk.owner}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Risk Score</p>
                  <p className="font-medium">{selectedRisk.score} (P:{selectedRisk.probability} × I:{selectedRisk.impact})</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <div className="mt-1">{getStatusBadge(selectedRisk.status)}</div>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Mitigation Strategies</p>
                <ul className="space-y-1">
                  {selectedRisk.mitigation.map((strategy, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-gray-400 mr-2">•</span>
                      <span className="text-sm">{strategy}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskAssessment;
