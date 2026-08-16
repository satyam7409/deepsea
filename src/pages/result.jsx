import React, { useEffect, useState } from 'react';
import { Line, Doughnut, Scatter, Bar } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { 
  EllipsisVerticalIcon, 
  BeakerIcon, 
  SparklesIcon,
  DocumentArrowDownIcon,
  ShareIcon,
  CalendarDaysIcon
} from '@heroicons/react/24/outline';

// Chart.js registration
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

// --- MOCK DATA FALLBACK ---
const mockResultData = {
  total_read_count: 15780,
  unique_species_count: 42,
  top_species_prediction: 'Vibrio sp.',
  pie_chart_data: [
    { species_name: 'Vibrio', read_count: 3200 },
    { species_name: 'Alteromonas', read_count: 2500 },
    { species_name: 'Pseudoalteromonas', read_count: 1800 },
    { species_name: 'Shewanella', read_count: 1500 },
    { species_name: 'Photobacterium', read_count: 1200 },
    { species_name: 'Other', read_count: 5580 },
  ],
  bar_chart_data: [
    { species_name: 'Vibrio sp.', read_count: 3200 },
    { species_name: 'Alteromonas macleodii', read_count: 2500 },
    { species_name: 'Pseudoalteromonas tunicata', read_count: 1800 },
    { species_name: 'Shewanella oneidensis', read_count: 1500 },
    { species_name: 'Photobacterium profundum', read_count: 1200 },
    { species_name: 'Marinobacter adhaerens', read_count: 950 },
    { species_name: 'Erythrobacter litoralis', read_count: 800 },
    { species_name: 'Idiomarina loihiensis', read_count: 650 },
  ],
  abundance_data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    data: [200, 700, 1400, 600, 400, 900, 800, 1200],
  },
  properties_data: Array.from({ length: 50 }, () => ({
    x: Math.random() * 80 + 20,
    y: Math.random() * 2000 + 500,
  })),
};

// --- UI COMPONENTS (same as your design, no removals) ---
const PageHeader = () => (
  <div className="mb-10">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
          Analysis Results
        </h1>
        <p className="text-slate-600 mt-2 text-lg">
          Detailed breakdown of your eDNA sample analysis
        </p>
      </div>
      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-4 py-2 text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
          <ShareIcon className="w-4 h-4" />
          Share
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <DocumentArrowDownIcon className="w-4 h-4" />
          Export
        </button>
      </div>
    </div>
  </div>
);

const KpiCard = ({ stats }) => (
  <div className="bg-gradient-to-br from-white to-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {stats.map((stat) => (
        <div key={stat.label} className="flex items-center gap-6">
          <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white shadow-lg">
            <stat.icon className="w-8 h-8" />
          </div>
          <div>
            <div className="text-4xl font-bold text-slate-900 mb-1">
              {stat.value}
            </div>
            <div className="text-slate-600 font-medium">
              {stat.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ChartCard = ({ title, children, subtitle }) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
    <div className="flex justify-between items-start mb-6">
      <div>
        <h3 className="font-bold text-slate-900 text-xl mb-1">
          {title}
        </h3>
        {subtitle && (
          <p className="text-slate-500 text-sm">
            {subtitle}
          </p>
        )}
      </div>
      <button className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-lg transition-colors">
        <EllipsisVerticalIcon className="w-5 h-5" />
      </button>
    </div>
    <div className="h-80 relative">
      {children}
    </div>
  </div>
);

const TaxonomyCard = ({ data }) => {
  const total = data.datasets[0].data.reduce((sum, value) => sum + value, 0);

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="font-bold text-slate-900 text-xl mb-6">
        Taxonomic Distribution
      </h3>

      <div className="relative h-56 w-56 mx-auto mb-6">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-1">
              {total}
            </div>
            <div className="text-sm text-slate-500 font-medium">
              Total OTUs
            </div>
          </div>
        </div>
        <Doughnut
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: { 
              legend: { display: false }
            },
          }}
        />
      </div>

      <div className="space-y-4 mb-6">
        {data.labels.map((label, i) => (
          <div key={label} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3">
              <span
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: data.datasets[0].backgroundColor[i % data.datasets[0].backgroundColor.length] }}
              />
              <span className="text-slate-700 font-medium">
                {label}
              </span>
            </div>
            <span className="font-bold text-slate-900">
              {data.datasets[0].data[i]}
            </span>
          </div>
        ))}
      </div>

      <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
        Download Detailed Report
      </button>
    </div>
  );
};

const AnalysisDetailsCard = () => (
  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
    <h3 className="font-bold text-slate-900 text-xl mb-6">
      Analysis Details
    </h3>
    <div className="space-y-4">
      <div className="flex justify-between items-center py-3 border-b border-slate-100">
        <span className="text-slate-600 font-medium">Job ID</span>
        <span className="font-mono text-slate-900 bg-slate-100 px-3 py-1.5 rounded-lg text-sm">
          job_abc123
        </span>
      </div>
      <div className="flex justify-between items-center py-3 border-b border-slate-100">
        <span className="text-slate-600 font-medium">Sample Name</span>
        <span className="font-semibold text-slate-900 text-sm text-right max-w-48 truncate">
          Mariana_Trench_Run_03.fasta
        </span>
      </div>
      <div className="flex justify-between items-center py-3 border-b border-slate-100">
        <span className="text-slate-600 font-medium">Pipeline</span>
        <span className="font-semibold text-slate-900">
          Metabarcoding v2.1
        </span>
      </div>
      <div className="flex justify-between items-center py-3">
        <span className="text-slate-600 font-medium">Completed</span>
        <div className="flex items-center gap-2 text-slate-900 font-semibold">
          <CalendarDaysIcon className="w-4 h-4 text-slate-500" />
          May 24, 2024
        </div>
      </div>
    </div>
  </div>
);

const ActivityFeedCard = ({ activity }) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
    <h3 className="font-bold text-slate-900 text-xl mb-6">
      Recent Activity
    </h3>
    <div className="space-y-4">
      {activity.map((item, i) => (
        <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
          <img 
            src={item.user.avatar} 
            className="w-10 h-10 rounded-full border-2 border-white shadow-sm flex-shrink-0" 
            alt={item.user.name} 
          />
          <div className="flex-1 min-w-0">
            <p className="text-slate-700 font-medium">
              <span className="text-slate-900 font-semibold">{item.user.name}</span> {item.action}
            </p>
            <p className="text-slate-500 text-sm mt-1">
              {item.timestamp}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Get chart colors for many species (for donut) ---
const pieColors = [
  "#3b82f6", "#6366f1", "#a855f7", "#64748b", "#14b8a6", "#f59e42", "#eab308", "#f472b6", "#f87171", "#22d3ee", "#ea580c", "#db2777", "#7c3aed", "#4ade80", "#a3e635", "#6d28d9", "#b91c1c", "#059669", "#d97706", "#be185d", "#0e7490", "#9d174d" // etc (repeat if needed)
];

// --- MAIN ---
export default function Result() {
  const [result, setResult] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Load backend data
  useEffect(() => {
    fetch("http://localhost:8000/analyze_for_dashboard")
      .then(res => {
        if (!res.ok) {
          throw new Error(`Network response was not ok: ${res.statusText}`);
        }
        return res.json();
      })
      .then(data => {
        setResult(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Failed to fetch results, falling back to mock data:", error);
        setLoading(false);
        setResult(mockResultData);
      });
  }, []);

  // Example mock activity; you can change this logic
  const mockActivity = [
    { user: { name: 'Dr. Aris', avatar: "/profile.png" }, action: "shared this analysis with the team.", timestamp: "2 hours ago" },
    { user: { name: 'You', avatar: "/profile.png" }, action: "downloaded the taxonomy report.", timestamp: "Yesterday" },
    { user: { name: 'System', avatar: "/logos.png" }, action: "analysis completed successfully.", timestamp: "2 days ago" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold text-blue-700">
        Loading results...
      </div>
    );
  }
  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 font-semibold text-lg">
        Failed to load results. Please try again later.
      </div>
    );
  }

  // Build KPI stats card
  const kpiStats = [
    { label: 'Species Identified', value: result.total_read_count, icon: BeakerIcon },
    { label: 'Novel Types Found', value: result.unique_species_count, icon: SparklesIcon },
  ];

  // Pie/Donut (Taxonomy) data
  const taxonomyData = {
    labels: result.pie_chart_data.map(e => e.species_name),
    datasets: [
      {
        data: result.pie_chart_data.map(e => e.read_count),
        backgroundColor: pieColors,
        borderWidth: 0,
        hoverOffset: 12,
      }
    ],
  };

  // Bar chart data
  const classificationData = {
    labels: result.bar_chart_data.map(e => e.species_name),
    datasets: [
      {
        label: 'Reads per Species',
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        borderColor: '#6366f1',
        borderRadius: 6,
        data: result.bar_chart_data.map(e => e.read_count),
        borderSkipped: false,
      },
    ],
  };

  // Placeholder data for line and scatter (unless your backend adds these fields)
  const abundanceData = {
    labels: result.abundance_data?.labels ?? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: 'Species Abundance',
        data: result.abundance_data?.data ?? [200, 700, 1400, 600, 400, 900, 800, 1200],
        tension: 0.4,
        fill: true,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: '#3b82f6',
        borderWidth: 3,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
      }
    ],
  };

  const propertiesData = {
    datasets: [
      {
        label: 'GC Content vs. Sequence Length',
        data: result.properties_data || Array.from({ length: 50 }, () => ({
          x: Math.random() * 80 + 20,
          y: Math.random() * 2000 + 500,
        })),
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderColor: '#3b82f6',
        borderWidth: 1,
        radius: 6,
        hoverRadius: 10,
      },
    ],
  };

  const enhancedChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { 
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        cornerRadius: 8,
        padding: 12,
      }
    },
    scales: {
      y: { 
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: { color: '#64748b', font: { weight: '500' } },
        border: { display: false }
      },
      x: { 
        grid: { display: false },
        ticks: { color: '#64748b', font: { weight: '500' } },
        border: { display: false }
      },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <PageHeader />

        <div className="mb-6 bg-white rounded-xl shadow p-4 border border-gray-200">
          <h2 className="text-2xl font-bold text-blue-700">
            Final Result: {result.top_species_prediction || "N/A"}
          </h2>
        </div>
        <button
      onClick={() => navigate("/knowmore")}
      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-medium shadow hover:from-green-600 hover:to-green-700 transition-all flex items-center gap-2"
      type="button"
    >
      <span>Know More</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
        />
      </svg>
    </button>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="xl:col-span-2 space-y-8">
            <KpiCard stats={kpiStats} />

            <ChartCard 
              title="Species Abundance Timeline"
              subtitle="Monthly distribution of identified species"
            >
              <Line data={abundanceData} options={enhancedChartOptions} />
            </ChartCard>

            <ChartCard 
              title="Abundance distribution (composition)"
              subtitle="GC content correlation with sequence length"
            >
              <Scatter
                data={propertiesData}
                options={{
                  ...enhancedChartOptions,
                  scales: {
                    x: { 
                      ...enhancedChartOptions.scales.x,
                      min: 0, 
                      max: 100,
                      title: { 
                        display: true, 
                        text: 'GC Content (%)',
                        color: '#64748b',
                        font: { weight: '600' }
                      }
                    },
                    y: { 
                      ...enhancedChartOptions.scales.y,
                      title: { 
                        display: true, 
                        text: 'Sequence Length (bp)',
                        color: '#64748b',
                        font: { weight: '600' }
                      }
                    },
                  },
                }}
              />
            </ChartCard>

            <ChartCard 
              title="Species Classification"
              subtitle="Dominant species distribution by read count"
            >
              <Bar data={classificationData} options={enhancedChartOptions} />
            </ChartCard>
          </div>
          {/* Sidebar */}
          <div className="space-y-8">
            <TaxonomyCard data={taxonomyData} />
            <AnalysisDetailsCard />
            <ActivityFeedCard activity={mockActivity} />
          </div>
        </div>
      </div>
    </div>
  );
}
