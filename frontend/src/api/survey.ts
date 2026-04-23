import axios from "axios";
import type { Survey } from "../types/survey";

export const fetchSurveys = async () => {
  const response = await axios.get("/api/surveys");
  return response.data;
};

export const submitSurvey = async (answers: Survey) => {
  const response = await axios.post("/api/submit", answers);
  return response.data;
};
