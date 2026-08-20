import React from "react";
import axios from "axios";
import PostCard from "../PostCard";
import Spinner from "../Spinner/Spinner";
import { useQuery } from "@tanstack/react-query";
import CreatePostCard from "../CreatePostCard/CreatePostCard";

export default function Home() {
  function getPosts() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        token: localStorage.getItem("token"),
      },
      params: {
        sort: "-createdAt",
      },
    });
  }

  let { data, isError, isLoading, error } = useQuery({
    queryKey: ["getPost"],
    queryFn: getPosts,
    staleTime: 30000,
    refetchOnWindowFocus: false,
  });

  if (isLoading) {
    return <Spinner />;
  }

  if (isError) {
    return (
      <div>
        <h2>{error.message}</h2>
      </div>
    );
  }

  return (
    <div className="px-3 sm:px-4 pb-6">
      <CreatePostCard />
      {/* التغيير هنا: استخدمنا post._id بدل post.id */}
      {data?.data.data.posts?.map((post) => {
        return <PostCard post={post} key={post._id} isSingalePost={false} />;
      })}
    </div>
  );
}
