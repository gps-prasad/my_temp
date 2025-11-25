import styles from './landingPage/landingPage.module.css'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SearchIcon from '@mui/icons-material/Search';

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className={styles.container}>

    {/* Top Navbar */}
    <div className={styles.topNavbar}>  
    <header className={styles.navbar}>
      <div className={styles.logoContainer}>
        <span className={styles.logo}>LOGO</span>
      </div>
      <div className={styles.navbarCenter}>
      <div className={styles.searchBar}>
          <input
          type="text"
          placeholder="Search"
          className={styles.searchInput}
          />
          <SearchIcon className={styles.searchIcon} />
      </div>
      </div>
      <div className={styles.navbarRight}>
        <a href="myRequests" className={styles.navLink}>My Requests</a>
        <a href="#" className={styles.navLink}>My Favorites</a>
        <AccountCircleIcon className={styles.accountIcon} />
      </div>
    </header>
    {/* Support Link */}
    <div className={styles.supportLinkBar}>
        <a href="#" className={styles.supportLink}>Get support</a>
      </div>
    </div>

    {/* Main Content */}
    <div className={styles.mainContent}>
    {children}
    </div>

{/* Footer */}
    <footer className={styles.footer}>
    <div className={styles.footerGrid}>
      {/* Left - Logo and Description */}
      <div className="md:col-span-2 space-y-4">
        <div className={styles.footerLogo}>Connect</div>
        <p className={styles.footerDesc}>Hassle-free blogging platform that developers and teams love.</p>
        <div className={styles.footerStatus}>
          ✅ All systems operational
        </div>
      </div>

      {/* Middle Columns */}
      <div>
        <h3 className={styles.footerSectionTitle}>Product</h3>
        <ul className="space-y-1">
          <li className={styles.footerListItemNew}>Headless CMS <span className={styles.footerListNewBadge}>New</span></li>
          <li><a href="#" className={styles.footerListItem}>Pricing</a></li>
          <li><a href="#" className={styles.footerListItem}>GraphQL APIs</a></li>
        </ul>
      </div>

      <div>
        <h3 className={styles.footerSectionTitle}>Explore</h3>
        <ul className="space-y-1">
          <li><a href="#" className={styles.footerListItem}>My feed</a></li>
          <li><a href="#" className={styles.footerListItem}>Case studies</a></li>
          <li><a href="#" className={styles.footerListItem}>Hashnode AI</a></li>
        </ul>
      </div>

      <div>
        <h3 className={styles.footerSectionTitle}>Company</h3>
        <ul className="space-y-1">
          <li><a href="#" className={styles.footerListItem}>About</a></li>
          <li><a href="#" className={styles.footerListItem}>Careers</a></li>
          <li><a href="#" className={styles.footerListItem}>Media Kit</a></li>
        </ul>
      </div>
    </div>

{/* Bottom Bar */}
  <div className={styles.footerBottomBar}>
  <div className={styles.footerBottomLogo}>
  <span className={styles.footerBottomLogo}>COMPANY LOGO</span>
  </div>
  <div className={styles.footerBottomLinks}>
  <a href="#" className={styles.footerBottomText}>Terms and Conditions</a>
  <a href="#" className={styles.footerBottomText}>Privacy Statement</a>
  <div className={styles.footerBottomSocial}>
    <TwitterIcon sx={{ color: '#fff' }} />
    <FacebookIcon sx={{ color: '#fff' }} />
    <LinkedInIcon sx={{ color: '#fff' }} />
  </div>
  <span className={styles.footerBottomText}>©2025 TheConnect. All rights reserved.</span>
  </div>
  </div>
  </footer>

  </div>
  );
}
