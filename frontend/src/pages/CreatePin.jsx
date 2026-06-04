import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "./CreatePin.css";


function CreatePin() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      // Upload image to Cloudinary
      const formData = new FormData();
      formData.append("image", image);

      const uploadRes = await api.post(
        "/api/pins/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const imageUrl = uploadRes.data.imageUrl;

      // Create pin
      await api.post(
        "/api/pins",
        {
          title,
          description,
          imageUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Pin Created Successfully");
      navigate("/home");
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error.response?.data || error.message);
      alert("Failed to create pin");
    }
  };

  return (
    <div className="create-pin">
      <Navbar />
      <h1>Create Pin</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <textarea
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br />
        <br />

       <button
  type="submit"
  disabled={loading}
>
  {loading ? "Uploading..." : "Create Pin"}
</button>
      </form>
    </div>
  );
}

export default CreatePin;