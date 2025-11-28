import axios from 'axios';

const API_URL = 'http://localhost:5000/resumes';

// Create a new resume
export const createResume = async (resumeData) => {
  try {
    const response = await axios.post(API_URL, resumeData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get all resumes
export const getAllResumes = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get a single resume by ID
export const getResumeById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update a resume
export const updateResume = async (id, resumeData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, resumeData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete a resume
export const deleteResume = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};


