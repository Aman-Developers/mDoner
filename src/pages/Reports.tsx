import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  DocumentTextIcon,
  ArrowDownTrayIcon,
  EnvelopeIcon,
  FunnelIcon,
  CalendarIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ChartBarIcon,
  DocumentChartBarIcon,
  TableCellsIcon,
  PresentationChartLineIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  EyeIcon,
  TrashIcon,
  ShareIcon
} from '@heroicons/react/24/outline';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

interface Report {
  id: string;
  name: string;
  type: 'analysis' | 'risk' | 'progress' | 'financial' | 'compliance';
  project: string;
  generatedBy: string;
  generatedOn: string;
  status: 'completed' | 'generating' | 'failed';
  size: string;
  format: 'PDF' | 'Excel' | 'Word';
  tags: string[];
}

interface FilterOptions {
  type: string;
  status: string;
  dateRange: string;
  project: string;
}

const Reports: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('all');
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    type: 'all',
    status: 'all',
    dateRange: 'all',
    project: 'all'
  });

  // Mock data
  const [reports, setReports] = useState<Report[]>([
    {
      id: '1',
      name: 'Q2 2025 DPR Analysis Report',
      type: 'analysis',
      project: 'North East Highway Development',
      generatedBy: 'Rajesh Kumar',
      generatedOn: '2025-10-12T10:30:00',
      status: 'completed',
      size: '2.4 MB',
      format: 'PDF',
      tags: ['Q2', 'Highway', 'Analysis']
    },
    {
      id: '2',
      name: 'Risk Assessment - October 2025',
      type: 'risk',
      project: 'Assam Tourism Infrastructure',
      generatedBy: 'Priya Sharma',
      generatedOn: '2025-10-11T14:15:00',
      status: 'completed',
      size: '1.8 MB',
      format: 'PDF',
      tags: ['Risk', 'Tourism', 'October']
    },
    {
      id: '3',
      name: 'Monthly Progress Report',
      type: 'progress',
      project: 'Sikkim Healthcare Facility',
      generatedBy: 'Admin',
      generatedOn: '2025-10-10T09:00:00',
      status: 'completed',
      size: '3.1 MB',
      format: 'Excel',
      tags: ['Progress', 'Healthcare', 'Monthly']
    },
    {
      id: '4',
      name: 'Financial Audit Report 2025',
      type: 'financial',
      project: 'All Projects',
      generatedBy: 'Finance Team',
      generatedOn: '2025-10-09T16:45:00',
      status: 'completed',
      size: '5.2 MB',
      format: 'Excel',
      tags: ['Financial', 'Audit', '2025']
    },
    {
      id: '5',
      name: 'Compliance Check Report',
      type: 'compliance',
      project: 'Meghalaya Water Supply',
      generatedBy: 'Legal Team',
      generatedOn: '2025-10-08T11:20:00',
      status: 'generating',
      size: '-',
      format: 'Word',
      tags: ['Compliance', 'Water', 'Legal']
    },
    {
      id: '6',
      name: 'Environmental Impact Assessment',
      type: 'compliance',
      project: 'Nagaland Road Construction',
      generatedBy: 'Environmental Officer',
      generatedOn: '2025-10-07T13:30:00',
      status: 'completed',
      size: '4.7 MB',
      format: 'PDF',
      tags: ['Environment', 'Impact', 'Road']
    }
  ]);

  const reportTypes = [
    { value: 'analysis', label: 'Analysis Report', icon: ChartBarIcon },
    { value: 'risk', label: 'Risk Assessment', icon: DocumentChartBarIcon },
    { value: 'progress', label: 'Progress Report', icon: PresentationChartLineIcon },
    { value: 'financial', label: 'Financial Report', icon: TableCellsIcon },
    { value: 'compliance', label: 'Compliance Report', icon: DocumentTextIcon }
  ];

  const projects = [
    'North East Highway Development',
    'Assam Tourism Infrastructure',
    'Sikkim Healthcare Facility',
    'Meghalaya Water Supply',
    'Nagaland Road Construction',
    'Manipur Education Infrastructure',
    'Tripura Agriculture Development',
    'Mizoram Electricity Infrastructure'
  ];

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'generating':
        return <ClockIcon className="h-5 w-5 text-yellow-500 animate-spin" />;
      case 'failed':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    const reportType = reportTypes.find(rt => rt.value === type);
    if (reportType) {
      const Icon = reportType.icon;
      return <Icon className="h-5 w-5 text-gray-400" />;
    }
    return <DocumentTextIcon className="h-5 w-5 text-gray-400" />;
  };

  const getFormatColor = (format: string) => {
    switch (format) {
      case 'PDF':
        return 'bg-red-100 text-red-700';
      case 'Excel':
        return 'bg-green-100 text-green-700';
      case 'Word':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleGenerateReport = (reportType: string) => {
    const newReport: Report = {
      id: String(reports.length + 1),
      name: `New ${reportType} Report`,
      type: reportType as Report['type'],
      project: projects[0],
      generatedBy: 'Current User',
      generatedOn: new Date().toISOString(),
      status: 'generating',
      size: '-',
      format: 'PDF',
      tags: [reportType]
    };
    setReports([newReport, ...reports]);
    setShowGenerateModal(false);
    
    // Simulate report generation
    setTimeout(() => {
      setReports(prevReports => 
        prevReports.map(r => 
          r.id === newReport.id 
            ? { ...r, status: 'completed', size: '2.1 MB' }
            : r
        )
      );
    }, 3000);
  };

  const handleDownload = (report: Report) => {
    alert(`Downloading ${report.name}.${report.format.toLowerCase()}`);
  };

  const handleEmail = (report: Report) => {
    alert(`Emailing ${report.name} to recipients...`);
  };

  const handleDelete = (reportId: string) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      setReports(reports.filter(r => r.id !== reportId));
    }
  };

  const handleBulkDownload = () => {
    alert(`Downloading ${selectedReports.length} selected reports...`);
    setSelectedReports([]);
  };

  const filteredReports = reports.filter(report => {
    if (filters.type !== 'all' && report.type !== filters.type) return false;
    if (filters.status !== 'all' && report.status !== filters.status) return false;
    if (filters.project !== 'all' && report.project !== filters.project) return false;
    if (searchQuery && !report.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const reportStats = {
    total: reports.length,
    completed: reports.filter(r => r.status === 'completed').length,
    generating: reports.filter(r => r.status === 'generating').length,
    failed: reports.filter(r => r.status === 'failed').length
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
            <h1 className="text-2xl font-bold text-gray-900">{t('reports.title')}</h1>
            <p className="text-sm text-gray-500 mt-1">Generate, view, and manage all project reports</p>
          </div>
          <button
            onClick={() => setShowGenerateModal(true)}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            {t('reports.generateNew')}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-gray-900">{reportStats.total}</p>
              </div>
              <DocumentTextIcon className="h-8 w-8 text-gray-400" />
            </div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{reportStats.completed}</p>
              </div>
              <CheckCircleIcon className="h-8 w-8 text-green-400" />
            </div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Generating</p>
                <p className="text-2xl font-bold text-yellow-600">{reportStats.generating}</p>
              </div>
              <ClockIcon className="h-8 w-8 text-yellow-400" />
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Failed</p>
                <p className="text-2xl font-bold text-red-600">{reportStats.failed}</p>
              </div>
              <XCircleIcon className="h-8 w-8 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Types</option>
              {reportTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>

            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="generating">Generating</option>
              <option value="failed">Failed</option>
            </select>

            <select
              value={filters.project}
              onChange={(e) => setFilters({ ...filters, project: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Projects</option>
              {projects.map(project => (
                <option key={project} value={project}>{project}</option>
              ))}
            </select>

            <button
              onClick={() => setFilters({ type: 'all', status: 'all', dateRange: 'all', project: 'all' })}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {selectedReports.length > 0 && (
          <div className="mt-4 flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <span className="text-sm text-blue-700">
              {selectedReports.length} report(s) selected
            </span>
            <div className="flex gap-2">
              <button
                onClick={handleBulkDownload}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
              >
                Download Selected
              </button>
              <button
                onClick={() => setSelectedReports([])}
                className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors"
              >
                Clear Selection
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedReports.length === filteredReports.length && filteredReports.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedReports(filteredReports.map(r => r.id));
                      } else {
                        setSelectedReports([]);
                      }
                    }}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Report
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Project
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Generated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Format
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedReports.includes(report.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedReports([...selectedReports, report.id]);
                        } else {
                          setSelectedReports(selectedReports.filter(id => id !== report.id));
                        }
                      }}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {getTypeIcon(report.type)}
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{report.name}</div>
                        <div className="text-xs text-gray-500">
                          {report.tags.map(tag => (
                            <span key={tag} className="inline-block px-2 py-0.5 mr-1 text-xs bg-gray-100 text-gray-600 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{report.project}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatDate(report.generatedOn)}</div>
                    <div className="text-xs text-gray-500">by {report.generatedBy}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(report.status)}
                      <span className="ml-2 text-sm text-gray-900 capitalize">{report.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-semibold rounded ${getFormatColor(report.format)}`}>
                      {report.format}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {report.size}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => alert(`Viewing ${report.name}`)}
                        className="text-gray-400 hover:text-gray-600"
                        title="View"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDownload(report)}
                        className="text-blue-400 hover:text-blue-600"
                        title="Download"
                        disabled={report.status !== 'completed'}
                      >
                        <ArrowDownTrayIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleEmail(report)}
                        className="text-green-400 hover:text-green-600"
                        title="Email"
                        disabled={report.status !== 'completed'}
                      >
                        <EnvelopeIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => alert(`Sharing ${report.name}`)}
                        className="text-purple-400 hover:text-purple-600"
                        title="Share"
                        disabled={report.status !== 'completed'}
                      >
                        <ShareIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(report.id)}
                        className="text-red-400 hover:text-red-600"
                        title="Delete"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredReports.length === 0 && (
            <div className="text-center py-12">
              <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No reports found matching your criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowGenerateModal(false)}>
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full m-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">{t('reports.generateNew')}</h3>
                <p className="text-sm text-gray-500 mt-1">Select the type of report you want to generate</p>
              </div>
              <button
                onClick={() => setShowGenerateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircleIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reportTypes.map(type => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.value}
                    onClick={() => handleGenerateReport(type.value)}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-primary-100">
                        <Icon className="h-6 w-6 text-gray-600 group-hover:text-primary-600" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-medium text-gray-900">{type.label}</h4>
                        <p className="text-xs text-gray-500">Generate {type.label.toLowerCase()}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start">
                <DocumentTextIcon className="h-5 w-5 text-blue-600 mt-0.5 mr-2" />
                <div className="text-sm text-blue-900">
                  <p className="font-medium mb-1">Report Generation Options</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Select project and date range after choosing report type</li>
                    <li>• Reports are generated in PDF format by default</li>
                    <li>• You can export to Excel or Word after generation</li>
                    <li>• Email notifications will be sent once complete</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
