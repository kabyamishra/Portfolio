
import { GitHubCalendar } from "react-github-calendar";

export default function GitHubHeatmap() {
  return (
    <section className="github-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">03 / ACTIVITY</span>
          <h2>Contribution graph</h2>
        </div>

        <a
          href="https://github.com/kabyamishra"
          target="_blank"
          rel="noreferrer"
          className="github-profile-link"
        >
          GitHub ↗
        </a>
      </div>

      <div className="github-calendar">
        <GitHubCalendar
          username="kabyamishra"
          colorScheme="dark"
          blockSize={12}
          blockMargin={4}
          fontSize={12}
          theme={{
            dark: [
              "#161b22",
              "#0e4429",
              "#006d32",
              "#26a641",
              "#39d353",
            ],
          }}
          labels={{
            totalCount: "{{count}} contributions in the last year",
          }}
        />
      </div>

      <div className="heatmap-footer">
        <span>Less</span>
        <div className="heat-legend">
          {["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"].map(
            (color) => (
              <span
                key={color}
                className="heat-cell"
                style={{ backgroundColor: color }}
              />
            )
          )}
        </div>
        <span>More</span>
      </div>
    </section>
  );
}
