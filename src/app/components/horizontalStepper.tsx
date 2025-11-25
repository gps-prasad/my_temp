import React from "react";
import styles from '@/app/styles/horizontalstepper.module.css'

type Step = {
  id: string;
  label: string;
  sublabel: string;
  progress: "none" | "partial" | "done";
};

type StepperProps = {
  stepperConfig: Step[];
  currentStep: string;
};

const steps = {
  "stepperConfig":[
    { id: "step1", label: "Not started", progress: "none", sublabel: "Complete" },
    { id: "step2", label: "Active", progress: "partial", sublabel: "Complete" },
    { id: "step3", label: "In progress", progress: "partial", sublabel: "In progress" },
    { id: "step4", label: "Complete", progress: "done", sublabel: "Optional" }
  ],
  "currentStep": "step2"
};

const HorizontalStepper: React.FC = () => {
  const [selected,setSelected] = React.useState<number>(steps.stepperConfig.findIndex(step => step.id === steps.currentStep));
  const currentIndex = steps.stepperConfig.findIndex(step => step.id === steps.currentStep);

  const onClick = (step: string) => {
    setSelected(steps.stepperConfig.findIndex(s => s.id === step));
  }

  return (
    <div className={styles.stepperWrapper}>
      <div className={styles.stepper}>
        {steps.stepperConfig.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isActive = index === currentIndex;
          const isSelected = index === selected;

          const getCircleContent = () => {
            if (isCompleted) {
              return <div
              className={`${styles.circle} ${isSelected ? styles.selected :  styles.done}`}
            >
              ✔
            </div>
            }

            return (
              <div
                className={`${styles.circle} ${isSelected ? styles.selected : isActive ? styles.partial : styles.none}`}
              >
                {index + 1}
              </div>
            );
          };

          return (
            <div key={step.id} className={styles.step}>
              {index !== 0 && (
                <div className={styles.connector} />
              )}
              <div className={styles.circleWrapper} onClick={() => onClick(step.id)}>
                {getCircleContent()}
              </div>
              <div className={styles.label}>
                <p className={`${styles.labelText} ${isCompleted ? styles.label_done : isActive ? styles.label_partial : styles.label_none} ${isSelected ? styles.labelText_selected : ''}`}>{step.label}</p>
                <p className={`${styles.subLabelText} ${isCompleted ? styles.label_done : isActive ? styles.label_partial : styles.label_none}`}>{step.sublabel}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HorizontalStepper;
