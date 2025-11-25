import { Breadcrumbs, Link, Typography } from '@mui/material'
import React from 'react'
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useRouter } from 'next/navigation';

import HomeIcon from '@mui/icons-material/Home';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import TaskIcon from '@mui/icons-material/Task';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { useBreadcrumbs } from '../lib/contextProviders/breadcrumbContext';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';

import styles from './component11.module.css'; // Import the CSS Module

const getIcon = (segment: string) => {
  switch (segment.toLowerCase()) {
    case 'home': return <HomeIcon sx={{ mr: 1 }} fontSize="inherit" />;
    case 'list': return <FormatListBulletedIcon sx={{ mr: 1 }} fontSize="inherit" />;
    case 'playbook': return <TaskIcon sx={{ mr: 1 }} fontSize="inherit" />;
    case 'dashboard': return <DashboardIcon sx={{ mr: 1 }} fontSize="inherit" />;
    case 'questionary': return <QuestionAnswerIcon sx={{ mr: 1 }} fontSize="inherit" />;
    case 'timetable': return <CalendarMonthIcon sx={{ mr: 1 }} fontSize="inherit" />
    case 'formbuilder': return <FormatAlignJustifyIcon sx={{ mr: 1 }} fontSize="inherit" /> /* Corrected 'formBuilder' to 'formbuilder' for consistency */

    default: return null;
  }
};

export default function CustomBreadcrumbs({ classNames }: { classNames?: string }) {
  const { history, truncateHistory } = useBreadcrumbs();
  const router = useRouter();

  const handleClick = (href: string, index: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    truncateHistory(index);
    router.push(href);
  };

  return (
    <div className={`${styles.crumbsContainer} ${classNames || ''}`}> {/* Apply CSS Module class and pass additional classNames */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
        {history.map((path, index) => {
          const segments = path.split('/').filter(Boolean);
          const label = segments[segments.length - 1];
          const href = path;
          const IconComponent = getIcon(label); // Renamed to avoid conflict with 'Icon' if it were a component

          const isLast = index === history.length - 1;

          return isLast ? (
            <Typography key={index} className={styles.crumbsLastItem}> {/* Apply last item class */}
              {IconComponent}
              {label.charAt(0).toLocaleUpperCase() + label.slice(1)}
            </Typography>
          ) : (
            <Link
              key={index}
              underline="hover"
              color="inherit"
              className={styles.crumbsLinkItem} // Apply link item class
              href={href}
              onClick={handleClick(href, index)}
            >
              {IconComponent}
              {label.charAt(0).toLocaleUpperCase() + label.slice(1)}
            </Link>
          );
        })}
      </Breadcrumbs>
    </div>
  );
}