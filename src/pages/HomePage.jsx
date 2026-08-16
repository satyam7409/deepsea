import React, { useState } from "react";
import ProcessingModal from "../Component/layout/ProcessingModel";
import FeatureCtaSection from "./steps";



// const Pipeline = ({ currentStep }) => {
//   const steps = [
//     "Upload",
//     "Preprocessing",
//     "AI Analysis",
//     "Taxonomy Mapping",
//     "Results",
//   ];

//   return (
//     <div
//       className="max-w-3xl mx-auto mt-12 select-none"
//       aria-label="Pipeline progress"
//     >
//       <ol className="flex justify-between items-center text-sm md:text-base font-semibold text-brand-300">
//         {steps.map((step, index) => {
//           const isCompleted = index < currentStep;
//           const isActive = index === currentStep;
//           return (
//             <li
//               key={step}
//               className="relative flex flex-col items-center w-full"
//             >
//               <div
//                 className={`flex items-center justify-center rounded-full w-10 h-10 mb-2 text-white transition-colors duration-300 ${
//                   isCompleted
//                     ? "bg-brand-500"
//                     : isActive
//                     ? "bg-brand-700"
//                     : "bg-brand-800"
//                 }`}
//               >
//                 {isCompleted ? "✓" : index + 1}
//               </div>
//               <span
//                 className={`text-center ${
//                   isActive || isCompleted
//                     ? "text-brand-200"
//                     : "text-brand-600"
//                 }`}
//               >
//                 {step}
//               </span>
//               {index !== steps.length - 1 && (
//                 <div
//                   aria-hidden="true"
//                   className={`absolute top-5 right-0 w-full h-1 bg-gradient-to-r rounded-lg ${
//                     isCompleted
//                       ? "from-brand-500 to-brand-600"
//                       : "bg-brand-800"
//                   }`}
//                   style={{ zIndex: -1, left: "calc(50% + 20px)" }}
//                 />
//               )}
//             </li>
//           );
//         })}
//       </ol>
//     </div>
//   );
// };

const FileDropZone = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const inputRef = React.useRef(null);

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
    if (e.dataTransfer.files.length) {
      setFileName(e.dataTransfer.files[0].name);
      onFileSelect(e.dataTransfer.files[0]);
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
      onClick={() => inputRef.current.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && inputRef.current.click()
      }
      aria-label="File upload drop zone"
      className={`cursor-pointer w-full max-w-lg mx-auto p-6 rounded-3xl border-4 transition-shadow duration-300 flex flex-col items-center justify-center select-none pb-6 ${
        isDragging
          ? "border-brand-500 bg-brand-900 shadow-2xl"
          : "border-brand-800 bg-brand-950"
      }`}
    >
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-16 w-16 text-brand-400 mb-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
      {!fileName ? (
        <>
          <p className="text-brand-300 font-semibold text-xl mb-1 text-center">
            Drag & Drop your file here
          </p>
          <p className="text-brand-500 text-sm">
            or click to select from your device
          </p>
        </>
      ) : (
        <p className="text-brand-200 font-medium text-lg text-center">
          Selected File: <span className="text-brand-400">{fileName}</span>
        </p>
      )}  
     
    </div>
  
  );
};

const HomePage = () => {
  const [pipelineStep, setPipelineStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  //new update
  
  const onFileSelect = async (file) => {
  try {
    // Show modal and start pipeline
    setPipelineStep(1);
    setIsModalOpen(true);

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://localhost:8080/users/upload-fasta", {
      method: "POST",
      body: formData,
      // Do NOT set Content-Type; browser will set multipart boundaries
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("Upload success:", data);

    // Optionally, save the returned URL or trigger next step here
    alert("File uploaded successfully!");

  } catch (error) {
    console.error("Error uploading file:", error);
    alert("File upload failed. Please try again.");
    setIsModalOpen(false);
    setPipelineStep(0);
  }
};


  const handleModalClose = () => {
    setIsModalOpen(false);
    setPipelineStep(0);
    // redirect manually with window.location.href
    window.location.href = "/dashboard";
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 text-center text-white bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 overflow-hidden ">
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-5xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-extrabold mb-8 leading-tight tracking-tight animate-elegant-float select-none">
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            Experience the Future
          </span>
        </h1>
        <p className="text-lg md:text-2xl max-w-3xl mx-auto font-light mb-14 text-brand-300 select-none">
          Unleash your potential with our cutting-edge, elegant, and secure platform.
        </p>

        <FileDropZone onFileSelect={onFileSelect} />
        {/* <Pipeline currentStep={pipelineStep} /> */}
      </div>

      {isModalOpen && (
        <ProcessingModal isOpen={isModalOpen} onClose={handleModalClose} />
      )}

      {/* Decorative blobs */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-br from-brand-700 via-brand-900 to-brand-600 rounded-full opacity-30 animate-blob animation-delay-4000 pointer-events-none" />
      <div className="absolute -top-32 -right-28 w-80 h-80 bg-gradient-to-tr from-brand-600 via-brand-800 to-brand-700 rounded-full opacity-20 animate-blob animation-delay-2000 pointer-events-none" />
  
    <FeatureCtaSection/>
      </section>
  );
};

export default HomePage;
