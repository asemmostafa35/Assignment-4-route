import React, { useContext, useRef, useState } from "react";
import { Button, Modal, Avatar, TextArea } from "@heroui/react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { AuthContext } from "../../Context/AuthContect";

export default function CreatePostCard() {
  const [upload, setupload] = useState(null);

  const { UserProfile } = useContext(AuthContext);

  const image = useRef(null);
  const body = useRef(null);

  const usequeryClient = useQueryClient();

  function prepareData() {
    const formData = new FormData();

    if (body.current?.value) {
      formData.append("body", body.current.value);
    }

    if (image.current?.files[0]) {
      formData.append("image", image.current.files[0]);
    }

    return formData;
  }

  function createPostApi() {
    return axios.post(
      "https://route-posts.routemisr.com/posts",
      prepareData(),
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: createPostApi,

    onSuccess: () => {
      toast.success("Post Created successfully");

      usequeryClient.invalidateQueries({
        queryKey: ["getPost"],
      });

      handleCloseImage();

      if (body.current) {
        body.current.value = "";
      }
    },

    onError: () => {
      toast.error("Post couldn't be created");
    },
  });

  function handleImagePreview(e) {
    if (e.target.files && e.target.files[0]) {
      const imgSrc = URL.createObjectURL(e.target.files[0]);
      setupload(imgSrc);
    }
  }

  function handleCloseImage() {
    setupload(null);

    if (image.current) {
      image.current.value = "";
    }
  }

  return (
    <div className="bg-gray-200 p-2 rounded shadow w-full max-w-2xl mx-auto mb-5 mt-3">
      <div className="flex gap-3 p-3">
        <Avatar>
          <Avatar.Image alt="User" src={UserProfile?.photo} />
        </Avatar>

        <Modal>
          <Button variant="secondary" className="w-full">
            <TextArea
              readOnly
              aria-label="Quick project update"
              className="h-16 w-full cursor-pointer"
              placeholder="What is on your mind?"
            />
          </Button>

          <Modal.Backdrop>
            <Modal.Container>
              <Modal.Dialog>
                <Modal.CloseTrigger />

                <Modal.Header>
                  <Modal.Heading>Create Post</Modal.Heading>
                </Modal.Header>

                <Modal.Body>
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-end w-full">
                    <TextArea
                      ref={body}
                      aria-label="Quick project update"
                      className="h-32 w-full sm:w-96"
                      placeholder="What is on your mind...?"
                    />

                    <label htmlFor="file" className="cursor-pointer">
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
                          d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                        />
                      </svg>
                    </label>

                    <input
                      type="file"
                      id="file"
                      hidden
                      ref={image}
                      onChange={handleImagePreview}
                    />
                  </div>

                  {upload && (
                    <div className="relative mt-3">
                      <img
                        src={upload}
                        alt="Preview"
                        className="w-full rounded"
                      />

                      <svg
                        onClick={handleCloseImage}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-6 absolute top-2 right-2 cursor-pointer bg-white rounded-full text-black"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        />
                      </svg>
                    </div>
                  )}
                </Modal.Body>

                <Modal.Footer>
                  <Button
                    className="w-full"
                    slot="close"
                    onClick={() => mutate()}
                    isDisabled={isPending}
                  >
                    {isPending ? "Creating..." : "Create Post"}
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </div>
    </div>
  );
}
