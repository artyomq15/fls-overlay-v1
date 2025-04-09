import clsx from "clsx";
import styles from "./MapPicked.module.scss";

export function MapPicked({
  mapName,
  mapImage,
  locationName,
  locationImage,
}: {
  mapName: string;
  mapImage: string;
  locationName: string;
  locationImage: string;
}) {
  return (
    <div className={styles.container}>
      <div className={clsx(styles.card, styles.mapName)}>{mapName}</div>

      <img src={mapImage} className={styles.mapImage}></img>

      <div className={clsx(styles.card, styles.location)}>
        <span>{locationName}</span>
        <img src={locationImage} className={styles.locationImage}></img>
      </div>
    </div>
  );
}
