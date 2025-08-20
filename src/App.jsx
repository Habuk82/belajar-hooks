import { useContext } from "react";
import UserList from "./components/UserList";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <button onClick={toggleTheme} style={{ margin: "10px", padding: "5px 10px" }}>
        Toggle Theme (Sekarang: {theme})
      </button>
      <UserList />
    </div>
  );
}

export default App;
