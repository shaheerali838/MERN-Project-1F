import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const handleSubmit = async (e) => {
    const navigate = useNavigate();
    e.preventDefault();

    const formData = new FormData(e.target);

    axios.post("http://localhost:3000/create-posts", formData).then((res) => {
      navigate("/feed");
    });
  };

  return (
    <>
      <section className="create-Post-Section">
        <h1>Create Post</h1>
        <form onSubmit={handleSubmit}>
          <input type="file" name="image" accept="image/*" />
          <input
            type="text"
            name="caption"
            placeholder="Enter Caption"
            required
          />
          <button type="submit">Submit</button>
        </form>
      </section>
    </>
  );
};

export default CreatePost;
