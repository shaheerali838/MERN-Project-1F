import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("image", e.target.image.files[0]);
    formData.append("caption", e.target.caption.value);
    console.log(Object.fromEntries(formData));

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
