import React, { useContext } from "react";
import { AuthContext } from "../../Context/AuthContect";
import axios from "axios";
import PostCard from "../PostCard";
import { useQuery } from "@tanstack/react-query";
import Spinner from "../Spinner/Spinner";
export default function Profile() {
  const { UserProfile } = useContext(AuthContext);
  function getProfilePosts() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${UserProfile._id}/posts`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );
  }
  let { data, isLoading, isError, error } = useQuery({
    queryKey: [`getProfilePost`],
    queryFn: getProfilePosts,
  });
  console.log(data?.data.data.posts);
  if (isLoading) {
    return <Spinner />;
  }if(isError){
    return <h1>Error Is Gage</h1>
  }
  return (
    <>
      <div className="relative w-full max-w-2xl mx-auto mt-5 px-3 sm:px-0 bg-white shadow-xl rounded-lg overflow-hidden animate-fade-in">
        {/* Cover Image Section */}
        <div
          className="h-40 bg-cover bg-center cover-gradient-fallback"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1549880338-65ddcdfd017b?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=400&fit=max&ixid=eyJhcHBfaWQiOjE0NTg5fQ")',
          }}
        >
          {/* You can replace the URL with your desired cover image */}
        </div>

        {/* Profile Picture and Details Section */}
        <div className="relative px-6 -mt-20">
          {/* Profile Picture */}
          <img
            className="w-32 h-32 rounded-full border-4 border-white mx-auto shadow-md object-cover"
            src={UserProfile?.photo}
            alt="Profile Picture"
          />

          {/* User Info */}
          <div className="text-center mt-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              {UserProfile?.name}
            </h2>

            <p className="text-gray-600">{UserProfile?.dateOfBirth}</p>

            <p className="text-sm text-gray-500 mt-2">
              Passionate about creating intuitive and beautiful web experiences.
            </p>
          </div>

          {/* Social Links or Stats */}
          <div className="flex justify-center mt-6 space-x-4 border-t pt-6 border-gray-100">
            <div className="text-center">
              <p className="font-bold text-lg text-gray-800">1.2K</p>

              <p className="text-gray-500 text-sm">Followers</p>
            </div>

            <div className="text-center">
              <p className="font-bold text-lg text-gray-800">
                {UserProfile?.followingCount}
              </p>

              <p className="text-gray-500 text-sm">Following</p>
            </div>

            <div className="text-center">
              <p className="font-bold text-lg text-gray-800">50</p>

              <p className="text-gray-500 text-sm">Projects</p>
            </div>
          </div>

          {/* Call to Action Button */}
          <div className="mt-8 mb-4">
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-300">
              Connect
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4 px-3 sm:px-0 pb-6">
        {data?.data.data.posts.map((post) => {
          return <PostCard post={post} key={post._id} />;
        })}
      </div>
    </>
  );
}
