import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef } from "react";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Button } from "../Component/ui/button";
import { Card, CardContent } from "../Component/ui/card";
import { Progress } from "../Component/ui/progress";
import useWebSocket from "../hooks/useWebSocket.jsx";
import { BarChart3, Pause, Play, Zap, Cpu } from "lucide-react";
import { Badge } from "../Component/ui/badge";
import { gsap } from "gsap";
import { fetchJobData } from "../lib/mockApi";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement
);

export default function Dashboard() {
  const { id } = useParams();
  const resolvedId = id || "demo-job-1"; // use dummy id if not supplied
  const navigate = useNavigate();
  const [isPaused, setIsPaused] = useState(false);
  const dashboardRef = useRef(null);
  const { data: jobData } = useQuery({
    queryKey: ["job", resolvedId],
    queryFn: () => fetch(`/api/analysis/${resolvedId}`).then((res) => res.json()),
  });
  const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const { isConnected } = useWebSocket(`${wsProtocol}//${window.location.host}/ws`, resolvedId);
  const [analysisState, setAnalysisState] = useState({
    progress: 0,
    currentStep: "Initializing...",
    stepIndex: 0,
  });

  const [chartData, setChartData] = useState({
    performance: {
      labels: [],
      datasets: [{
        label: 'Sequences/sec',
        data: [],
        borderColor: '#38BDF8', // brand-primary
        backgroundColor: 'rgba(56, 189, 248, 0.2)',
        fill: true,
        tension: 0.4,
      }]
    },
    zoneStatus: {
      labels: ['Complete', 'Searching', 'Comparing', 'Inactive'],
      datasets: [{
        data: [0, 0, 0, 64],
        backgroundColor: ['#22c55e', '#3b82f6', '#a855f7', '#475569'],
        borderColor: '#0F172A', // brand-dark
      }]
    },
    matchQuality: {
      labels: [],
      datasets: [{
        label: 'Top Match Quality (%)',
        data: [],
        backgroundColor: '#71BAC6', // brand-accent
      }]
    }
  });

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setAnalysisState(prev => {
        const newProgress = Math.min(prev.progress + 2, 100);
        const newStepIndex = Math.min(Math.floor(newProgress / 20), steps.length - 1);

        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            navigate("/dashboard");
          }, 2000);
        }

        return {
          progress: newProgress,
          stepIndex: newStepIndex,
          currentStep: steps[newStepIndex]
        };
      });

      setChartData(prev => {
        const newPerfLabels = [...prev.performance.labels, new Date().toLocaleTimeString()].slice(-10);
        const newPerfData = [...prev.performance.datasets[0].data, Math.floor(Math.random() * 500) + 1200].slice(-10);

        const newZoneData = [...prev.zoneStatus.datasets[0].data];
        if (newZoneData[3] > 0) {
          newZoneData[3]--;
          const target = Math.floor(Math.random() * 3);
          newZoneData[target]++;
        }

        const newMatchLabels = [...prev.matchQuality.labels];
        const newMatchData = [...prev.matchQuality.datasets[0].data];
        if (Math.random() > 0.6) {
            const randomZone = `Zone ${Math.floor(Math.random() * 64) + 1}`;
            if (!newMatchLabels.includes(randomZone)) {
                newMatchLabels.push(randomZone);
                newMatchData.push(Math.floor(Math.random() * 15) + 80);
            }
        }
        
        return {
          performance: { ...prev.performance, labels: newPerfLabels, datasets: [{ ...prev.performance.datasets[0], data: newPerfData }] },
          zoneStatus: { ...prev.zoneStatus, datasets: [{ ...prev.zoneStatus.datasets[0], data: newZoneData }] },
          matchQuality: { ...prev.matchQuality, labels: newMatchLabels.slice(-8), datasets: [{ ...prev.matchQuality.datasets[0], data: newMatchData.slice(-8) }] }
        }
      });

    }, 1500);

    return () => clearInterval(interval);
  }, [isPaused, resolvedId, navigate]);

  useEffect(() => {
    if (dashboardRef.current) {
      gsap.fromTo(
        dashboardRef.current.children,
        { opacity: 0, y: 50, rotationX: -10 },
        { opacity: 1, y: 0, rotationX: 0, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" }
      );
    }
  }, []);

  const steps = [
    "File Validation & Quality Assessment",
    "Deep Learning Feature Extraction",
    "Unsupervised Clustering Analysis",
    "Taxonomic Classification",
    "Biodiversity Assessment & Abundance Estimation",
  ];

  const chartOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#94a3b8' }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: { color: '#94a3b8' },
      },
      x: {
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: { color: '#94a3b8' },
      },
    },
  };

  const doughnutOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: { color: '#94a3b8' }
      }
    },
  };

  console.log("Job Data:", jobData);
  if (!jobData) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
       <img src="/anim.svg" className="h-40 w-42 w-52 animate-spin" alt="Loading..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-950 to-slate-900 p-6 sm:p-8 md:p-12">
      <main ref={dashboardRef} className="space-y-8 max-w-7xl mx-auto">
        {/* Analysis Status Header */}
        <div className="flex flex-col md:flex-row justify-between items-center text-brand-200">
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold mb-1 tracking-tight">Analysis Dashboard</h1>
            <p className="text-lg font-light text-brand-400">
              Real-time ZHNSW algorithm performance monitoring
            </p>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Badge variant="outline" className="border-green-400/40 bg-green-900/20 text-green-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>{isConnected ? "Connected" : "Connecting..."}</span>
            </Badge>
            <Button
              variant={isPaused ? "default" : "destructive"}
              onClick={() => setIsPaused(!isPaused)}
              className="flex items-center space-x-2"
              data-testid="button-pause"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              <span>{isPaused ? "Resume" : "Pause"}</span>
            </Button>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="bg-brand-900/80 border border-brand-800 rounded-2xl shadow-lg p-6 sm:p-8 text-brand-100 backdrop-blur-sm">
          <h3 className="text-xl font-semibold mb-6 text-brand-200">ZHNSW Algorithm Analysis</h3>

          <div className="flex flex-col lg:flex-row justify-between items-center mb-6 space-y-6 lg:space-y-0 lg:space-x-4">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-8 h-8 flex items-center justify-center rounded-full font-semibold text-sm ${
                    index < analysisState.stepIndex
                      ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white"
                      : index === analysisState.stepIndex
                      ? "bg-brand-700 text-white ring-2 ring-brand-400"
                      : "bg-brand-800 text-brand-400"
                  }`}
                >
                  {index < analysisState.stepIndex ? "✓" : index + 1}
                </div>
              ))}
            </div>
            <div className="text-center">
              <h4 className="text-brand-300 text-lg font-semibold glow-effect select-none" data-testid="text-current-step">
                {analysisState.currentStep}
              </h4>
              <p className="text-brand-400 select-none">
                Step {analysisState.stepIndex + 1} of {steps.length}
              </p>
              <div className="mt-4 relative w-72">
                <div className="absolute inset-0 shimmer opacity-30 rounded-lg" />
                <Progress value={analysisState.progress} className="relative z-10 h-3 rounded-lg" />
                <p className="text-sm text-brand-400 mt-2 select-none">
                  <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
                    {analysisState.progress}%
                  </span> Complete
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Zone Status Chart */}
          <Card className="bg-brand-900/80 border border-brand-800 rounded-2xl shadow-lg p-6 text-brand-100 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center text-brand-200"><Cpu className="mr-2 h-5 w-5" /> Zone Status</h3>
            <div className="h-64">
              <Doughnut data={chartData.zoneStatus} options={doughnutOptions} />
            </div>
          </Card>

          {/* Performance Chart */}
          <Card className="bg-brand-900/80 border border-brand-800 rounded-2xl shadow-lg p-6 text-brand-100 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center text-brand-200"><Zap className="mr-2 h-5 w-5" /> Real-time Performance</h3>
            <div className="h-64">
              <Line data={chartData.performance} options={chartOptions} />
            </div>
          </Card>
        </div>

        {/* Match Quality Chart */}
        <Card className="bg-brand-900/80 border border-brand-800 rounded-2xl shadow-lg p-6 text-brand-100 backdrop-blur-sm">
          <h3 className="text-lg font-semibold mb-4 flex items-center text-brand-200">
            <BarChart3 className="text-brand-400 mr-3 h-5 w-5" />
            Match Quality Distribution
          </h3>
          <div className="h-80">
            <Bar data={chartData.matchQuality} options={chartOptions} />
          </div>
        </Card>
      </main>
    </div>
  );
}
