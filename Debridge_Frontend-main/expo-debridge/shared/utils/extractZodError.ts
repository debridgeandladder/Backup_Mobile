import { ZodError } from 'zod';

/**
 * Extracts the first Zod error message from a ZodError object.
 * If no message is found, returns the provided default string.
 * @param err - The error object (possibly a ZodError)
 * @param defaultMsg - The default message to return if no Zod error message is found
 */
export function extractZodError(err: any, defaultMsg = 'Something went wrong') {
  if (err instanceof ZodError) {
    // Try to get the first error message from the Zod issues array
    if (err.issues && err.issues.length > 0) {
      return err.issues[0].message || defaultMsg;
    }
  }
  // If it's a Zod error with a field error object (from react-hook-form)
  if (err && typeof err === 'object') {
    for (const key in err) {
      if (err[key] && typeof err[key] === 'object' && 'message' in err[key]) {
        return err[key].message || defaultMsg;
      }
    }
  }
  return defaultMsg;
} 
