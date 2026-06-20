import "./App.css";
import Display from "./Display";
import Buttoncontainer from "./Buttoncontainer";
import styles from "./App.module.css";
import { styles as displayStyles } from "./Display.module.css";
import { useState } from "react";

const App = () => {
  const [calValue, setCalValue] = useState("");

  const handleButtonClick = (value) => {
    switch (value) {
      case "C":
        setCalValue("");
        break;

      case "DEL":
        setCalValue((prev) => prev.slice(0, -1));
        break;

      case "=":
        try {
          const result = Function(`return ${calValue}`)();
          setCalValue(String(result));
        } catch {
          setCalValue("Error");
        }
        break;

      default:
        setCalValue((prev) => prev + value);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calculator App 🚀</h1>

      <div className={styles.calculator}>
        <Display displayValue={calValue} />
        <Buttoncontainer onButtonClick={handleButtonClick} />
      </div>
    </div>
  );
};

export default App;