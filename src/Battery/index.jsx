import styles from "./battery.module.css";


function fillingBattery(level, backgroundColor) {
  const bars = [];
  for (let i = 0; i < (level); i=i+5) {
    bars.push(
        <div  key={i} className={styles.bar} style={{ height: "8%" , backgroundColor: `${backgroundColor}` }} className={styles.bar}></div>,    );
  }
  return bars;
}

export function Battery({ level, low, critical }) {
    // Bloco de cores
 const COLORS = {
    critical: "#ef4444",
    low: "#eab308",
    normal: "#22c55e",
    full: "#3b82f6"
  };

 let bgColor= level < critical ? COLORS.critical : level < low ? COLORS.low : COLORS.normal;

 if (level === 100) {
    bgColor = COLORS.full;
  }
  return (
    <div className={styles.battery}>
      {/* Preenchimento da bateria */}
      <div className={styles.level} style= {{height: `${level}%`}}>
        {/* Desenhando um retângulo para representar o nível da bateria */}

        {fillingBattery(level, bgColor)}
      </div>
    </div>
  );
}
