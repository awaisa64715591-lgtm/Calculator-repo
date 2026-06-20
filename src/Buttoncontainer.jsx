const buttons = [
  "C", "DEL", "/", "*",
  "7", "8", "9", "-",
  "4", "5", "6", "+",
  "1", "2", "3", "=",
  "0", "."
];

const Buttoncontainer = ({ onButtonClick }) => {
  return (
    <div className="buttoncontainer">
      {buttons.map((btn) => (
        <button
          key={btn}
          onClick={() => onButtonClick(btn)}
          className={btn === "0" ? "zero" : ""}
        >
          {btn}
        </button>
      ))}
    </div>
  );
};

export default Buttoncontainer;