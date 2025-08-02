import axios from 'axios';

export const fetchSurveys = async () => {
  const response = await axios.get('/resource');
  return response.data;
};
