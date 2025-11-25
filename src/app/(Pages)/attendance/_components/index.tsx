'use client'
import CustomBreadcrumbs from "@/app/components/breadcrumbs";
import { Content } from "./contentHeader";
import styles from '@/app/(Pages)/List/[recordId]/_components/record.module.css';
import AttendanceGrid from "./attendanceGrid";
import { useEffect, useState } from "react";

export default function Index() {
    const [stickyDays,setStickyDays] = useState(2);
    const [stickyContainers,setStickyContainers] = useState([2,7]);
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < 1400) {
                setStickyContainers([2,4]);
                if (stickyDays > 4) {
                    setStickyDays(4);
                }
            }
            else {
                setStickyContainers([2,7]);
            }
        }
        window.addEventListener('resize', handleResize);
        handleResize();

        return () => window.removeEventListener('resize', handleResize);
      }, []);
    return (
        <div className="flex-1 flex flex-col h-[100%]">
            <CustomBreadcrumbs classNames={styles.breadcrumbs} />
            <Content stickyDays={stickyDays} setStickyDays={setStickyDays} stickyContainers={stickyContainers}/>
            <div className="flex-1 flex flex-col px-[24px] pt-[12px] mb-[12px] overflow-auto" style={{scrollbarWidth:'none'}}>
                <AttendanceGrid stickyDays={stickyDays} setStickyDays={setStickyDays}/>
            </div>
        </div>
    )
}
