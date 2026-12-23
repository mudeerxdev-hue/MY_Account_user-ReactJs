import "./App.css";
import Card from "./Profile_Card/card";
import "./Profile_Card/card.css";

function App() {
  const name = "Kamran";
  const price = 12;
  const isAdmin = false;
  const students = ["test1", "test2", "test3", "test4"];
  const isDark = false;
  function displayName() {
    return name;
  }

  const styles = {
    color: "white",
    backgroundColor: "black",
  };

  return (
    <>
      {/* ================
          Class 4 Practice
          ================ */}

      <Card />
    </>
  );
}

export default App;
