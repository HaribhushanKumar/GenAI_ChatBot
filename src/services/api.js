import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendMessageToBot = async (message) => {
  try {
    const payload = {
      query: message,
      user_id: "default-user",
    };
    const response = await API.post("/chat", payload);
    return response.data;
  } catch (error) {
    console.error("API connection error:", error);
    return { answer: "Unable to connect to the server." };
  }
};
