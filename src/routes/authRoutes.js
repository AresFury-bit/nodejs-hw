import { Router } from "express";
import { loginUserSchema, registerUserSchema } from "../validations/authValidation.js";
import { celebrate } from "celebrate";
import { loginUser, logoutUser, refreshUserSession, registerUser, requestResetEmail, resetPassword } from "../controllers/authController.js";
import { requestResetEmailSchema, resetPasswordSchema } from "../validations/authValidation.js";

const router = Router();

router.post("/auth/register", celebrate(registerUserSchema), registerUser);

router.post("/auth/login", celebrate(loginUserSchema), loginUser);

router.post("/auth/refresh", refreshUserSession);

router.post("/auth/logout", logoutUser);

router.post("/auth/request-reset-email", celebrate(requestResetEmailSchema), requestResetEmail);

router.post("/auth/reset-password", celebrate(resetPasswordSchema), resetPassword);

export default router;
