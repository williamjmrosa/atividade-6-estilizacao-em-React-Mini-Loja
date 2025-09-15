import styles from './SkeletonCard.module.css';

export default function SkeletonCard() {
    return (
        <div className={styles.skeletonCard}>
            <div className={`${styles.skeleton} ${styles.skeletonImage}`}></div>
            <div className={styles.productInfo}>
                <div className={`${styles.skeleton} ${styles.skeletonTitle}`}></div>
                <div className={`${styles.skeleton} ${styles.skeletonDescription}`}></div>
                <div className={`${styles.skeleton} ${styles.skeletonPrice}`}></div>
                <div className={`${styles.skeleton} ${styles.skeletonButton}`}></div>
            </div>
        </div>
    );
}