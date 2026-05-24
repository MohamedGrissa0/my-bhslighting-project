import React from "react";

export default function DateInput({ label, selectedDate, setSelectedDate }) {
  return (
    <div className="flex flex-col text-white">
      <label>{label}</label>
      <input
        type="date"
        value={selectedDate ? selectedDate.toISOString().substring(0, 10) : ""}
        onChange={(e) =>
          setSelectedDate(e.target.value ? new Date(e.target.value) : null)
        }
        className="rounded p-2 bg-gray-800 text-white"
      />
    </div>
  );
}
