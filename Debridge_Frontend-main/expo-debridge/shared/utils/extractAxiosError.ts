//@ts-nocheck
import { logMessage } from '@/libs/logger';

const extractDataFromHTML = (html: string): string | undefined => {
  const preTagMatch = html.match(/<pre[^>]*>([\s\S]*?)<*/i);
  if (preTagMatch && preTagMatch[1]) {
    return preTagMatch[1].trim();
  }
};

// Extract meaningful error message from various Axios error formats
export const extractAxiosError = (error: unknown): string => {
  let errMsgStr: string | undefined;

  // logMessage('extractAxiosError', 'Raw Error Object', { error });
  // Handle case where error response data is HTML containing <pre> tag
  console.log("AX ERR", error?.response?.data);
  if (error.response?.data) {
    let dataError = error?.response.data;
    // logMessage('extractAxiosError', 'Response Data Error Type', typeof dataError);
    if (typeof dataError === 'string'
      //&& dataError.startsWith('<!DOCTYPE html>')
      //&& dataError.includes('<pre')
    ) {
      logMessage('etractAxiosError', 'Recieved Data Error', dataError);
      errMsgStr = extractDataFromHTML(dataError);
    }

  }
  // if (error instanceof AxiosError) {
  // Try to get error message from response data first
  if (!errMsgStr && error.response?.data?.message) {
    errMsgStr = error.response.data.message;
  }

  // Try to get error message from response data error field
  if (!errMsgStr && error.response?.data?.error) {
    errMsgStr = error.response.data.error;
  }

  // Try to get error message from response status text
  if (!errMsgStr && error.response?.statusText) {
    errMsgStr = error.response.statusText;
  }

  // Use the error message from axios
  if (!errMsgStr && error.message) {
    errMsgStr = error.message;
  }
  // }

  // If it's not an axios error, try to get message from Error object
  if (!errMsgStr && error instanceof Error) {
    errMsgStr = error.message;
  }

  // Fallback for unknown error types
  if (!errMsgStr && typeof error === 'string') {
    errMsgStr = error;
  }

  // If still no message, set a default
  if (!errMsgStr) {
    errMsgStr = 'An unknown error occurred';
  }

  // Check for timeout in the error message
  if (errMsgStr?.toLowerCase?.()?.includes('timeout')) {
    return 'Connection timeout, check your internet connection.';
  }

  logMessage('extractAxiosError', 'Extracted Error Message', { errMsgStr: JSON.stringify(errMsgStr) });
  // Check if the error message is HTML and try to extract from <pre>


  return errMsgStr;
};
