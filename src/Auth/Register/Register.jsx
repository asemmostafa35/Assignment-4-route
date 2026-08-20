import React, { useContext, useState } from "react";
import { Input, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { schema } from "./registerSchema";
import { AuthContext } from "../../Context/AuthContect";
export default function Register() {
  const navigate = useNavigate();
  let { setUserToken } = useContext(AuthContext);
  const [apierror, setapierror] = useState(null);
  const [isLoading, setisLoading] = useState(false);

  let {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    mode: "onBlur",
    resolver: zodResolver(schema),
  });

  function submitForm(userdata) {
    setisLoading(true);
    setapierror(null);

    axios
      .post("https://route-posts.routemisr.com/users/signup", userdata)
      .then((response) => {
        if (response.data.message === "account created") {
          localStorage.setItem("token", response.data.data.token);
          setUserToken(response.data.data.token);
          navigate("/");
        }
      })
      .catch((error) => {
        setapierror(error.response?.data?.message || "An error occurred");
      })
      .finally(() => {
        setisLoading(false);
      });
  }

  return (
    <div className="bg-gray-200 min-h-screen p-3">
      <div className="w-full max-w-lg bg-white rounded-md mx-auto p-5 sm:p-6 mt-5 shadow">
        <h2 className="text-sky-600 text-2xl font-bold text-center mb-6">
          Register Now
        </h2>
        <form
          className="flex flex-col gap-7"
          onSubmit={handleSubmit(submitForm)}
        >
          <div className="flex flex-col gap-7">
            {/* Name */}
            <div>
              <Input
                {...register("name")}
                aria-label="Name"
                className="w-full"
                placeholder="Enter your name"
              />
              {errors.name && touchedFields.name ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center mt-2 rounded-2xl">
                  {errors.name?.message}
                </p>
              ) : null}
            </div>

            {/* UserName */}
            <div>
              <Input
                {...register("username")}
                aria-label="username"
                className="w-full"
                placeholder="Enter your username"
              />
              {errors.username && touchedFields.username ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center mt-2 rounded-2xl">
                  {errors.username?.message}
                </p>
              ) : null}
            </div>

            {/* Email */}
            <div>
              <Input
                {...register("email")}
                type="email"
                aria-label="email"
                className="w-full"
                placeholder="Enter your email"
              />
              {errors.email && touchedFields.email ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center mt-2 rounded-2xl">
                  {errors.email?.message}
                </p>
              ) : null}
            </div>

            {/* Password */}
            <div>
              <Input
                {...register("password")}
                type="password"
                aria-label="password"
                className="w-full"
                placeholder="Enter your password"
              />
              {errors.password && touchedFields.password ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center mt-2 rounded-2xl">
                  {errors.password?.message}
                </p>
              ) : null}
            </div>

            {/* RePassword */}
            <div>
              <Input
                {...register("rePassword")}
                type="password"
                aria-label="rePassword"
                className="w-full"
                placeholder="Enter your rePassword"
              />
              {errors.rePassword && touchedFields.rePassword ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center mt-2 rounded-2xl">
                  {errors.rePassword?.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Date of Birth */}
            <div className="w-full flex flex-col gap-1">
              <Input
                {...register("dateOfBirth")}
                type="date"
                aria-label="dateOfBirth"
                className="w-full"
                placeholder="Enter your dateOfBirth"
              />
              {errors.dateOfBirth && touchedFields.dateOfBirth ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center mt-2 rounded-2xl">
                  {errors.dateOfBirth?.message}
                </p>
              ) : null}
            </div>

            {/* Gender */}
            <div className="w-full flex flex-col gap-1">
              <select
                {...register("gender")}
                id="gender"
                className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
              >
                <option value="" disabled hidden>
                  Select Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {errors.gender && touchedFields.gender ? (
                <p className="bg-gray-200 text-red-400 py-2 text-center mt-2 rounded-2xl">
                  {errors.gender?.message}
                </p>
              ) : null}
            </div>
          </div>

          {apierror && (
            <div className="bg-red-200 text-red-600 text-center font-bold py-2 my-2 rounded-small">
              {apierror}
            </div>
          )}

          <Button
            type="submit"
            isDisabled={isLoading}
            className="w-full bg-sky-600 text-white font-medium hover:bg-sky-700 transition-colors"
          >
            {isLoading ? "Loading" : "Submit"}
          </Button>
        </form>
      </div>
    </div>
  );
}
