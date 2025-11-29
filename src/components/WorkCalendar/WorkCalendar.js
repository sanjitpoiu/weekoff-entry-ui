import React, { useState } from "react";
import styles from "./WorkCalendar.module.css";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const columns = ["All", "1st", "2nd", "3rd", "4th", "5th"];

function WorkCalendar() {
  const [halfMode, setHalfMode] = useState(false);
  const [result, setResult] = useState({}); // stores final output

  const handleSave = () => {
    const output = {};

    days.forEach((day, dayIndex) => {
      const dayValues = [];

      columns.forEach((col, colIndex) => {
        const cellId = `${dayIndex}-${colIndex}`;

        if (halfMode) {
          const dropdownElement = document.getElementById("dropdown-" + cellId);
          dayValues.push(dropdownElement.value);
        } else {
          const checkboxElement = document.getElementById("checkbox-" + cellId);
          dayValues.push(checkboxElement.checked ? "OFF" : "Working");
        }
      });

      output[day] = dayValues;
    });

    setResult(output);
  };

  return (
    <div className={styles.wrapper}>
      <h2>Add Work Calendar</h2>

      <label className={styles.chkLabel}>
        <input
          type="checkbox"
          onChange={() => setHalfMode(!halfMode)}
        />
        Half working day & full weekend
      </label>

      <div className={styles.table}>
        {/* Header */}
        <div className={styles.row}>
          <div className={`${styles.cell} ${styles.dayHeader}`}></div>
          {columns.map((col) => (
            <div key={col} className={`${styles.cell} ${styles.headerCell}`}>
              {col}
            </div>
          ))}
        </div>

        {/* Rows */}
        {days.map((day, dayIndex) => (
          <div key={day} className={styles.row}>
            <div className={`${styles.cell} ${styles.dayCell}`}>{day}</div>

            {columns.map((col, colIndex) => {
              const cellId = `${dayIndex}-${colIndex}`;

              return (
                <div key={colIndex} className={styles.cell}>
                  {halfMode ? (
                    <select id={`dropdown-${cellId}`} className={styles.dropdown}>
                      <option>Full Day</option>
                      <option>1st Half</option>
                      <option>2nd Half</option>
                    </select>
                  ) : (
                    <input id={`checkbox-${cellId}`} type="checkbox" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className={styles.btnRow}>
        <button className={styles.saveBtn} onClick={handleSave}>
          Save
        </button>
        <button
          className={styles.cancelBtn}
          onClick={() => window.location.reload()}
        >
          Cancel
        </button>
      </div>

      {/* Output Display */}
      {Object.keys(result).length > 0 && (
        <div className={styles.outputBox}>
          <h3>Saved Output</h3>

          {Object.entries(result).map(([day, values], idx) => (
            <div key={idx} className={styles.outputLine}>
              <strong>{day}:</strong> {values.join(", ")}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WorkCalendar;
