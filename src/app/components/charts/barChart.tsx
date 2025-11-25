import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { Card, CardContent, FormControl, InputLabel, MenuItem, Select, } from '@mui/material';
import styles from './barpie.module.css'; ;
export default function BarChartComponent() {
  return (
    <>
      <Card sx={{ minWidth: 275 }} className={styles.barChartCard}>
        <div className={styles.barChartHeader}>
          <div className={styles.barChartTitleContainer}>
            <p className={styles.barChartTitle}>Area Chart - Interactive</p>
            <p className={styles.barChartSubtitle}>
              Showing total visitors for the last 3 months
            </p>
          </div>
          <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
            <InputLabel id="bar-chart-select-label">Select</InputLabel>
            <Select
              labelId="bar-chart-select-label"
              id="bar-chart-select"
              value={10}
              label="Select"
              onChange={()=>{}}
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
        <CardContent className={styles.barChartContent}>
          <BarChart
            className={styles.barChartDisplay}
            height={300}
            xAxis={[
              {
                id: 'barCategories',
                data: ['bar A', 'bar B', 'bar C','bar D', 'bar E', 'bar F'],
                scaleType: 'band',
              },
            ]}
            series={[
              {
                data: [2, 5, 3, 2, 5, 3],
              },
            ]}
          />
        </CardContent>
      </Card>
    </>
  );
}
