import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  subjects: [],
  selectedSubject: null,
  summary: "",
  attemptId: localStorage.getItem("sab_attempt") || null,
  questions: [],
  currentIndex: 0,
  timeLeft: 45 * 60,
  review: [],
  result: null,
  alerts: [],
};

const examSlice = createSlice({
  name: "exam",
  initialState,
  reducers: {
    setSubjects(state, action) {
      state.subjects = action.payload;
    },
    setSelectedSubject(state, action) {
      state.selectedSubject = action.payload;
    },
    setSummary(state, action) {
      state.summary = action.payload;
    },
    setAttempt(state, action) {
      state.attemptId = action.payload.attemptId;
      state.questions = action.payload.questions;
      localStorage.setItem("sab_attempt", action.payload.attemptId);
    },
    updateQuestion(state, action) {
      const index = state.questions.findIndex((q) => q.id === action.payload.id);
      if (index !== -1) {
        state.questions[index] = { ...state.questions[index], ...action.payload.patch };
      }
    },
    setCurrentIndex(state, action) {
      state.currentIndex = action.payload;
    },
    tick(state) {
      state.timeLeft = Math.max(0, state.timeLeft - 1);
    },
    setReview(state, action) {
      state.review = action.payload;
    },
    setResult(state, action) {
      state.result = action.payload;
    },
    addAlert(state, action) {
      state.alerts.unshift({
        type: action.payload.type,
        detail: action.payload.detail,
        createdAt: new Date().toISOString(),
      });
      state.alerts = state.alerts.slice(0, 50);
    },
    resetExam(state) {
      state.attemptId = null;
      state.questions = [];
      state.currentIndex = 0;
      state.timeLeft = 45 * 60;
      state.review = [];
      state.result = null;
      state.alerts = [];
      localStorage.removeItem("sab_attempt");
    },
  },
});

export const {
  setSubjects,
  setSelectedSubject,
  setSummary,
  setAttempt,
  updateQuestion,
  setCurrentIndex,
  tick,
  setReview,
  setResult,
  addAlert,
  resetExam,
} = examSlice.actions;

export default examSlice.reducer;

