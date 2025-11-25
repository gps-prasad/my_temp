import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import styles from './component11.module.css'; // Import the CSS module

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

interface CustomTabsComponentProps {
  name: string,
  label: string,
  component: React.ReactNode
}

export function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={Number(value) !== Number(index)}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
      className={`${styles.tabsTabPanel} ${Number(value) !== Number(index) && styles.tabsTabPanelHidden}`}
    >
      {value === index && <Box className={styles.tabsTabPanelBox}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function CustomTabsComponent({ customTabs }: { customTabs: CustomTabsComponentProps[] }) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box className={styles.tabsContainer}>
      <Box className={styles.tabsHeader}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          {customTabs.map((tab, index) => {
            return (
              <Tab key={index} label={tab.label} className={styles.tabsTab} {...a11yProps(index)} />
            )
          })}
        </Tabs>
      </Box>
      {customTabs.map((tab, index) => {
        return (
          <CustomTabPanel key={index} value={value} index={index}>
            {tab.component}
          </CustomTabPanel>
        )
      })}
    </Box>
  );
}