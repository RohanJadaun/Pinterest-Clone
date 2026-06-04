import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PinCard from "../components/PinCard";
import api from "../services/api";
import "./Home.css";



function Profile() {
  const [myPins, setMyPins] = useState([]);

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    const fetchPins = async () => {
      try {
        const res = await api.get("/api/pins");

        const userPins = res.data.filter(
          (pin) => pin.createdBy?._id === currentUser.id
        );

        setMyPins(userPins);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPins();
  }, []);

  const handleDelete = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await api.delete(`/api/pins/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setMyPins((prevPins) =>
      prevPins.filter((pin) => pin._id !== id)
    );

    alert("Pin Deleted");
  } catch (error) {
    console.error(error.response?.data || error.message);
    alert("Delete Failed");
  }
};

  return (
    <>
      <Navbar />

      <div className="home-container">
        <h1>Profile</h1>

        <h2>{currentUser.username}</h2>
        <p>{currentUser.email}</p>
        <p>Total Pins: {myPins.length}</p>

        <div className="pin-grid">
          {myPins.map((pin) => (
            <PinCard
              key={pin._id}
              pin={pin}
              onDelete={handleDelete}
              currentUserId={currentUser.id}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Profile;