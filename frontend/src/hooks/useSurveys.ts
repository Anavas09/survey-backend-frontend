import { useQuery } from '@tanstack/react-query';
import { fetchSurveys } from '../api/survey';

export const useSurveys = () => {
  return useQuery({
    queryKey: ['surveys'],
    queryFn: fetchSurveys,
  });
};
