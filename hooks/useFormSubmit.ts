"use client";

import { useReducer, useCallback } from "react";

interface FormState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

type FormAction =
  | { type: "SUBMIT" }
  | { type: "SUCCESS" }
  | { type: "ERROR"; payload: string }
  | { type: "RESET" };

const initialState: FormState = {
  isLoading: false,
  error: null,
  success: false,
};

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case "SUBMIT":
      return { ...state, isLoading: true, error: null };
    case "SUCCESS":
      return { ...state, isLoading: false, success: true, error: null };
    case "ERROR":
      return { ...state, isLoading: false, error: action.payload, success: false };
    case "RESET":
      return initialState;
    default:
      return state;
  }
};

export const useFormSubmit = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const submitForm = useCallback(
    async (formData: Record<string, string>) => {
      dispatch({ type: "SUBMIT" });

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Failed to send message");
        }

        dispatch({ type: "SUCCESS" });
 n        // Auto-reset after 5 seconds
        setTimeout(() => dispatch({ type: "RESET" }), 5000);
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An error occurred";
        dispatch({ type: "ERROR", payload: errorMessage });
      }
    },
    []
  );

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  return { ...state, submitForm, reset };
};
