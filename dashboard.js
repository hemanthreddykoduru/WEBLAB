import React from "react";

function Progress({ percentage }) {
  return (
    <div>
      <p>Progress: {percentage}%</p>
      <div style={{ width: "100%", background: "#eee" }}>
        <div
          style={{ width: `${percentage}%`, background: "blue", height: "8px" }}
        ></div>
      </div>
    </div>
  );
}

function Course({ name, progress }) {
  return (
    <div className="course">
      <h3>{name}</h3>
      <Progress percentage={progress} />
    </div>
  );
}

export default function Dashboard({ student, courses }) {
  return (
    <div>
      <h2>
        Welcome, <b>{student}</b>!
      </h2>{" "}
      {/* Bold student name */}
      {courses.map((c, i) => (
        <Course key={i} name={c.name} progress={c.progress} />
      ))}
    </div>
  );
}
