import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Answer {
  surveyId: string;
  answers: Record<string, string | string[] | number | boolean | Record<string, string>>;
  completed: boolean;
}

export type AnswerValue = string | string[] | number | boolean | Record<string, string>;

export interface SurveyAnswersState {
  answers: Record<string, Answer>;
  setAnswer: (
    surveyId: string,
    questionId: string,
    value: AnswerValue
  ) => void;
  markCompleted: (surveyId: string) => void;
  clearAnswers: (surveyId: string) => void;
}

export const useSurveyAnswers = create<SurveyAnswersState>()(
  persist(
    (set) => ({
      answers: {},
      setAnswer: (
        surveyId: string,
        questionId: string,
        value: AnswerValue
      ) =>
        set((state) => {
          const survey = state.answers[surveyId] || {
            surveyId,
            answers: {},
            completed: false,
          };
          const updated = {
            ...state.answers,
            [surveyId]: {
              ...survey,
              answers: { ...survey.answers, [questionId]: value },
            },
          };
          return { answers: updated };
        }),
      markCompleted: (surveyId: string) =>
        set((state) => {
          const survey = state.answers[surveyId];
          if (!survey) return state;
          const updated = {
            ...state.answers,
            [surveyId]: { ...survey, completed: true },
          };
          return { answers: updated };
        }),
      clearAnswers: (surveyId: string) =>
        set((state) => {
          const updated = { ...state.answers };
          delete updated[surveyId];
          return { answers: updated };
        }),
    }),
    {
      name: "surveyAnswers",
    }
  )
);
