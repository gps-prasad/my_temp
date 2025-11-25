import React, { useRef, useState } from 'react';
import Editor from "@monaco-editor/react";
import { Button, Typography } from '@mui/material';

import styles from './formc.module.css'; // Import the CSS Module

export default function CodeEditor() {
  const [code, setCode] = useState(`console.log("Hello, Monaco!");`);
  const [output, setOutput] = useState<string[]>(['']);
  const outputRef = useRef<string[]>(['']); // This ref isn't strictly necessary if output state is used directly for rendering

  const onChange = (value: string | undefined) => {
    if (!value) setCode('');
    else setCode(value);
  };

  const runCode = () => {
    try {
      let logs: any[] = [];
      // Override console.log inside the eval context
      const consoleLog = (...args: any[]) => {
        logs.push(args.join(' '));
      };
      // Use Function constructor for better sandboxing than eval
      const func = new Function('console', code);
      func({ log: consoleLog });

      setOutput(logs);
      outputRef.current = logs; // Update ref for consistency, though state is primary
    } catch (err: any) { // Catch as any to handle various error types
      setOutput([err.toString()]);
    }
  };

  return (
    <>
      <div className={styles.fieldEditorContainer}>
        <Editor
          height="150px"
          width="100%"
          language="javascript"
          theme="vs-light"
          value={code}
          onChange={onChange}
          options={{
            inlineSuggest: true,
            fontSize: "14px",
            formatOnType: true,
            autoClosingBrackets: true,
            minimap: { scale: 10 }
          }}
        />
        <Button size='small' className={styles.fieldRunButton} variant='outlined' onClick={runCode}>
          Run
        </Button>
      </div>

      <Typography variant='caption' className={styles.fieldOutputLabel}>Output :</Typography>

      <div className={styles.fieldOutputContainer}>
        <div className={styles.fieldOutputContent}>
          {output.map((out, index) => (
            <span key={index} className={styles.fieldOutputLine}>{out}</span>
          ))}
        </div>
        <Button size='small' className={styles.fieldClearButton} variant='outlined' onClick={() => setOutput([''])}>
          Clear
        </Button>
      </div>
    </>
  );
}
