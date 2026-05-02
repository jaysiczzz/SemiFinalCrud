import crypto from "crypto";
import { UserRepository } from "@/repositories/user.repository";
import { TokenRepository } from "@/repositories/token.repository";
import { hashPassword } from "@/utils/password";
import { renderTemplate } from "@/utils/template";
import { sendEmail } from "@/services/mail/mailer";

export async function SignupUserService(name: string, email: string, password: string) {
  const userRepository = new UserRepository();
  const tokenRepository = new TokenRepository();

  // Account Creation Logic
  try {
    let token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24); // expires after 24hrs

    // Check if email is existing
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      return { code: 409, status: "error", message: "Email already registered" };
    }

    // Insert User Account
    const created = await userRepository.create({ name, email, password: hashPassword(password) });

    let tokenCreated = false;
    let emailSent = false;
    let tokenError: unknown = null;

    for (let attempt = 1; attempt <= 2 && !tokenCreated; attempt += 1) {
      try {
        await tokenRepository.createEmailVerificationToken({ userId: created.id, token, expiresAt });
        tokenCreated = true;
      } catch (error) {
        tokenError = error;
        console.error(`SignupUserService token creation attempt ${attempt} failed`, error);
        if (attempt === 1) {
          token = crypto.randomUUID();
        }
      }
    }

    if (tokenCreated) {
      try {
        const emailVerificationURL = `${process.env.BACKEND_URL ?? "http://localhost:8000"}/api/auth/v1/verify-email?token=${encodeURIComponent(token)}`;
        const html = renderTemplate("verify-email.html", {
          name: created.name ?? "there",
          emailVerificationURL,
          expiresAt: expiresAt.toUTCString(),
        });

        await sendEmail({
          to: created.email ?? email,
          subject: "Verify your email address",
          html,
        });
        emailSent = true;
      } catch (emailError) {
        console.error("SignupUserService email send failed", emailError);
      }
    }

    const message = tokenCreated
      ? emailSent
        ? "Created account successfully! Please verify your email."
        : "Created account successfully, but verification email could not be sent. Please try resending verification or check your email settings."
      : `Created account successfully, but verification email could not be created. Please request a new verification email. ${tokenError ? (tokenError as Error).message : ""}`;

    return {
      code: 200,
      status: "success",
      message,
      data: { user: created, emailVerificationSent: emailSent, emailVerificationTokenCreated: tokenCreated },
    };

  } catch (error) {
    console.error("SignupUserService error", error);
    return { code: 500, status: "error", message: "Unable to create account" };
  }
}