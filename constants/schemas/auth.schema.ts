import { z } from "zod";

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).{8,}$/;

export const loginSchema = z.object({
  email: z
    .string()
    .nonempty("Email là bắt buộc")
    .min(1, "Email không được để trống")
    .email("Email không hợp lệ"),
  password: z
    .string()
    .nonempty("Mật khẩu là bắt buộc")
    .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
    .regex(
      passwordRegex,
      "Mật khẩu phải có chữ hoa, chữ thường, số và ký tự đặc biệt"
    ),
});
export const registerSchema = z
  .object({
    firstName: z
      .string()
      .nonempty("Họ là bắt buộc")
      .min(1, "Họ không được để trống")
      .max(50, "Họ quá dài"),
    lastName: z
      .string()
      .nonempty("Tên là bắt buộc")
      .min(1, "Tên không được để trống")
      .max(50, "Tên quá dài"),
    email: z
      .string()
      .nonempty("Email là bắt buộc")
      .min(1, "Email không được để trống")
      .email("Email không hợp lệ"),
    password: z
      .string()
      .nonempty("Mật khẩu là bắt buộc")
      .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
      .regex(
        passwordRegex,
        "Mật khẩu phải có chữ hoa, chữ thường, số và ký tự đặc biệt"
      ),
    confirmPassword: z.string().nonempty("Xác nhận mật khẩu là bắt buộc"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu xác nhận không khớp",
  });

export type LoginFormType = z.infer<typeof loginSchema>;
export type RegisterFormType = z.infer<typeof registerSchema>;
