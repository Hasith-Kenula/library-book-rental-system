import axios from "axios";

const AxiosErrorString = (error: unknown, errorMessage: string): string => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || errorMessage;
  } else {
    return "Something went wrong. Please try again.";
  }
};

export default AxiosErrorString;
