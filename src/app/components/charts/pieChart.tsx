import * as React from 'react';
import { Button, Card, CardActions, CardContent, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material';
import { PieChart } from '@mui/x-charts';
import styles from './barpie.module.css'; 

interface MUI_PieChart {
  data: any
}

const desktopOS = [
  {
    label: 'Windows',
    value: 72.72,
  },
  {
    label: 'OS X',
    value: 16.38,
  },
  {
    label: 'Linux',
    value: 3.83,
  },
  {
    label: 'Chrome OS',
    value: 2.42,
  },
  {
    label: 'Other',
    value: 4.65,
  },
];

const valueFormatter = (item: { value: number }) => `${item.value}%`;

const data = {
  data: desktopOS,
  valueFormatter,
};

export default function PieChartComponent() {
  return (
    <>
      <Card sx={{ minWidth: 275 }} className={styles.pieCard}>
        <div className={styles.pieHeaderContainer}>
          <div className={styles.pieHeaderTextContainer}>
            <p className={styles.pieTitle}>Area Chart - Interactive</p>
            <p className={styles.pieSubtitle}>
              Showing total visitors for the last 3 months
            </p>
          </div>
          <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
            <InputLabel id="pie-select-small-label">Select</InputLabel>
            <Select
              labelId="pie-select-small-label"
              id="pie-select-small"
              value={10}
              label="Select"
              onChange={() => { }}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              <MenuItem value={10}>Ten</MenuItem>
              <MenuItem value={20}>Twenty</MenuItem>
              <MenuItem value={30}>Thirty</MenuItem>
            </Select>
          </FormControl>
        </div>
        <CardContent className={styles.pieCardContent}>
          <PieChart
            className={styles.pieChartMain}
            margin={{ top: 10, bottom: 10, left: 10, right: 10 }}
            series={[
              {
                ...data,
                innerRadius: 74,
                outerRadius: 100,
                paddingAngle: 5,
                cornerRadius: 5,
                startAngle: -3,
                endAngle: 360,
                cx: 150,
                cy: 150,
              }
            ]}
            slotProps={{
              legend: {
                hidden: true,
                direction: 'row',
                position: { vertical: 'bottom', horizontal: 'middle' },
                padding: 0,
              },
            }}
          />
        </CardContent>
      </Card>
    </>
  );
}
