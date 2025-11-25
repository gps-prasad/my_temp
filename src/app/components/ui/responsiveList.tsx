'use client'

import React, {
  useEffect,
  useRef,
  useState,
  ReactElement,
  Children,
  cloneElement,
} from 'react'
import { Button, Menu, MenuItem } from '@mui/material'
import styles from './ui.module.css' // Import the CSS Module

interface ResponsiveListProps {
  children: ReactElement[]
}

const ResponsiveList = ({ children }: ResponsiveListProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)

  const [visibleCount, setVisibleCount] = useState(children.length)

  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null)
  const menuOpen = Boolean(menuAnchorEl)

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMenuAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setMenuAnchorEl(null)
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver(() => {
      handleResize()
    })

    observer.observe(container)
    handleResize()

    return () => {
      observer.disconnect()
    }
  }, [children])

  const handleResize = () => {
    const container = containerRef.current
    const measure = measureRef.current
    if (!container || !measure) return

    const childElements = Array.from(measure.children)
    const containerWidth = container.offsetWidth
    const dropdownWidth = 80 // Estimate for "More" button

    let totalWidth = 0
    let fitCount = children.length

    for (let i = 0; i < childElements.length; i++) {
      const child = childElements[i] as HTMLElement
      totalWidth += child.offsetWidth + 8

      if (totalWidth + dropdownWidth > containerWidth) {
        fitCount = i
        break
      }
    }

    setVisibleCount(fitCount)
  }

  const visibleChildren = children.slice(0, visibleCount)
  const overflowChildren = children.slice(visibleCount)

  return (
    <div className={styles.respContainerWrapper}>
      {/* Hidden measuring container */}
      <div className={styles.respMeasureContainer} ref={measureRef}>
        {Children.map(children, (child, index) => (
          <div key={`measure-${index}`} className={styles.respMeasureItem}>{cloneElement(child)}</div>
        ))}
      </div>

      {/* Visible container */}
      <div className={styles.respVisibleContainer} ref={containerRef}>
        {visibleChildren.map((child, index) => (
          <div key={`visible-${index}`} className={styles.respVisibleItem}>
            {child}
          </div>
        ))}

        {overflowChildren.length > 0 && (
          <>
            <Button
              variant="outlined"
              size='small'
              onClick={handleMenuOpen}
              aria-controls={menuOpen ? 'responsive-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={menuOpen ? 'true' : undefined}
            >
              More ▾
            </Button>
            <Menu
              id="responsive-menu"
              sx={{'& .MuiList-padding':{padding:'8px',width:'100%'}}} // MUI's sx prop handles this specific style directly
              anchorEl={menuAnchorEl}
              open={menuOpen}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              {overflowChildren.map((child, index) => (
                <MenuItem key={`overflow-${index}`} className={styles.respOverflowMenuItem} disableGutters>
                  {child}
                </MenuItem>
              ))}
            </Menu>
          </>
        )}
      </div>
    </div>
  )
}

export default ResponsiveList
