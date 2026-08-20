import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export let schema = zod
  .object({
    name: zod
      .string()
      .min(1, "Name is required")
      .min(4, "Min 4 Letters")
      .max(8, "Max 8 Letters"),
    username: zod
      .string()
      .min(1, "userName is required")
      .regex(/^[A-Za-z0-9]{5,10}$/, "Invalid userName"),
    email: zod.string().min(1, "Email is required").email("Invalid Email"),
    password: zod
      .string()
      .min(1, "Password is required")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Invalid Password (Must start with capital letter and 5-9 chars)",
      ),
    rePassword: zod.string().min(1, "rePassword is required"),
    gender: zod.string().min(1, "Gender is required"),
    dateOfBirth: zod.coerce
      .date({ invalid_type_error: "Date Required" })
      .refine((dateVal) => {
        let current = new Date().getFullYear();
        let year = dateVal.getFullYear();
        let age = current - year;
        return age >= 20;
      }, "Age must be at least 20 years old"),
  })
  .refine((obj) => obj.rePassword === obj.password, {
    path: ["rePassword"],
    message: "Password and rePassword do not match",
  });
