import React, { useContext, useState } from "react";
import { Button, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { loginschema } from "./loginSchema";
import { AuthContext } from "../../Context/AuthContect";

export default function Login() {
  const navigate = useNavigate();

  const { setUserToken } = useContext(AuthContext);

  const [apiError, setapiError] = useState(null);
  const [isLoading, setisLoading] = useState(false);

  const { register, handleSubmit, formState } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
    resolver: zodResolver(loginschema),
  });

  function submitForm(userData) {
    setisLoading(true);
    setapiError(null);

    axios
      .post("https://route-posts.routemisr.com/users/signin", userData)
      .then((response) => {
        if (response.data.success === true) {
          const token = response.data.data.token;

          // حفظ التوكن الجديد
          localStorage.setItem("token", token);

          // تحديث الـ Context
          setUserToken(token);

          // الانتقال للـ home
          navigate("/home");
        }
      })
      .catch((error) => {
        setapiError(error.response?.data?.message || "Login failed");
      })
      .finally(() => {
        setisLoading(false);
      });
  }

  return (
    <div className="bg-gray-200 min-h-screen p-3">
      <div className="w-full max-w-md bg-white rounded-md mx-auto p-5 sm:p-6 mt-5 shadow">
        <h2 className="text-sky-600 text-2xl font-bold text-center my-3">
          Login Now
        </h2>

        <form onSubmit={handleSubmit(submitForm)}>
          <div className="flex flex-col gap-7">
            {/* Email */}
            <div>
              <Input
                {...register("email")}
                aria-label="Email"
                className="w-full"
                placeholder="Enter your Email"
              />

              {formState.errors.email && formState.touchedFields.email ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center">
                  {formState.errors.email?.message}
                </p>
              ) : null}
            </div>

            {/* Password */}
            <div>
              <Input
                {...register("password")}
                type="password"
                aria-label="Password"
                className="w-full"
                placeholder="Enter your Password"
              />

              {formState.errors.password && formState.touchedFields.password ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center">
                  {formState.errors.password?.message}
                </p>
              ) : null}
            </div>
          </div>

          {apiError && (
            <div className="bg-red-200 text-red-600 text-center font-bold py-2 my-3 rounded-sm">
              {apiError}
            </div>
          )}

          <Button type="submit" isDisabled={isLoading} className="my-5 w-full">
            {isLoading ? "Loading..." : "Submit"}
          </Button>
        </form>
      </div>
    </div>
  );
}
