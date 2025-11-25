'use client'
import styles from "./landingPage.module.css";
import FavoriteIcon from '@mui/icons-material/Favorite';

export default function Home() {
  return (
        <div className={styles.sectionsGrid}>
        {/* Quick Links */}
        <section className={styles.quickLinksSection}>
          <h2 className={styles.quickLinksTitle}>Quick links</h2>
          <span className={styles.quickLinksBadge}>New Admission</span>
        </section>

        {/* Active Items */}
        <section className={styles.activeItemsSection}>
          <h2 className={styles.activeItemsTitle}>My active items</h2>
          <div className={styles.activeItemsRow}>
            <span>Requests</span>
            <span className={styles.activeItemsBadge}>1</span>
          </div>
        </section>

                {/* Popular Topics */}
        <section className={styles.popularTopicsSection}>
          <h2 className={styles.popularTopicsTitle}>Popular topics</h2>
            <span className={styles.popularTopicsBadge}>New Academic year</span>
        </section>

        {/* Favorites */}
        <section className={styles.favoritesSection}>
          <h2 className={styles.favoritesTitle}>My favorites</h2>
          <div className={styles.favoritesContent}>
            <FavoriteIcon className={styles.favoritesIcon} />
            <p className={styles.favoritesText}>You haven't favorited anything yet</p>
          </div>
        </section>

      </div>
  );
}
