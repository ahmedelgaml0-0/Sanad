import { AppError } from "../../utils/AppError";

export const profileNotFound = () => new AppError(404, "PROFILE_NOT_FOUND", "This profile doesn't exist");
