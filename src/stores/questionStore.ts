import { create } from "zustand";

export interface Question {
  id: string;
  question: { me: string; en: string; ru: string };
  options: { me: string; en: string; ru: string }[] | [];
  correctIndex: number | null;
}

interface QuestionState {
  questions: Question[];
  answeredIds: Set<string>;
  currentQuestion: Question | null;
  correctCount: number;
  answeredCount: number;
  totalCount: number;
  loadQuestions: (list: Question[]) => void;
  nextRandomQuestion: () => void;
  submitAnswer: (selectedIndex: number) => void;
  reset: () => void;
}

export const useQuestionStore = create<QuestionState>((set, get) => ({
  questions: [],
  answeredIds: new Set(),
  currentQuestion: null,
  correctCount: 0,
  answeredCount: 0,
  totalCount: 0,

  loadQuestions: (list) => {
    const filteredList = list.filter(
      ({ correctIndex }) => correctIndex !== null
    );

    console.log({ 1: list.length, 2: filteredList.length });

    set({
      questions: filteredList,
      answeredIds: new Set(),
      currentQuestion: null,
      correctCount: 0,
      answeredCount: 0,
      totalCount: filteredList.length,
    });
    get().nextRandomQuestion();
  },

  nextRandomQuestion: () => {
    const { questions, answeredIds } = get();
    const unanswered = questions.filter((q) => !answeredIds.has(q.id));
    if (unanswered.length === 0) {
      set({ currentQuestion: null });
      return;
    }
    const random = unanswered[Math.floor(Math.random() * unanswered.length)];
    set({ currentQuestion: random });
  },

  submitAnswer: (selectedIndex) => {
    const { currentQuestion, answeredIds, correctCount, answeredCount } = get();
    if (!currentQuestion) return;

    const isCorrect = selectedIndex === currentQuestion.correctIndex;
    const newAnswered = new Set(answeredIds);
    newAnswered.add(currentQuestion.id);

    set({
      answeredIds: newAnswered,
      correctCount: isCorrect ? correctCount + 1 : correctCount,
      answeredCount: answeredCount + 1,
    });

    get().nextRandomQuestion();
  },

  reset: () => {
    set({
      answeredIds: new Set(),
      currentQuestion: null,
      correctCount: 0,
      answeredCount: 0,
    });
  },
}));
