'use client';

import React from 'react';
import { Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import styles from '@/app/styles/recordHeader.module.css';
export default function ExamDetails() {
  const router = useRouter();

  const onSubmit = (data: any) => {
    console.log('Form submitted:', data);
    const form = document.getElementById('details-form') as HTMLFormElement;
    console.log(form);
    form?.requestSubmit();
  };

  return (
    <div className={styles.header}>
      <div className={styles.inner}>
        <div>
          <div className={styles.topRow}>
            <h1 className={styles.title}>Pre-final year end exam Examination</h1>
            <div className={styles.actions}>
              <Button size="small" variant="outlined">Publish</Button>
              <Button onClick={() => router.push('/questionary/preview')} size="small" variant="outlined">Preview</Button>
              <Button onClick={onSubmit} size="small" variant="contained">Save</Button>
            </div>
          </div>
        </div>
        <div className={styles.infoRow}>
          <p className={styles.infoText}>Class <span className={styles.infoSpan}>8th</span></p>
          <p className={styles.infoText}>Section <span className={styles.infoSpan}>B</span></p>
          <p className={styles.infoText}>Subject <span className={styles.infoSpan}>Biology</span></p>
          <p className={styles.infoText}>Chapter <span className={styles.infoSpan}>Photosynthesis</span></p>
          <p className={styles.infoText}>Marks <span className={styles.infoSpan}>60</span></p>
          <p className={styles.infoText}>Allocated time <span className={styles.infoSpan}>40 min</span></p>
          <p className={styles.infoText}>Test type <span className={styles.infoSpan}>weekly test</span></p>
        </div>
      </div>
    </div>
  );
}