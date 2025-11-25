"use client"
import React, { useEffect, useRef, useState } from 'react';
import SchoolIcon from '@mui/icons-material/School';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import Link from 'next/link';
import { useTransition } from "react";
import { Alert, Snackbar, Tooltip } from '@mui/material';
import { usePathname, useRouter as useRouterNavigation } from 'next/navigation';
import Languages from './languages';
import { useTheme } from '@mui/material/styles';
import ThemesButton from './themesButton';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HomeIcon from '@mui/icons-material/Home';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import ArticleIcon from '@mui/icons-material/Article';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';

import styles from './component11.module.css'; // Make sure this path is correct, e.g., './Header.module.css' if component11.module.css was renamed.

// Removed the 'gradientStyle' constant as its static properties are moved to CSS,
// and its background was already being overridden by theme.palette.gradientNav.

const navMain = [
  {
    title: "Dashboard",
    url: "#",
    icon: DashboardIcon,
  },
  {
    title: "Home",
    url: "/Home",
    icon: HomeIcon,
  },
  {
    title: "List",
    url: "/List",
    icon: FormatListBulletedIcon,
  },
  {
    title: "Playbook",
    url: "/Playbook",
    icon: ArticleIcon,
  },
  {
    title: "Question paper",
    url: "/questionary",
    icon: QuestionAnswerIcon,
  },
  {
    title: "TimeTable",
    url: "/timeTable",
    icon: CalendarMonthIcon,
  },
  {
    title: "formBuilder",
    url: "/formBuilder",
    icon: FormatAlignJustifyIcon,
  },
]

export default function Header({ children }: { children: React.ReactNode }) {
  const [isPending, startTransition] = useTransition();
  const theme = useTheme();
  const [isSearchBarOpen, setIsSearchBarOpen] = useState<boolean>(false);
  const router = useRouterNavigation();
  const pathname = usePathname();
  const [activeNavItem, setActiveNavItem] = useState(pathname);

  const togglePage = (item: {
    title: string,
    url: string,
    icon: any,
  }) => {
    setActiveNavItem(() => item.url)
    router.push(item.url);
  }

  useEffect(() => {
    setActiveNavItem(() => '/' + pathname.split('/')[1])
  }, [pathname])

  return (
    <div className={`${styles.headMinHScreen} ${styles.headMaxHScreen} ${styles.headFlexCol} ${styles.headRelative}`}>
      <header className={`${styles.headHeader}`}>
        {/* <div className="flex sticky top-0 left-0 right-0">
            <Alert onClose={()=>{}} severity={'warning'} sx={{ width: "100%",height:'100%'}}>
                Storing context at the route level in Next.js can be achieved using a few different approaches, each with its own trade-offs. Here's a breakdown of common methods and best practices:Storing context at the route level in Next.js can be achieved using a few different approaches, each with its own trade-offs. Here's a breakdown of common methods and best practices:
            </Alert>
        </div> */}
        <div className={`${styles.headFlex} ${styles.headJustifyBetween} ${styles.headBgBlack} ${styles.headWFull} ${styles.headItemsCenter} ${styles.headGap2} ${styles.headH12}`}>
          <div className={`${styles.headFlex} ${styles.headWFull} ${styles.headItemsCenter} ${styles.headGap2} ${styles.headPx4} ${styles.headShadow}`}>
            <div className={`${styles.headFlex} ${styles.headFlexRow} ${styles.headW100} ${styles.headJustifyBetween} ${styles.headPx3} ${styles.headPy1} ${styles.headH12}`}>
              <div className={`${styles.headFlex} ${styles.headFlexRow} ${styles.headSpaceX2} ${styles.headItemsCenter}`}>
                <div className={styles.headTextMdPrimary}><SchoolIcon /></div>
                <h1 className={styles.headFontBold}>ABC Public School Gochibouli</h1>
              </div>
              <div className={`${styles.headFlex} ${styles.headItemsCenter} ${styles.headSpaceX2}`}>
                <div style={{ backgroundColor: theme.palette.common.white }} className={`${styles.headFlex} ${styles.headItemsCenter} ${styles.headP1} ${styles.headRoundedFull} ${styles.headTextBlack} ${styles.headCursorPointer}`}>
                  <input className={`${styles.headTransitionMaxWidth} ${styles.headDuration500} ${styles.headEaseInOut} ${isSearchBarOpen ? styles.headWFullOpen : styles.headW0Hidden} ${styles.headPx2} ${styles.headBorder0} ${styles.headOutline0} ${styles.headPy1Input} ${styles.headH5} ${styles.headBackgroundPrimary}`} placeholder='Search' />
                  <SearchIcon onClick={() => setIsSearchBarOpen(!isSearchBarOpen)} />
                </div>
                <Languages />
                <ThemesButton />
                <div className={`${styles.headP1} ${styles.headRoundedFull} ${styles.headCursorPointer} ${styles.headBgMdPrimaryContainer}`}><NotificationsIcon /></div>
                <Link href='/Home' className={`${styles.headP1} ${styles.headRoundedFull} ${styles.headCursorPointer} ${styles.headBgMdPrimaryContainer}`}><AccountCircleIcon /></Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className={`${styles.headFlex1} ${styles.headMinHFull} ${styles.headHFull} ${styles.headFlex} ${styles.headFlexRow} ${styles.headPt0} ${styles.headOverflowAuto} ${styles.headScrollbarHide}`}>
        <div className={styles.headBottom0}>
          {/* Apply the new CSS module class for width/height, keep background inline as it's theme-dependent */}
          <div className={`${styles.headHideOnIframe} ${styles.headNavSidebar}`} style={{ background: theme.palette.gradientNav }}>
            <ul className={`${styles.headP2} ${styles.headSpaceY2_5}`}>
              {navMain.map((item) => (
                <li key={item.title} className={styles.headGroup}>
                  <Tooltip title={item.title} placement="right">
                    <button onClick={() => startTransition(() => togglePage(item))} className={`${styles.headFlex} ${styles.headItemsCenter} ${styles.headWFullButton} ${styles.headP5px} ${styles.headHoverBgBlack} ${styles.headRoundedFullButton} ${styles.headTransition} ${activeNavItem === item.url ? styles.headBgBlackBorder : styles.headBorderTransparent}`}>
                      {item.icon && <item.icon sx={{ color: "white" }} />}
                    </button>
                  </Tooltip>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={`${styles.headFlex1} ${styles.headMaxH100} ${styles.headMinH100} ${styles.headFlexCol} ${styles.headOverflowScroll} ${styles.headScrollbarHide}`}>
          {children}
        </div>
      </div>
    </div>
  )
}