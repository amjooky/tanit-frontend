import axios from 'axios';

const sanitizeUrl = (url) => {
  if (!url) return '';
  // Remove BOM (Byte Order Mark) and other control/non-printable/whitespace characters
  let clean = url.replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  
  // Strip any accidental leading characters (like 'N') before http:// or https://
  const httpIndex = clean.indexOf('http');
  if (httpIndex !== -1) {
    clean = clean.substring(httpIndex);
  }
  
  // Fix single-slash typos in protocol (e.g., https:/domain.com -> https://domain.com)
  clean = clean.replace(/^(https?):\/+(?!\/)/, '$1://');
  
  // Remove trailing slashes and /api suffix cleanly
  clean = clean.replace(/\/+$/, '');
  clean = clean.replace(/\/api$/, '');
  clean = clean.replace(/\/+$/, '');
  
  return clean;
};

export const API_BASE_URL = import.meta.env.VITE_API_URL
  ? sanitizeUrl(import.meta.env.VITE_API_URL)
  : 'http://localhost:5000';

const API = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

// Add token to headers if it exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

export const fetchJobs = () => API.get('/jobs');
export const fetchJob = (id) => API.get(`/jobs/${id}`);
export const createJob = (jobData) => API.post('/jobs', jobData);

export const applyToJob = (jobId, formData) => API.post(`/applications/${jobId}`, formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const fetchMyApplications = () => API.get('/applications/my');
export const fetchJobApplications = (jobId) => API.get(`/applications/${jobId}`);
export const fetchReviews = () => API.get('/reviews');
export const createReview = (reviewData) => API.post('/reviews', reviewData);
export const trackEvent = (eventData) => API.post('/analytics/track', eventData);
export const fetchStats = () => API.get('/analytics/stats');

export default API;
