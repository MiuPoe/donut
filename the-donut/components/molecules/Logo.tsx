import styles from "./Logo.module.css";

interface LogoProps {
  className?: string;
  theme?: "dark" | "light" | "white";
}

export function Logo({ className = "", theme = "dark" }: LogoProps) {
  return (
    <div className={`${styles.logo} ${styles[theme]} ${className}`}>
      <div className={styles.icon}>
        <div className={styles.iconInner} />
      </div>
      <div className={styles.text}>
        <span className={styles.title}>The Donut</span>
        <span className={styles.subtitle}>FACTORY</span>
      </div>
    </div>
  );
}