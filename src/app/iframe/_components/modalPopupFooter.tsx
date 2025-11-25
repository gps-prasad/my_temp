'use client'

import styles from '../iframe.module.css'

const ModalPopupFooter = ({children}: {children: React.ReactNode}) => {
    return (
        <div className={styles.iframeModalFooter}>
            {children}
        </div>
    );
};

export default ModalPopupFooter;