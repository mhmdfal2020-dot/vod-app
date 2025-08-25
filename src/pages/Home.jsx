import React, { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [חיפוש, setחיפוש] = useState("");
  const [סרטים, setסרטים] = useState([]);
  const [טוען, setטוען] = useState(false);
  const [שגיאה, setשגיאה] = useState("");

  const חפשסרטים = async () => {
    setשגיאה("");
    setטוען(true);
    try {
      const כתובת = `https://www.omdbapi.com/?s=${חיפוש}&apikey=5a292f28`;
      const תגובה = await fetch(כתובת);
      const נתונים = await תגובה.json();
      if (נתונים.Search) {
        setסרטים(נתונים.Search);
      } else {
        setסרטים([]);
      }
    } catch {
      setשגיאה("שגיאה בטעינת הנתונים");
    } finally {
      setטוען(false);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h1>חיפוש סרטים 🎬</h1>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder="הכנס שם סרט..."
          value={חיפוש}
          onChange={(e) => setחיפוש(e.target.value)}
          style={{ flex: 1 }}
        />
        <button onClick={חפשסרטים}>חפש</button>
      </div>

      {טוען && <p style={{ marginTop: 16 }}>טוען...</p>}
      {שגיאה && <p style={{ marginTop: 16, color: "crimson" }}>{שגיאה}</p>}

      <div style={{ marginTop: 20 }}>
        {סרטים.length > 0 ? (
          סרטים.map((סרט) => (
            <div
              key={סרט.imdbID}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 14,
                borderBottom: "1px solid #eee",
                paddingBottom: 10,
              }}
            >
              <img
                src={סרט.Poster}
                alt={סרט.Title}
                width="80"
                style={{ objectFit: "cover" }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>
                  {סרט.Title} ({סרט.Year})
                </div>
              </div>
              <Link to={`/info/${סרט.imdbID}`}>
                <button>פרטים נוספים</button>
              </Link>
            </div>
          ))
        ) : (
          <p>אין תוצאות עדיין</p>
        )}
      </div>
    </div>
  );
}

export default Home;
