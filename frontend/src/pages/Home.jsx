import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import PinCard from "../components/PinCard";
import "./Home.css";
import Masonry from "react-masonry-css";

function Home() {
  const [pins, setPins] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchPins = async () => {
      try {
        const res = await api.get("/api/pins");
        setPins(res.data);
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

    setPins((prevPins) =>
      prevPins.filter((pin) => pin._id !== id)
    );

    alert("Pin Deleted");
  } catch (error) {
    console.error(error.response?.data || error.message);
    alert("Delete Failed");
  }
};

const currentUser = JSON.parse(
  localStorage.getItem("user")
);


const currentUserId = currentUser?.id;

// console.log(currentUser);
// console.log(currentUserId);
const filteredPins = pins.filter((pin) =>
  pin.title.toLowerCase().includes(search.toLowerCase())
);

const breakpointColumnsObj = {
  default: 4,
  1200: 3,
  768: 2,
  500: 1,
};



  return (
  <>
    <Navbar />

    <div className="home-container">
      <h1>Explore Pins</h1>
      <input
  type="text"
  placeholder="Search pins..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="search-input"
/>

      <Masonry
  breakpointCols={breakpointColumnsObj}
  className="masonry-grid"
  columnClassName="masonry-column"
>
  {filteredPins.map((pin) => (
    <PinCard
      key={pin._id}
      pin={pin}
      onDelete={handleDelete}
      currentUserId={currentUserId}
    />
  ))}
</Masonry>
    </div>
  </>
);
}

export default Home;