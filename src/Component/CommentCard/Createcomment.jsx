import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function Createcomment({ postid, queryKey }) {
  const usequeryClient = useQueryClient();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      content: "",
      image: "",
    },
    mode: "onBlur",
  });

  const { data, isPending, error, isError, mutate } = useMutation({
    mutationFn: (formData) => {
      return axios.post(
        `https://route-posts.routemisr.com/posts/${postid}/comments`,
        formData,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      );
    },

    onSuccess: () => {
      reset();
      toast.success(`Comment Created Successfully`);

      usequeryClient.invalidateQueries({
        queryKey: queryKey,
      });
    },

    onError: () => {
      toast.error("Comment Cannot Be Created");
    },
  });

  function handleCreateComment(data) {
    if (!data.content && !data.image?.[0]) return;

    const formData = new FormData();

    // إضافة محتوى الكومنت
    if (data.content) {
      formData.append("content", data.content);
    }

    if (data.image?.[0]) {
      formData.append("image", data.image[0]);
    }

    mutate(formData);
  }

  return (
    <div>
      <form onSubmit={handleSubmit(handleCreateComment)}>
        <div className="flex items-center mt-1">
          {/* Image Button */}
          <label htmlFor="imgFile" className="cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-12"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </label>

          {/* Image Input */}
          <input type="file" id="imgFile" hidden {...register("image")} />

          {/* Comment Input */}
          <input
            {...register("content")}
            type="text"
            id="input-9"
            className="w-full h-10 px-3 text-sm text-gray-700 border border-r-0 rounded-r-none border-blue-500 focus:outline-none rounded shadow-sm"
            placeholder="Add your comment"
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="h-10 px-4 text-sm bg-blue-500 border border-l-0 border-blue-500 rounded-r shadow-sm text-blue-50 hover:text-white hover:bg-blue-400 hover:border-blue-400 focus:outline-none disabled:opacity-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
              />
            </svg>
          </button>
        </div>
      </form>

      {/* Error Message */}
      {isError && (
        <p className="text-red-500 text-sm mt-2">
          {error?.response?.data?.message || "Comment Cannot Be Created"}
        </p>
      )}
    </div>
  );
}
