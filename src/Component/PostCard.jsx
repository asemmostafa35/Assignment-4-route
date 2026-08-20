import React, { useContext, useRef, useState } from "react";
import CommentCard from "./CommentCard/CommentCard";
import { Link } from "react-router-dom";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Createcomment from "./CommentCard/Createcomment";
import { AuthContext } from "../Context/AuthContect";

export default function PostCard({ post, isSingalePost = false }) {
  const { UserProfile } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [preview, setPreview] = useState(null);

  const editBody = useRef(null);
  const editImage = useRef(null);

  if (!post) return null;

  const postId = post.id || post._id;
  const isOwner = UserProfile?._id && post.user?._id === UserProfile._id;

  function getPostComment() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
        params: {
          sort: `createdAt`,
        },
      },
    );
  }

  let { data } = useQuery({
    queryKey: ["getPostComment", postId],
    queryFn: getPostComment,
    enabled: isSingalePost,
  });

  const comments = data?.data?.data?.comments;

  function updatePostApi() {
    const formData = new FormData();
    if (editBody.current?.value) {
      formData.append("body", editBody.current.value);
    }
    if (editImage.current?.files[0]) {
      formData.append("image", editImage.current.files[0]);
    }
    return axios.put(
      `https://route-posts.routemisr.com/posts/${postId}`,
      formData,
      {
        headers: { token: localStorage.getItem("token") },
      },
    );
  }

  const { mutate: updatePost, isPending: isUpdating } = useMutation({
    mutationFn: updatePostApi,
    onSuccess: () => {
      toast.success("Post updated successfully");
      queryClient.invalidateQueries({ queryKey: ["getPost"] });
      queryClient.invalidateQueries({ queryKey: ["PostDetails", postId] });
      queryClient.invalidateQueries({ queryKey: ["getProfilePost"] });
      setIsEditing(false);
      setPreview(null);
    },
    onError: () => {
      toast.error("Post couldn't be updated");
    },
  });

  function deletePostApi() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${postId}`, {
      headers: { token: localStorage.getItem("token") },
    });
  }

  const { mutate: deletePost, isPending: isDeleting } = useMutation({
    mutationFn: deletePostApi,
    onSuccess: () => {
      toast.success("Post deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["getPost"] });
      queryClient.invalidateQueries({ queryKey: ["getProfilePost"] });
    },
    onError: () => {
      toast.error("Post couldn't be deleted");
    },
  });

  function handleDelete() {
    setMenuOpen(false);
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePost();
    }
  }

  function handleImagePreview(e) {
    if (e.target.files && e.target.files[0]) {
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  }

  return (
    <>
      <div className="bg-white p-3 sm:p-4 rounded shadow w-full max-w-2xl mx-auto mb-3 mt-3 px-3 sm:px-4">
        <div className="flex items-start justify-between mb-3">
          <Link to={`/postDetails/${postId}`} className="flex-1 min-w-0">
            <header className="flex items-center gap-3">
              <img
                src={post.user?.photo}
                alt="User"
                className="h-10 w-10 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="font-semibold truncate">{post.user?.name}</p>
                <p className="text-xs text-gray-500">{post.createdAt}</p>
              </div>
            </header>
          </Link>

          {isOwner && (
            <div className="relative shrink-0">
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                aria-label="Post options"
              >
                &#8942;
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-200 rounded shadow-lg z-10 text-sm">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setIsEditing(true);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 text-red-600"
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="mb-3">
            <textarea
              ref={editBody}
              defaultValue={post.body}
              className="w-full border border-gray-300 rounded p-2 h-24 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <input
              type="file"
              ref={editImage}
              onChange={handleImagePreview}
              className="mt-2 text-sm w-full"
              accept="image/*"
            />
            {(preview || post.image) && (
              <img
                src={preview || post.image}
                alt="Preview"
                className="rounded max-h-72 w-full object-cover mt-2"
              />
            )}
            <div className="flex flex-wrap gap-2 mt-3">
              <button
                onClick={() => updatePost()}
                disabled={isUpdating}
                className="px-4 py-1.5 rounded bg-blue-600 text-white text-sm hover:bg-blue-700 disabled:opacity-50"
              >
                {isUpdating ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setPreview(null);
                }}
                className="px-4 py-1.5 rounded border border-gray-300 text-sm hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            {post.body && <p className="mb-3 break-words">{post.body}</p>}

            {post.image && (
              <img
                src={post.image}
                alt="Post content"
                className="rounded max-h-96 w-full object-cover mb-3"
              />
            )}
          </>
        )}

        <div className="flex justify-between text-gray-600 text-sm font-semibold">
          <button className="flex items-center space-x-1 hover:text-blue-600">
            <i className="fas fa-thumbs-up" />
            <span>{post.like <= 0 ? `` : post.like} Like</span>
          </button>
          <button className="flex items-center space-x-1 hover:text-blue-600">
            <i className="fas fa-comment" />
            <span>Comment</span>
          </button>
          <button className="flex items-center space-x-1 hover:text-blue-600">
            <i className="fas fa-share" />
            <span>{post.sharesCount <= 0 ? `` : post.sharesCount} Share</span>
          </button>
        </div>
        {/* create comment  */}
        <Createcomment
          postid={postId}
          queryKey={isSingalePost ? ["getPostComment", postId] : ["getPost"]}
        />
        {/* عرض التعليق الأول فقط في صفحة Home */}
        {!isSingalePost && post.topComment && (
          <CommentCard comment={post.topComment} queryKey={["getPost"]} />
        )}

        {/* عرض جميع التعليقات فقط عند فتح صفحة التفاصيل */}
        {isSingalePost &&
          comments?.map((comment) => (
            <CommentCard
              comment={comment}
              key={comment._id || comment.id}
              queryKey={["getPostComment", postId]}
            />
          ))}
      </div>
    </>
  );
}
