import React, { useState, useRef } from "react";
import {
  Play,
  CheckCircle2,
  AlertCircle,
  Copy,
  Download,
  XCircle,
  Info,
} from "lucide-react";

export default function Know_more() {
  const [sequence, setSequence] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const textareaRef = useRef(null);

  // Mocked result data
  const mockedResult = {
    matchFound: true,
    topHit:
      "gi|1025018665|gb|CP015371.1| Pandoraea pnomenusa strain MCB032, complete genome",
    alignmentLength: 40,
    identities: 35,
    percentIdentity: 87.5,
    category: "🟡 Possible variant",
    taxonomy: {
      scientificName: "Pandoraea pnomenusa",
      rank: "species",
      lineage:
        "cellular organisms; Bacteria; Pseudomonadati; Pseudomonadota; Betaproteobacteria; Burkholderiales; Burkholderiaceae; Pandoraea",
    },
    speciesInfo:
      "Pandoraea pnomenusa is a Gram-negative bacterium of the genus Pandoraea.",
    variantCheck: {
      checking: true,
      found: false,
    },
  };

  function startAnalysis() {
    if (!sequence.trim()) return;
    setIsAnalyzing(true);
    setResult(null);
    // Simulate analysis delay
    setTimeout(() => {
      setResult(mockedResult);
      setIsAnalyzing(false);
    }, 2000);
  }

  function clearAll() {
    setSequence("");
    setResult(null);
    setIsAnalyzing(false);
  }

  function copySequence() {
    if (!sequence) return;
    navigator.clipboard.writeText(sequence);
  }

  function downloadSequence() {
    if (!sequence) return;
    const blob = new Blob([sequence], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sequence.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col items-center p-4">
      <div className="max-w-6xl w-full bg-gray-50 rounded-lg shadow-md p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left side: Input & controls */}
        <section className="md:col-span-2 flex flex-col">
          <label
            htmlFor="dna-sequence"
            className="font-semibold mb-2 text-lg text-gray-700"
          >
            Paste your DNA sequence here:
          </label>
          <textarea
            id="dna-sequence"
            ref={textareaRef}
            rows={8}
            placeholder="Paste DNA sequence (A, T, C, G)..."
            className="resize-none rounded-md border border-gray-300 p-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            value={sequence}
            onChange={(e) => setSequence(e.target.value.toUpperCase())}
            spellCheck={false}
            disabled={isAnalyzing}
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={startAnalysis}
              disabled={isAnalyzing || !sequence.trim()}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white font-semibold transition hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Start Analysis"
              type="button"
            >
              <Play size={18} />
              {isAnalyzing ? "Analyzing..." : "Start Analysis"}
            </button>
            <button
              onClick={clearAll}
              disabled={isAnalyzing && !sequence}
              className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-gray-700 font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              type="button"
              aria-label="Clear"
            >
              <XCircle size={18} />
              Clear
            </button>
            <button
              onClick={copySequence}
              disabled={!sequence}
              className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-gray-700 font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              type="button"
              aria-label="Copy sequence"
            >
              <Copy size={18} />
              Copy
            </button>
            <button
              onClick={downloadSequence}
              disabled={!sequence}
              className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-gray-700 font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              type="button"
              aria-label="Download sequence"
            >
              <Download size={18} />
              Download
            </button>
          </div>
        </section>

        {/* Right side: What to expect panel */}
        <aside className="bg-white border border-gray-200 rounded-md p-4 text-gray-700 text-sm shadow-sm">
          <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <Info size={20} /> What to expect
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Paste your DNA sequence (A, T, C, G) in the input box on the left.
            </li>
            <li>
              Click <strong>Start Analysis</strong> to simulate a database
              search.
            </li>
            <li>
              View mocked results including match info, taxonomy, and species
              summary.
            </li>
            <li>
              Use <strong>Copy</strong> or <strong>Download</strong> buttons to
              save your sequence.
            </li>
            <li>
              Clear the input anytime with the <strong>Clear</strong> button.
            </li>
          </ul>
        </aside>
      </div>

      {/* Results section */}
      {result && (
        <section className="max-w-6xl w-full mt-8 bg-white border border-gray-200 rounded-lg shadow-md p-6 text-gray-900">
          {/* Match Found */}
          <div className="flex items-center gap-2 text-green-700 font-semibold text-lg mb-4">
            <CheckCircle2 size={24} />
            <span>Match Found in Database!</span>
          </div>

          {/* Top Hit & Alignment */}
          <div className="mb-6 space-y-1">
            <p>
              <span className="font-semibold">Top Hit:</span> {result.topHit}
            </p>
            <p>
              <span className="font-semibold">Length of alignment:</span>{" "}
              {result.alignmentLength}
            </p>
            <p>
              <span className="font-semibold">Identities:</span>{" "}
              {result.identities}
            </p>
            <p>
              <span className="font-semibold">Percent Identity:</span>{" "}
              {result.percentIdentity.toFixed(2)}%
            </p>
          </div>

          {/* Category */}
          <div className="mb-6 text-yellow-700 font-semibold text-lg flex items-center gap-2">
            <span role="img" aria-label="category">
              📌
            </span>
            Category: {result.category}
          </div>

          {/* Taxonomy Info */}
          <div className="mb-6 border border-gray-300 rounded-md p-4 bg-gray-50">
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <span role="img" aria-label="taxonomy">
                📊
              </span>{" "}
              Taxonomy Info (NCBI):
            </h3>
            <p>
              <span className="font-semibold">Scientific Name:</span>{" "}
              {result.taxonomy.scientificName}
            </p>
            <p>
              <span className="font-semibold">Rank:</span> {result.taxonomy.rank}
            </p>
            <p>
              <span className="font-semibold">Lineage:</span>{" "}
              {result.taxonomy.lineage}
            </p>
          </div>

          {/* Species Info */}
          <div className="mb-6 border border-gray-300 rounded-md p-4 bg-gray-50">
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <span role="img" aria-label="species info">
                📖
              </span>{" "}
              Species Info (Wikipedia):
            </h3>
            <p>{result.speciesInfo}</p>
          </div>

          {/* Variant Info */}
          <div className="border border-gray-300 rounded-md p-4 bg-gray-50 flex items-center gap-3 text-gray-700 font-semibold">
            <span role="img" aria-label="variant check">
              🔍
            </span>
            <span>Checking for Variant Info...</span>
            {result.variantCheck.found ? (
              <CheckCircle2 className="text-green-600" size={20} />
            ) : (
              <AlertCircle className="text-red-600" size={20} />
            )}
          </div>
          {!result.variantCheck.found && (
            <p className="mt-2 text-red-600 font-semibold flex items-center gap-2">
              <XCircle size={20} />
              No variant-specific page found. Showing main species summary
              instead.
            </p>
          )}
        </section>
      )}

      {/* Footer */}
      <footer className="mt-12 mb-4 text-gray-500 text-sm select-none">
        Demo UI • Light theme • Tailwind-ready
      </footer>
    </div>
  );
}
