import React, { useContext, useState } from "react";
import { Input, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../Context/AuthContect";

const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

const schema = zod
  .object({
    password: zod.string().min(1, "Current password is required"),
    newPassword: zod
      .string()
      .min(1, "New password is required")
      .regex(
        passwordRegex,
        "Password must be at least 8 characters and include upper, lower, number and special character",
      ),
    rePassword: zod.string().min(1, "Please confirm your new password"),
  })
  .refine((obj) => obj.newPassword === obj.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });

export default function ChangePassword() {
  const navigate = useNavigate();
  const { setUserToken } = useContext(AuthContext);

  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: { password: "", newPassword: "", rePassword: "" },
    mode: "onBlur",
    resolver: zodResolver(schema),
  });

  function submitForm(formData) {
    setIsLoading(true);
    setApiError(null);

    axios
      .patch(
        "https://route-posts.routemisr.com/users/change-password",
        {
          password: formData.password,
          newPassword: formData.newPassword,
        },
        {
          headers: { token: localStorage.getItem("token") },
        },
      )
      .then((response) => {
        toast.success("Password changed successfully, please login again");

        const newToken = response.data?.token;
        if (newToken) {
          localStorage.setItem("token", newToken);
          setUserToken(newToken);
          navigate("/profile");
        } else {
          // بعض إصدارات الـ API تطلب تسجيل دخول جديد بعد تغيير الباسورد
          localStorage.removeItem("token");
          setUserToken(null);
          navigate("/login");
        }
      })
      .catch((error) => {
        setApiError(
          error.response?.data?.message || "Password couldn't be changed",
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="bg-gray-100 min-h-screen p-3">
      <div className="w-full max-w-md bg-white rounded-md mx-auto p-5 sm:p-6 mt-5 shadow">
        <h2 className="text-sky-600 text-2xl font-bold text-center mb-6">
          Change Password
        </h2>

        <form
          className="flex flex-col gap-6"
          onSubmit={handleSubmit(submitForm)}
        >
          <div>
            <Input
              {...register("password")}
              type="password"
              aria-label="Current password"
              className="w-full"
              placeholder="Current password"
            />
            {errors.password && touchedFields.password ? (
              <p className="bg-gray-100 text-red-400 py-2 text-center mt-2 rounded">
                {errors.password?.message}
              </p>
            ) : null}
          </div>

          <div>
            <Input
              {...register("newPassword")}
              type="password"
              aria-label="New password"
              className="w-full"
              placeholder="New password"
            />
            {errors.newPassword && touchedFields.newPassword ? (
              <p className="bg-gray-100 text-red-400 py-2 text-center mt-2 rounded">
                {errors.newPassword?.message}
              </p>
            ) : null}
          </div>

          <div>
            <Input
              {...register("rePassword")}
              type="password"
              aria-label="Confirm new password"
              className="w-full"
              placeholder="Confirm new password"
            />
            {errors.rePassword && touchedFields.rePassword ? (
              <p className="bg-gray-100 text-red-400 py-2 text-center mt-2 rounded">
                {errors.rePassword?.message}
              </p>
            ) : null}
          </div>

          {apiError && (
            <div className="bg-red-200 text-red-600 text-center font-bold py-2 rounded-sm">
              {apiError}
            </div>
          )}

          <Button type="submit" isDisabled={isLoading} className="w-full">
            {isLoading ? "Saving..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
