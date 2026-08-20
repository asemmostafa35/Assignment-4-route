import React, { useContext, useState } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { AuthContext } from "../../Context/AuthContect";

export default function CommentCard({ comment, queryKey }) {
  const { UserProfile } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(comment?.content || "");

  const commentId = comment?._id || comment?.id;
  const isOwner =
    UserProfile?._id && comment?.commentCreator?._id === UserProfile._id;

  const { mutate: updateComment, isPending: isUpdating } = useMutation({
    mutationFn: () =>
      axios.put(
        `https://route-posts.routemisr.com/comments/${commentId}`,
        { content },
        { headers: { token: localStorage.getItem("token") } },
      ),
    onSuccess: () => {
      toast.success("Comment updated successfully");
      if (queryKey) queryClient.invalidateQueries({ queryKey });
      setIsEditing(false);
    },
    onError: () => {
      toast.error("Comment couldn't be updated");
    },
  });

  const { mutate: deleteComment, isPending: isDeleting } = useMutation({
    mutationFn: () =>
      axios.delete(`https://route-posts.routemisr.com/comments/${commentId}`, {
        headers: { token: localStorage.getItem("token") },
      }),
    onSuccess: () => {
      toast.success("Comment deleted successfully");
      if (queryKey) queryClient.invalidateQueries({ queryKey });
    },
    onError: () => {
      toast.error("Comment couldn't be deleted");
    },
  });

  function handleDelete() {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      deleteComment();
    }
  }

  return (
    <div className="border border-gray-200 rounded p-3 mt-2">
      <header className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={comment?.commentCreator?.photo}
            alt="User"
            className="h-9 w-9 rounded-full object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-sm truncate">
              {comment?.commentCreator?.name}
            </p>
            <p className="text-xs text-gray-500">{comment?.createdAt}</p>
          </div>
        </div>

        {isOwner && !isEditing && (
          <div className="flex gap-2 text-xs shrink-0">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-600 hover:underline"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-red-600 hover:underline"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </header>

      {isEditing ? (
        <div className="flex flex-col gap-2">
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <div className="flex gap-2">
            <button
              onClick={() => updateComment()}
              disabled={isUpdating || !content.trim()}
              className="px-3 py-1 text-xs rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {isUpdating ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setContent(comment?.content || "");
              }}
              className="px-3 py-1 text-xs rounded border border-gray-300 hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="text-sm break-words">{comment?.content}</p>
      )}
    </div>
  );
}
