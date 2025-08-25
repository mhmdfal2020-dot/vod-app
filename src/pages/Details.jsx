import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Details() {
  const { id } = useParams();
  const נווט = useNavigate();
  const [נתונים, setנתונים] = useState(null);
  const [טוען, setטוען] = useState(true);
  const [שגיאה, setשגיאה] = useState("");

  useEffect(() => {
    const טען = async () => {
      setשגיאה("");
      setטוען(true);
      try {
        const כתובת = `https://www.omdbapi.com/?i=${id}&apikey=5a292f28`;
        const תגובה = await fetch(כתובת);
        const json = await תגובה.json();
        setנתונים(json);
      } catch {
        setשגיאה("שגיאה בטעינת הפרטים");
      } finally {
        setטוען(false);
      }
    };
    טען();
  }, [id]);

  if (טוען) return <div style={{ padding: 20 }}>טוען...</div>;
  if (שגיאה) return <div style={{ padding: 20, color: "crimson" }}>{שגיאה}</div>;
  if (!נתונים) return null;

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <button onClick={() => נווט(-1)} style={{ marginBottom: 16 }}>
        חזור
      </button>

      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <img
          src={
            נתונים.Poster && נתונים.Poster !== "N/A"
              ? נתונים.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={נתונים.Title}
          width="220"
        />
        <div>
          <h2>{נתונים.Title}</h2>
          <p><strong>שחקנים:</strong> {נתונים.Actors}</p>
          <p><strong>IMDB Rating:</strong> {נתונים.imdbRating}</p>
          <p><strong>עלילה:</strong> {נתונים.Plot}</p>
          <p><strong>משך:</strong> {נתונים.Runtime}</p>
          <p><strong>ז׳אנר:</strong> {נתונים.Genre}</p>
          <p><strong>שנה:</strong> {נתונים.Year}</p>
        </div>
      </div>
    </div>
  );
}

export default Details;
