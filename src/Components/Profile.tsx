import { useEffect, useState } from "react";
import { Code2, MapPin, Clock3 } from "lucide-react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export default function Profile() {
  const [time, setTime] = useState(() => formatter.format(new Date()));

  useEffect(() => {
    const id = setInterval(() => setTime(formatter.format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="profile-section">
      <div className="profile-grid">
        <div className="profile-column">
          <div className="info-row">
            <Code2 />
            <span>BCA Graduate / Developer</span>
          </div>

          <div className="info-row">
            <MapPin />
            <span>Kanpur, Uttar Pradesh, India</span>
          </div>
        </div>

        <div className="profile-column">
          <div className="info-row">
            <Clock3 />
            <span>
              {time} IST <span className="muted">// UTC+5:30</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}