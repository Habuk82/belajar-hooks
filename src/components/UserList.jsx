import { useEffect, useState, useMemo, useRef, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const firstUserRef = useRef(null);
  const { theme } = useContext(ThemeContext);

  // Ambil data dari API dengan useEffect
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  // Optimasi pencarian dengan useMemo
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  // Fokus ke user pertama dengan useRef
  const handleFocusClick = () => {
    if (firstUserRef.current) {
      firstUserRef.current.scrollIntoView({ behavior: "smooth" });
      firstUserRef.current.style.transition = "background-color 0.3s";
      firstUserRef.current.style.backgroundColor = "#f0e68c";

      setTimeout(() => {
        firstUserRef.current.style.backgroundColor = "";
      }, 1500);
    }
  };

  return (
    <div className={theme === "light" ? "bg-white text-black" : "bg-gray-800 text-white"} style={{ minHeight: "100vh", padding: "20px" }}>
      <h1>User List</h1>

      <input
        type="text"
        placeholder="Search user..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "5px", marginBottom: "10px" }}
      />

      <button onClick={handleFocusClick} style={{ marginLeft: "10px", padding: "5px 10px" }}>
        Fokus ke User Pertama
      </button>

      <ul>
        {filteredUsers.map((user, index) => (
          <li
            key={user.id}
            ref={index === 0 ? firstUserRef : null}
            style={{ padding: "5px" }}
          >
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
