import { errorResponse } from "../utils/apiResponse.js";

const errorHandler = (
  error,
  req,
  res,
  next
) => {
  return errorResponse(res, {
    statusCode: error.statusCode || 500,
    message:
      error.message ||
      "Internal Server Error",
  });
};

export default errorHandler;