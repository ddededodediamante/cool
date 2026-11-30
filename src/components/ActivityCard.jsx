import { useApp } from "../main";
import "./ActivityCard.css";

function getActivityImage(activity, size = "large") {
  const asset = activity.assets?.[`${size}_image`];

  if (!asset) return "/icons/unknown.png";

  if (asset.startsWith("mp:external/")) {
    return `https://media.discordapp.net/external/${asset.slice(12)}`;
  }

  if (asset.startsWith("mp:")) {
    return "/icons/unknown.png";
  }

  return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${asset}.png`;
}

/** @param {React.MouseEvent<HTMLImageElement, MouseEvent>} e */
function spinOnClick(e) {
  const target = e.currentTarget;
  if (!target || target.classList.contains("spin")) return;

  target.classList.add("spin");
  setTimeout(() => {
    target.classList.remove("spin");
  }, 2000);
}

export default function ActivityCard() {
  const data = useApp()?.data;

  if (!data || data?.success === false)
    return (
      <div className="activity-card">
        <div className="username">
          <img
            src="/icons/ddededodediamante.png"
            className="pfp"
            onClick={spinOnClick}
          />
          <div className="activity-text">
            <h2>ddededodediamante</h2>
            <p>{data?.success !== false ? "Loading..." : "Failed to load"}</p>
          </div>
        </div>
      </div>
    );

  return (
    <div className="activity-card">
      <div className="username">
        <img
          src="/icons/ddededodediamante.png"
          className="pfp"
          onClick={spinOnClick}
        />
        <div className="activity-text">
          <h2>{data.discord_user.username}</h2>
          {data.discord_status !== "offline" && <p>Currently online</p>}
        </div>
      </div>
      {data.activities
        .filter((i) => i.id !== "custom")
        .map((i) => (
          <div className="activity-info">
            <img src={getActivityImage(i)} />
            <div className="activity-text">
              <h3>{i.name ?? "Doing something"}</h3>
              {i.details && <p>{i.details}</p>}
              {i.state && <p>{i.state}</p>}
            </div>
          </div>
        ))}
    </div>
  );
}
