import { FormErrorToast } from "../libs/toast";
import { FieldValues, UseFormClearErrors, UseFormHandleSubmit } from "react-hook-form";


/**
 * Utility to create a form submit handler with error clearing and zod-typed data.
 * 
 * @param handleSubmit - react-hook-form's handleSubmit
 * @param clearErrors - react-hook-form's clearErrors
 * @param onValid - function to run on valid submission (typed with Zod type)
 * @param onInvalid - optional function to run on invalid submission (e.g., show toast)
 * @returns a function to be used as the submit handler (e.g., for a button or onComplete)
 */
export function makeFormSubmitHandler<T extends FieldValues>({
  defaultErrMsg,
  handleSubmit,
  clearErrors,
  onValid,
}: {
  handleSubmit: UseFormHandleSubmit<T>,
  clearErrors: UseFormClearErrors<T>,
  onValid: (data: T) => void,
  defaultErrMsg?: string,
}) {
  return () => {
    clearErrors();
    handleSubmit(
      onValid,
      FormErrorToast(defaultErrMsg)
    )();
  };
}
