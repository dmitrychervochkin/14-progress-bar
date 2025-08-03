import React from "react";
import styles from "./progressbar.module.scss";

type ProgressBarProps = {
    progress: number; // 0 - 100
    label?: string;
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
    progress,
    label,
}) => {
    const clamped = Math.min(100, Math.max(0, progress));

    return (
        <div className={styles.container}>
            {label && <div className={styles.label}>{label}</div>}
            <div className={styles.track}>
                <div className={styles.fill} style={{ width: `${clamped}%` }} />
            </div>
            <div className={styles.percent}>{clamped}%</div>
        </div>
    );
};
