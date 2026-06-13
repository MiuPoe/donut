import { Sparkles } from "lucide-react";
import styles from "./SpecialTag.module.css";

export function SpecialTag() {
  return (
    <div className={styles.tag}>
      <Sparkles size={12} />
      <span>Special Customer Custom Request</span>
    </div>
  );
}