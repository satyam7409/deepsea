import React, { useState, useRef } from "react";

const FileUpload = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [message, setMessage] = useState('');
  const fileInputRef = useRef(null);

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
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      console.log('Files dropped:', files);
      setMessage(`Successfully uploaded ${files.length} file(s)!`);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      console.log('Files selected:', files);
      setMessage(`Successfully uploaded ${files.length} file(s)!`);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div
      className={`bg-brandCinnamon-900/50 border-2 border-dashed rounded-xl p-8 transition-all duration-300 ${
        isDragging ? 'border-brandCinnamon-500 bg-brandCinnamon-800/50' : 'border-brandCinnamon-700'
      }`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" multiple />
      <div className="text-center">
        <svg className="mx-auto h-16 w-16 text-brandCinnamon-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-4-4V7a4 4 0 014-4h10a4 4 0 014 4v5a4 4 0 01-4 4h-2m-6 4h12m-6-4v4m-6-4L6 8m6 8l6-8"></path></svg>
        <p className="text-brandCinnamon-300 mb-2"><span className="font-semibold text-brandCinnamon-400 cursor-pointer" onClick={() => fileInputRef.current.click()}>Click to upload</span> or drag and drop</p>
        <p className="text-sm text-brandCinnamon-500">FASTA, FASTQ, or other sequence files</p>
        <button onClick={() => fileInputRef.current.click()} className="mt-6 px-6 py-2 text-sm rounded-full border-2 border-brandCinnamon-600 text-brandCinnamon-300 hover:bg-brandCinnamon-700 hover:border-brandCinnamon-700 transition-colors">Browse files</button>
      </div>
      {message && <div className="mt-4 text-center text-sm font-medium text-green-400">{message}</div>}
    </div>
  );
};

export default FileUpload;