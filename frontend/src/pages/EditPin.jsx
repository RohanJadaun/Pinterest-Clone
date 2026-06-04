import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function EditPin() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPin = async () => {
      try {
        const res = await api.get(`/api/pins/${id}`);

        setTitle(res.data.title);
        setDescription(res.data.description);
        setImageUrl(res.data.imageUrl);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPin();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/api/pins/${id}`,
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

      alert("Pin Updated");
      navigate("/profile");
    } catch (error) {
      console.error(error);
      alert("Update Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="create-pin">
        <h1>Edit Pin</h1>

        <form onSubmit={handleSubmit}>
          <input
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <input
            value={imageUrl}
            onChange={(e) =>
              setImageUrl(e.target.value)
            }
          />

          <button type="submit">
            Update Pin
          </button>
        </form>
      </div>
    </>
  );
}

export default EditPin;