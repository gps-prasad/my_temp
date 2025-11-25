'use client';

import React from 'react';
import Tooltip, { TooltipProps } from '@mui/material/Tooltip';
import { styled } from '@mui/material/styles';

const ConnectTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip
    {...props}
    arrow
    PopperProps={{
      modifiers: [
        {
          name: 'offset',
          options: {
            offset: [0, -6],
          },
        },
        {
          name: 'offsetByPercentage',
          enabled: true,
          phase: 'main',
          fn({ state }) {
            const placement = state.placement;
            const tooltipWidth = state.rects.popper.width;
            const tooltipHeight = state.rects.popper.height;

            if (placement.startsWith('top') || placement.startsWith('bottom')) {
              const shiftX = tooltipWidth * 0.3;
        
              if (state.modifiersData.popperOffsets) {
                state.modifiersData.popperOffsets.x += shiftX;
              }
            }
            if (placement.startsWith('left') || placement.startsWith('right')) {
              const shiftY = tooltipHeight * 0.3;
        
              if (state.modifiersData.popperOffsets) {
                state.modifiersData.popperOffsets.y += shiftY;
              }
            }
          },
        },
      ],
      className: 'custom-tooltip-popper', // You can style this via global or module CSS if needed
    }}
    classes={{ popper: className }}
  />
))(({ theme }) => ({
  [`& .MuiTooltip-tooltip`]: {
    backgroundColor: 'white',
    color: 'black',
    border: `1px solid ${theme.palette.primary.light}`,
  },
  [`& .MuiTooltip-arrow`]: {
    '&::before': {
      backgroundColor: 'white',
      border: `1px solid ${theme.palette.primary.light}`,
    },
  },
}));

export default ConnectTooltip;
