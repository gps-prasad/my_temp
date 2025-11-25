import React from 'react'
import Sections from './sections'
import QuestionsFormComponent from './questionsFormComponent'
// import styles from './questionarySections.module.css'
import styles from './combinedquestionary.module.css';

function QestionarySections({
  activeSectionIndex,
  setActiveSectionIndex,
  sections,
  setSections
}: {
  activeSectionIndex: number,
  setActiveSectionIndex: any,
  sections: any,
  setSections: any
}) {
  return (
    <div className={styles.sectionContainer}>
      <div className={styles.sectionSidebar + " scrollbar-hide"}>
        <Sections
          activeSectionIndex={activeSectionIndex}
          setActiveSectionIndex={setActiveSectionIndex}
          sections={sections}
          setSections={setSections}
        />
      </div>
      <div className={styles.sectionMain + " scrollbar-hide"}>
        <div className={styles.sectionInnerMain + " scrollbar-hide"}>
          <QuestionsFormComponent
            activeSectionIndex={activeSectionIndex}
            setSections={setSections}
            sections={sections}
          />
        </div>
      </div>
    </div>
  )
}

export default QestionarySections