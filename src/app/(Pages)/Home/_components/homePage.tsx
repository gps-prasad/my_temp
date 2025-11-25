'use client';

import TimerIcon from '@mui/icons-material/Timer';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Button from '@mui/material/Button';
import { Card, IconButton, Stack } from "@mui/material";
import BarChart from '@/app/components/charts/barChart';
import PieChart from '@/app/components/charts/pieChart';
import { useTheme } from '@mui/material/styles';
import CustomTabsComponent from "../../../components/customTabsComponent";
import CustomBreadcrumbs from "../../../components/breadcrumbs";
import styles from './home.module.css';
import React from 'react';

const Attendance = () => {
  return (
    <div className={styles.attendanceGrid}>
      <div><BarChart /></div>
      <div className={styles.attendanceRight}>{/* Add content here */}</div>
    </div>
  );
};

const performanceTabs = [
  { name: "performance", label: "Performance", component: <Attendance /> },
  { name: "attendance", label: "Attendance", component: <div>Attendance Content</div> },
  { name: "settings", label: "Settings", component: <div>Settings Content</div> },
];

const Performance = () => {
  return (
    <>
      <div className={styles.performanceGrid}>
        <div className={styles.pieSection}><PieChart /></div>
        <div className={styles.barSection}><BarChart /></div>
      </div>
      <Card className={styles.card}>
        <CustomTabsComponent customTabs={performanceTabs} />
      </Card>
    </>
  );
};

const customTabs = [
  { name: "performance", label: "Performance", component: <Performance /> },
  { name: "attendance", label: "Attendance", component: <div>Attendance Content</div> },
  { name: "settings", label: "Settings", component: <div>Settings Content</div> },
];

const alerts = [
  { text: "Mathematics algebra pending to take action", color: styles.orangeText, icon: MenuBookIcon },
  { text: "Social science chapter 9 is planned tomorrow", color: styles.orangeText, icon: MenuBookIcon },
  { text: "Science submission is pending", color: styles.redText, icon: WarningAmberIcon },
  { text: "General study submission is pending", color: styles.redText, icon: WarningAmberIcon },
];

const assignments = [
  { text: "EVS sustainability poster presentation", color: styles.greenText, icon: TimerIcon },
  { text: "Science model tasks approaching due date", color: styles.blueText, icon: TimerIcon },
  { text: "Olympiad task submission approaching due date", color: styles.indigoText, icon: TimerIcon },
];

const announcements = [
  "Annual day celebration approaching",
  "Sports day registration is open",
  "Youth festival celebration",
];

export default function HomePage() {
  const theme = useTheme();

  // Set CSS variables on the root HTML element or a parent element
  // These variables will then be used in home.module.css
  React.useEffect(() => {
    // You could also apply these to the .container div directly for more scoped variables
    document.documentElement.style.setProperty('--theme-background-paper', theme.palette.background.paper);
    document.documentElement.style.setProperty('--theme-text-primary', theme.palette.text.primary);
    document.documentElement.style.setProperty('--theme-text-secondary', theme.palette.text.secondary);
  }, [theme]); // Re-run if theme changes

  return (
    <div className={styles.container}>
      <CustomBreadcrumbs />
      <div className={styles.content}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.mainHeading}>Hi Theresa!</h1>
            <p className={styles.subText}>
              "A top performer, a go-getter, enthusiastic creative learner, and persistent."
            </p>
          </div>
          <Card className={styles.wordCard}>
            <h2 className={styles.sectionTitle}>Word of the day</h2>
            <p className={styles.word}>Prudent</p>
            <p className={styles.wordMeaningText}>‘Avoiding unnecessary risks.’</p>
          </Card>
        </div>

        <Card className={styles.card}>
          <div className={styles.alertsGrid}>
            <div>
              <h2 className={styles.sectionTitle}>Things need your attention!</h2>
              <ul>
                {alerts.map((item, index) => (
                  <li key={index} className={`${styles.alertItem} ${item.color}`}>
                    <item.icon /> {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Assignments/Projects</h2>
              <ul>
                {assignments.map((item, index) => (
                  <li key={index} className={`${styles.alertItem} ${item.color}`}>
                    <item.icon /> {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Announcements</h2>
              <ul>
                {announcements.map((text, index) => (
                  <li key={index} className={`${styles.alertItem} ${styles.greenText}`}>
                    <ArrowUpwardIcon /> {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        <Card className={styles.card}>
          <div className={styles.sectionHeader}>
            <div>
              <h1 className={styles.mainHeading}>Theresa academic</h1>
              <p className={styles.timestamp}>Last refreshed 1m ago</p>
            </div>
            <Stack direction="row" className={styles.actions}>
              <Button variant="outlined">Edit</Button>
              <Button variant="contained">Share</Button>
              <IconButton size='small' color="primary"><MoreVertIcon /></IconButton>
            </Stack>
          </div>
          <CustomTabsComponent customTabs={customTabs} />
        </Card>
      </div>
    </div>
  );
}
