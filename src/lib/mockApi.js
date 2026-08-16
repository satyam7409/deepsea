// This file will contain our mock data fetching logic.
// React Query's query function needs to return a promise.

const MOCK_DATA = {
  "demo-job-1": {
    id: "demo-job-1",
    status: "Completed",
    submitted: "2023-10-27T10:00:00Z",
    results: {
      summary: "Analysis complete. 3 sequences found.",
      sequences: [
        { id: "seq-a", length: 150, match: "98%" },
        { id: "seq-b", length: 200, match: "95%" },
        { id: "seq-c", length: 120, match: "99%" },
      ],
    },
  },
};

export const fetchJobData = (jobId) => {
  // We wrap this in a Promise to simulate a real API call.
  return new Promise((resolve, reject) => {
    // Simulate network delay
    setTimeout(() => {
      if (MOCK_DATA[jobId]) {
        resolve(MOCK_DATA[jobId]);
      } else {
        reject(new Error(`Job with id '${jobId}' not found.`));
      }
    }, 500);
  });
};