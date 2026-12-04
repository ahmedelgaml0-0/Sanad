import { AppError } from "../../utils/AppError";

export const circleNotFound = () => new AppError(404, "CIRCLE_NOT_FOUND", "This circle doesn't exist");
