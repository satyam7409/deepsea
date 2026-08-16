import { apiRequest } from "./queryClient";

/**
 * @typedef {Object} AnalysisJob
 * @property {string} id
 * @property {string} fileName
 * @property {number} fileSize
 * @property {"pending"|"processing"|"completed"|"failed"} status
 * @property {number} progress
 * @property {string} [currentStep]
 * @property {string} startedAt
 * @property {string} [completedAt]
 * @property {any} [results]
 */

/**
 * @typedef {Object} SpeciesClassification
 * @property {string} id
 * @property {string} analysisJobId
 * @property {number} zone
 * @property {string} speciesName
 * @property {number} confidence
 * @property {number} similarity
 * @property {string} taxonomicLevel
 * @property {number} sequences
 * @property {number} processingTime
 * @property {boolean} isNovel
 * @property {Array<{ name: string, confidence: number }>} [alternativeMatches]
 */

/**
 * @typedef {Object} BiodiversityMetrics
 * @property {string} id
 * @property {string} analysisJobId
 * @property {string} habitat
 * @property {number} shannonIndex
 * @property {number} simpsonIndex
 * @property {number} speciesCount
 */

/**
 * @typedef {Object} BiogeographicZone
 * @property {string} id
 * @property {string} analysisJobId
 * @property {string} name
 * @property {number} sequencesCount
 * @property {number} novelSpeciesPercentage
 * @property {number} completionPercentage
 */

class AnalysisService {
  static async uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiRequest('POST', '/api/analysis/upload', formData);
    return response.json();
  }

  static async getJob(id) {
    const response = await apiRequest('GET', `/api/analysis/${id}`);
    return response.json();
  }

  static async getClassifications(jobId) {
    const response = await apiRequest('GET', `/api/analysis/${jobId}/classifications`);
    return response.json();
  }

  static async getMetrics(jobId) {
    const response = await apiRequest('GET', `/api/analysis/${jobId}/metrics`);
    return response.json();
  }

  static async getZones(jobId) {
    const response = await apiRequest('GET', `/api/analysis/${jobId}/zones`);
    return response.json();
  }

  static async getAllJobs() {
    const response = await apiRequest('GET', '/api/analysis');
    return response.json();
  }
}

export default AnalysisService;
