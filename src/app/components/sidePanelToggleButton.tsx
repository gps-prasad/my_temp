import React, { useEffect, useRef } from 'react';
import { Box, toggleButtonClasses, useTheme } from '@mui/material';
import styles from './component11.module.css';


type SidePanelToggleButtonProps = {
  isOpen: boolean;
  handleClick: () => void;
  toggleButtonStyles: React.CSSProperties;
  indicatorBarStyles: React.CSSProperties;
  toggleButtonClassNames?: string;
  onResize?: (newWidth: number) => void;
  minWidth?: number;
  maxWidth?: number;
};

export default function SidePanelToggleButton({
  isOpen,
  handleClick,
  toggleButtonStyles,
  indicatorBarStyles,
  toggleButtonClassNames,
  onResize,
  minWidth = 200,
  maxWidth = 600,
}: SidePanelToggleButtonProps) {
  const theme = useTheme();
  const isResizing = useRef(false);

  // Combine module classes with any additional class names
  const combinedToggleButtonClass = `${styles.panelToggleButton} ${toggleButtonClassNames || ''}`.trim();

  useEffect(() => {
    if (typeof onResize === 'function') {
      const handleMouseMove = (e: MouseEvent) => {
        if (isResizing.current) {
          const newWidth = e.clientX;
          if (newWidth > minWidth && newWidth < maxWidth) {
            onResize(newWidth);
          }
        }
      };

      const handleMouseUp = () => {
        isResizing.current = false;
        document.body.style.cursor = 'default';
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [minWidth, maxWidth, onResize]);

  return (
    <React.Fragment>
      <div
        role="button"
        aria-label="Toggle side panel"
        onClick={handleClick}
        onMouseDown={() => {
          if (typeof onResize === 'function') {
            isResizing.current = true;
            document.body.style.cursor = 'col-resize';
          }
        }}
        className={combinedToggleButtonClass}
        style={{
          borderColor: isOpen
            ? theme.palette.borderColor // Assuming theme.palette.borderColor exists
            : theme.palette.primary.light,
          ...toggleButtonStyles,
        }}
      >
        <div className={styles.panelInnerBarsContainer}>
          {[0, 1].map((i) => (
            <div
              key={i}
              className={styles.panelInnerBar}
              style={{ backgroundColor: theme.palette.primary.main }}
            />
          ))}
        </div>
      </div>

      {!isOpen && (
        <Box
          style={{ ...indicatorBarStyles }}
          sx={{ backgroundColor: theme.palette.primary.light }}
          className={styles.panelIndicatorBar}
        />
      )}
    </React.Fragment>
  );
}