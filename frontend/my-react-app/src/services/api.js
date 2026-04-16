import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/signin";
    }
    return Promise.reject(error);
  },
);

// ========== AUTHENTICATION ==========
export const authAPI = {
  register: (userData) => api.post("/users/register", userData),
  login: (credentials) => api.post("/users/login", credentials),
};

// ========== USER PROFILE ==========
export const userAPI = {
  addCourse: (courseCode) =>
    api.post("/users/addcourse", { course_code: courseCode }),
  editSchedule: (schedule) => api.post("/users/editschedule", { schedule }),
  getAllStudents: () => api.get("/users/getallstudents"),
  filterByCourse: (courseCode) =>
    api.post("/users/filter", { course_code: courseCode }),
  filterByLevel: (level) => api.post("/users/filterlevel", { level }),
};

// ========== MATCHES ==========
export const matchesAPI = {
  getMatches: (courseCode) => api.get(`/matches/${courseCode}`),
};

// ========== GROUPS ==========
export const groupsAPI = {
  createGroup: (groupData) => api.post("/users/creategroup", groupData),
  joinGroup: (groupId) => api.post("/users/joingroup", { group_id: groupId }),
  getGroupMembers: (groupId) => api.get(`/users/groups/${groupId}/members`),
};

export default api;
