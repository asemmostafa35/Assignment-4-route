import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useParams } from "react-router-dom";
import PostCard from "../../PostCard";
import Spinner from "../../Spinner/Spinner";

export default function PostDetails() {
  let { id } = useParams();

  function getPostDetails() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
  }

  let { data, isLoading, isError, error } = useQuery({
    queryKey: ["PostDetails", id],
    queryFn: getPostDetails,
  });

  console.log("Response Data:", data);
  console.log("Error:", error);

  if (isLoading) return <Spinner />;

  if (isError) {
    return (
      <div className="text-center py-10 text-red-500">
        {error?.response?.data?.message || "Post not found"}
      </div>
    );
  }

  return (
    <div className="px-3 sm:px-4 pb-6">
      <PostCard isSingalePost={true} post={data?.data?.data?.post} />
    </div>
  );
}
