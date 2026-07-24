import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClassList from "./components/ClassList";

function App() {
  
  const [classes, setClasses] = useState([
    { id: 1, className: "Yoga",        trainer: "Sarah Naidoo",  slots: 5 },
    { id: 2, className: "Spin",        trainer: "Kagiso Molefe", slots: 3 },
    { id: 3, className: "CrossFit",    trainer: "Lerato Dube",   slots: 0 },
    { id: 4, className: "Pilates",     trainer: "Amy Botha",     slots: 2 },
  ]);

  function handleBook(id) {
    setClasses((prevClasses) =>
      prevClasses.map((classItem) =>
        classItem.id === id && classItem.slots > 0
          ? { ...classItem, slots: classItem.slots - 1 }
          : classItem
      )
    );
  }

  useEffect(() => {
    console.log("Class bookings updated.");
  }, [classes]);

  return (
    <div className="App">
      <Header />
      <ClassList classes={classes} onBook={handleBook} />
      <Footer />
    </div>
  );
}

export default App;
