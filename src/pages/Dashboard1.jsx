import React, { useState, useEffect, useRef } from "react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  Filler,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import {
  FolderIcon,
  StarIcon,
  Cog6ToothIcon,
  TrashIcon,
  CloudIcon,
  MagnifyingGlassIcon,
  BellIcon,
  Squares2X2Icon,
  ClockIcon,
  ShareIcon,
  TagIcon,
  UsersIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  PhotoIcon,
  ArrowUpTrayIcon,
} from "@heroicons/react/24/outline";
import ProcessingModal from "../Component/layout/ProcessingModel";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

/**
 * MOCK API
 * In a real application, this would be replaced with actual API calls to your backend.
 * For now, it simulates a network request with a delay.
 */
const mockApi = {
  fetchDashboardData: () =>
    new Promise((resolve) => {
      setTimeout(
        () =>
          resolve({
            user: { name: "Dr. Aris", avatar: "/profile.png" },
            storage: { used: 178.5, total: 500 },
            quickAccess: [
              {
                id: 1,
                title: "Raw Sequence Data",
                size: "120.4 GB",
                items: 15,
                icon: FolderIcon,
              },
              {
                id: 2,
                title: "Analysis Pipelines",
                size: "5.2 MB",
                items: 4,
                icon: Cog6ToothIcon,
              },
              {
                id: 3,
                title: "Taxonomic Databases",
                size: "52.1 GB",
                items: 8,
                icon: CloudIcon,
              },
              {
                id: 4,
                title: "Generated Reports",
                size: "8.9 GB",
                items: 22,
                icon: DocumentTextIcon,
              },
            ],
            recentFiles: [
              {
                id: 5,
                name: "North Atlantic Transect",
                status: "Completed",
                size: "15.2 GB",
                modified: "Apr 10, 2024",
                icon: FolderIcon,
              },
              {
                id: 6,
                name: "Mariana Trench Samples",
                status: "Processing",
                size: "28.1 GB",
                modified: "Apr 12, 2024",
                icon: FolderIcon,
              },
              {
                id: 7,
                name: "Coral Reef Bleaching Study",
                status: "Completed",
                size: "8.5 GB",
                modified: "Yesterday",
                icon: FolderIcon,
              },
              {
                id: 8,
                name: "Arctic Meltwater eDNA",
                status: "Failed",
                size: "12.0 GB",
                modified: "Apr 9, 2024",
                icon: FolderIcon,
              },
            ],
            activity: [
              {
                user: { avatar: "/avatar1.png" },
                action:
                  "You started a new analysis: 'Pacific Gyre Microplastics'.",
                timestamp: "4 hours ago",
              },
              {
                user: { avatar: "/avatar2.png" },
                action: "Dr. Chen shared 'SILVA Database v138' with you.",
                timestamp: "Yesterday",
              },
              {
                user: { avatar: "/avatar3.png" },
                action:
                  "Analysis 'Mariana Trench Samples' reached step 3: Taxonomic Classification.",
                timestamp: "Just now",
              },
            ],
            chartData: {
              bar: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May"],
                datasets: [
                  {
                    label: "Analyses",
                    data: [5, 8, 12, 9, 15],
                    backgroundColor: "#3b82f6",
                    borderRadius: 6,
                  },
                ],
              },
              doughnut: {
                labels: ["FASTA", "Reports", "Metadata", "Other"],
                datasets: [
                  {
                    data: [65, 20, 10, 5],
                    backgroundColor: [
                      "#3b82f6",
                      "#60a5fa",
                      "#93c5fd",
                      "#dbeafe",
                    ],
                    borderWidth: 0,
                  },
                ],
              },
              line: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May"],
                datasets: [
                  {
                    label: "Unique Species Detected",
                    data: [120, 155, 140, 180, 210],
                    borderColor: "#3b82f6",
                    tension: 0.4,
                    backgroundColor: "rgba(59, 130, 246, 0.1)",
                    fill: true,
                  },
                ],
              },
            },
          }),
        500
      );
    }),
};

// --- Reusable Components ---

const QuickAccessCard = ({ item, onClick }) => (
  <div
    onClick={() => onClick(item)}
    className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-center items-start cursor-pointer group hover:border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
  >
    <item.icon className="w-8 h-8 mb-3 text-blue-500" />
    <div className="font-bold text-slate-800">{item.title}</div>
    <div className="text-xs text-slate-400 mt-1">
      {item.size} &middot; {item.items} item{item.items !== 1 ? "s" : ""}
    </div>
  </div>
);

const RecentAnalysesTable = ({ analyses, onSelect }) => (
  <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex justify-between items-center px-2 py-2">
      <h2 className="text-xl font-semibold text-slate-800">Recent Analyses</h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm mt-2">
        <thead>
          <tr className="text-slate-500 border-b border-slate-200 bg-slate-50/50">
            <th className="py-3 px-4 font-semibold">Analysis Name</th>
            <th className="py-3 px-4 font-semibold hidden sm:table-cell">
              Status
            </th>
            <th className="py-3 px-4 font-semibold hidden md:table-cell">
              Input Size
            </th>
            <th className="py-3 px-4 font-semibold">Last Update</th>
          </tr>
        </thead>
        <tbody>
          {analyses.map((analysis) => (
            <tr
              key={analysis.id}
              onClick={() => onSelect(analysis)}
              className="hover:bg-slate-50 cursor-pointer transition-colors border-b border-slate-100 last:border-b-0"
            >
              <td className="py-3 px-4 flex items-center gap-3">
                <analysis.icon className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span className="font-medium text-slate-700 truncate">
                  {analysis.name}
                </span>
              </td>
              <td className="py-3 px-4 text-slate-500 hidden sm:table-cell">
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    analysis.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : analysis.status === "Processing"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {analysis.status}
                </span>
              </td>
              <td className="py-3 px-4 text-slate-500 hidden md:table-cell">
                {analysis.size}
              </td>
              <td className="py-3 px-4 text-slate-500">{analysis.modified}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const StatCard = ({ title, children }) => (
  <div className="bg-white p-4 rounded-xl border border-slate-200 h-full flex flex-col">
    <h3 className="mb-2 font-semibold text-slate-700">{title}</h3>
    <div className="flex-grow flex items-center justify-center">{children}</div>
  </div>
);

const AnalysisDetailsPanel = ({ analysis, activity }) => {
  if (!analysis)
    return (
      <aside className="lg:col-span-1 bg-white rounded-xl shadow-sm p-6 flex items-center justify-center text-slate-500">
        Select an analysis to see details.
      </aside>
    );

  return (
    <aside className="lg:col-span-1 bg-white rounded-xl border border-slate-200 p-6 space-y-6 flex flex-col h-full shadow-sm">
      <div>
        <div className="flex items-center gap-3">
          <analysis.icon className="w-8 h-8 text-blue-500" />
          <h3 className="font-bold text-lg text-slate-800 truncate">
            {analysis.name}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 my-4 text-xs">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
            Metabarcoding
          </span>
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
            16S rRNA
          </span>
        </div>
        <div className="text-sm text-slate-500 mb-4">
          Input: {analysis.size} &middot; Updated: {analysis.modified}
        </div>
        <div className="flex items-center -space-x-2 mb-4">
          <span className="text-sm font-semibold text-slate-600 mr-4">
            Collaborators
          </span>
          {["/avatar1.png", "/avatar2.png", "/avatar3.png"].map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
            />
          ))}
          <span className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white bg-slate-100 text-xs font-semibold text-slate-500">
            +2
          </span>
        </div>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-slate-700 mb-3">Recent Activity</h4>
        <ul className="text-sm space-y-4 max-h-[260px] overflow-y-auto pr-2 -mr-2">
          {activity.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <img
                src={item.user.avatar}
                className="w-8 h-8 rounded-full mt-0.5"
                alt="user"
              />
              <div>
                <p className="text-slate-600">{item.action}</p>
                <p className="text-xs text-slate-400">{item.timestamp}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <button className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md">
        View Full Report
      </button>
    </aside>
  );
};

const ShareOptions = () => (
  <div className="flex flex-col sm:flex-row justify-around items-center p-6 gap-6">
    <button className="flex flex-col items-center gap-3 p-6 rounded-xl hover:bg-slate-100 transition-colors w-full sm:w-auto border border-slate-200 hover:border-slate-300">
      <DocumentTextIcon className="w-12 h-12 text-red-500" />
      <span className="font-semibold text-slate-700">Share as PDF</span>
    </button>
    <button className="flex flex-col items-center gap-3 p-6 rounded-xl hover:bg-slate-100 transition-colors w-full sm:w-auto border border-slate-200 hover:border-slate-300">
      <EnvelopeIcon className="w-12 h-12 text-blue-500" />
      <span className="font-semibold text-slate-700">Share via Email</span>
    </button>
    <button className="flex flex-col items-center gap-3 p-6 rounded-xl hover:bg-slate-100 transition-colors w-full sm:w-auto border border-slate-200 hover:border-slate-300">
      <PhotoIcon className="w-12 h-12 text-green-500" />
      <span className="font-semibold text-slate-700">Share as Image</span>
    </button>
  </div>
);

const FolderView = ({ folder, onFileSelect, onBack }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-4 mb-4">
      <button
        onClick={onBack}
        className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
        Back
      </button>
      <div className="flex items-center gap-3">
        <folder.icon className="w-8 h-8 text-blue-500" />
        <h2 className="text-2xl font-bold text-slate-800">{folder.title}</h2>
      </div>
    </div>
    <div className="bg-white p-4 rounded-xl border border-slate-200">
      <table className="w-full text-left text-sm mt-2">
        <thead>
          <tr className="text-slate-400 font-semibold border-b border-slate-200">
            <th className="py-3 px-4">Name</th>
            <th className="py-3 px-4 hidden md:table-cell">Size</th>
            <th className="py-3 px-4">Last Modified</th>
          </tr>
        </thead>
        <tbody>
          {folder.files.length > 0 ? (
            folder.files.map((file) => (
              <tr
                key={file.id}
                onClick={() => onFileSelect(file)}
                className="hover:bg-slate-50 cursor-pointer transition-colors border-b border-slate-100 last:border-b-0"
              >
                <td className="py-3 px-4 flex items-center gap-3">
                  <file.icon className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  <span className="font-medium text-slate-700 truncate">
                    {file.name}
                  </span>
                </td>
                <td className="py-3 px-4 text-slate-500 hidden md:table-cell">
                  {file.size}
                </td>
                <td className="py-3 px-4 text-slate-500">{file.modified}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center py-8 text-slate-500">
                This folder is empty.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

const FileDropZone = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const fileInputRef = React.useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setFileName(file.name);
      onFileSelect(file);
      e.dataTransfer.clearData();
    }
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current.click()}
      className={`relative block w-full rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 cursor-pointer ${
        isDragging
          ? "border-blue-500 bg-blue-50"
          : "border-slate-300 hover:border-blue-400 bg-white"
      }`}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <div className="flex flex-col items-center justify-center space-y-4">
        <ArrowUpTrayIcon className="w-12 h-12 text-blue-500" />
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-800">
            {fileName ? `Selected: ${fileName}` : "Start New Analysis"}
          </h3>
          <p className="mt-2 text-base text-slate-500">
            {isDragging
              ? "Release to upload"
              : "Drag & drop your FASTA file here, or click to select."}
          </p>
        </div>
      </div>
    </div>
  );
};

const DetailModal = ({ content, onClose }) => {
  useEffect(() => {
    if (!content) return;

    const handleEsc = (event) => {
      if (event.keyCode === 27) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-6 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <content.icon className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-800">
              {content.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </header>
        <main className="p-6 overflow-y-auto">
          {content.type === "list" && content.data.length > 0 ? (
            <ul className="space-y-3">
              {content.data.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <item.icon className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  <div className="flex-grow">
                    <p className="font-semibold text-slate-700">
                      {item.title || item.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {item.size} &middot;{" "}
                      {item.modified || `${item.items} items`}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : content.type === "component" ? (
            content.data
          ) : (
            <p className="text-slate-600 text-center py-8">{content.data}</p>
          )}
        </main>
      </div>
    </div>
  );
};

const MOCK_FOLDER_CONTENT = {
  "Raw Sequence Data": [
    {
      id: 101,
      name: "N_Atlantic_Run_01.fasta",
      size: "15.2 GB",
      modified: "Apr 12, 2024",
      icon: DocumentTextIcon,
    },
    {
      id: 102,
      name: "Mariana_Trench_Run_03.fasta",
      size: "28.1 GB",
      modified: "Apr 11, 2024",
      icon: DocumentTextIcon,
    },
  ],
  "Analysis Pipelines": [
    {
      id: 201,
      name: "Metabarcoding Pipeline v2",
      size: "1.2 MB",
      modified: "Apr 11, 2024",
      icon: Cog6ToothIcon,
    },
  ],
  "Taxonomic Databases": [
    {
      id: 301,
      name: "SILVA v138",
      size: "22.5 GB",
      modified: "Apr 9, 2024",
      icon: CloudIcon,
    },
    {
      id: 302,
      name: "BOLD Systems DB",
      size: "15.1 GB",
      modified: "Apr 9, 2024",
      icon: CloudIcon,
    },
  ],
  "Generated Reports": [
    {
      id: 401,
      name: "North_Atlantic_Report.pdf",
      size: "4.8 MB",
      modified: "Apr 8, 2024",
      icon: DocumentTextIcon,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: {
      grid: { drawBorder: false, color: "#f1f5f9" },
      ticks: { color: "#94a3b8", font: { size: 10 } },
    },
    x: {
      grid: { display: false },
      ticks: { color: "#94a3b8", font: { size: 10 } },
    },
  },
};

const doughnutChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "75%",
  plugins: {
    legend: {
      position: "bottom",
      labels: { color: "#64748b", boxWidth: 12, padding: 15 },
    },
  },
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [modalContent, setModalContent] = useState(null);
  const [currentView, setCurrentView] = useState("dashboard");
  const [folderContent, setFolderContent] = useState(null);
  const clickTimeout = useRef(null);
  const navigate = useNavigate();

  const [pipelineStep, setPipelineStep] = useState(0); // (if not already)
  const [isModalOpen, setIsModalOpen] = useState(false); // (if not already)

  //new update

  const onFileSelect = async (file) => {
  try {
    setPipelineStep(1);
    setIsModalOpen(true);

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://localhost:8080/users/upload-fasta", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Upload failed: ${response.status} ${response.statusText}. Server response: ${errorText}`
      );
    }

    const data = await response.json();
    console.log("Upload success:", data);

    // Navigate to results page after upload
    setIsModalOpen(false);
    setPipelineStep(0);

    // Pass jobId or filename as state or query if needed
    navigate("/results", { state: { jobId: data.jobId || null } });
  } catch (error) {
    console.error("Error uploading file:", error);
    alert("File upload failed. Please try again.");
    setIsModalOpen(false);
    setPipelineStep(0);
  }
};

  useEffect(() => {
    // This simulates fetching data from your backend.
    // Replace `mockApi.fetchDashboardData()` with your actual API call.
    mockApi
      .fetchDashboardData()
      .then((fetchedData) => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch dashboard data:", error);
        setLoading(false);
        // Here you could set an error state to show a message to the user
      });
  }, []);

  const handleQuickAccessClick = (item) => {
    setModalContent({
      title: item.title,
      type: "list",
      data: MOCK_FOLDER_CONTENT[item.title] || [],
      icon: item.icon,
    });
  };

  const handleQuickAccessDoubleClick = (item) => {
    setFolderContent({
      title: item.title,
      icon: item.icon,
      files: MOCK_FOLDER_CONTENT[item.title] || [],
    });
    setCurrentView("folder");
    setSelectedAnalysis(null); // Clear details panel when navigating
  };

  const handleCardClick = (item) => {
    if (clickTimeout.current) {
      clearTimeout(clickTimeout.current);
      clickTimeout.current = null;
      handleQuickAccessDoubleClick(item);
    } else {
      clickTimeout.current = setTimeout(() => {
        handleQuickAccessClick(item);
        clickTimeout.current = null;
      }, 250); // 250ms delay for double click
    }
  };

  const handleMenuClick = (menuItem) => {
    let contentData;
    let contentType = "list";

    if (menuItem.label === "Dashboard") {
      handleCloseModal();
      return;
    }

    switch (menuItem.label) {
      case "My Analyses":
        contentData = [...data.quickAccess, ...data.recentFiles];
        break;
      case "Shared With Me":
        contentType = "message";
        contentData = `No analyses have been shared with you yet.`;
        break;
      case "Share Center":
        contentType = "component";
        contentData = <ShareOptions />;
        break;
      case "Databases":
        contentType = "message";
        contentData = `No databases configured.`;
        break;
      default:
        contentType = "message";
        contentData = `No details available for '${menuItem.label}'.`;
    }

    setModalContent({
      title: menuItem.label,
      type: contentType,
      data: contentData,
      icon: menuItem.icon,
    });
  };

  const handleCloseModal = () => setModalContent(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 text-slate-500">
        <CloudIcon className="w-12 h-12 animate-pulse text-blue-500 mr-4" />
        <span className="text-xl font-medium">Loading eDNA Dashboard...</span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 text-red-500">
        Failed to load dashboard data. Please check your connection and try
        again.
      </div>
    );
  }

  return (
    <>
      <div className="p-6 lg:p-10">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className={selectedAnalysis ? "lg:col-span-2" : "lg:col-span-3"}>
            {currentView === "dashboard" ? (
              <div className="space-y-8">
                <FileDropZone onFileSelect={onFileSelect} />
                <div className="mt-12">
                  <h2 className="text-xl font-semibold text-slate-800 mb-4">
                    Quick Access
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {data.quickAccess.map((item) => (
                      <QuickAccessCard
                        key={item.id}
                        item={item}
                        onClick={handleCardClick}
                      />
                    ))}
                  </div>
                </div>

                <RecentAnalysesTable
                  analyses={data.recentFiles}
                  onSelect={setSelectedAnalysis}
                />
              </div>
            ) : (
              <FolderView
                folder={folderContent}
                onFileSelect={setSelectedAnalysis}
                onBack={() => {
                  setCurrentView("dashboard");
                  setSelectedAnalysis(null);
                }}
              />
            )}
          </div>

          {/* Details Panel */}
          {selectedAnalysis && (
            <AnalysisDetailsPanel
              analysis={selectedAnalysis}
              activity={data.activity}
            />
          )}
        </section>
      </div>

      <DetailModal content={modalContent} onClose={handleCloseModal} />
      <ProcessingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
