import React, { useEffect, useRef, useState } from 'react';
import Editor from "@monaco-editor/react";
import { Button, Typography } from '@mui/material';
import styles from './formc.module.css'; // Import the CSS Module

export default function CodeField({...props}:{placeholder:string,error:boolean,value:string | undefined,onChange:(value:string | undefined)=>void,containerWidth?: number}) {
  const {placeholder,error,value,onChange,containerWidth} = props
  const [code, setCode] = useState(value || "");
  const editorRef = useRef<any>(null);
  const [reRender,setRerender] = useState(false)

  const handleEditorDidMount = (editor:any, monaco:any) => {
    editorRef.current = editor;
  };

  useEffect(() => {
    if (editorRef.current) {
      console.log(editorRef.current)
      editorRef.current?.layout(); // Triggers re-layout on width change
      setRerender(prev => !prev)
    }
  }, [containerWidth]); // Trigger layout when containerWidth changes

  useEffect(() => {
    setCode(value || "");
  }, [value]);

  useEffect(() => {
    const debounceCode = setTimeout(() => {
      onChange(code);
    }, 500);
    return () => clearTimeout(debounceCode);
  }, [code]);

  const handleChange = (value:string | undefined) => {
    if (!value) setCode('');
    else setCode(value);
  };
  return (
    <>
      <div className={styles.fieldBaseContainer}>
        <Editor
          height="100%"
          width="100%"
          language="javascript"
          theme="vs-light"
          value={code}
          onChange={handleChange}
          onMount={handleEditorDidMount}
          options={{
            inlineSuggest: true,
            fontSize: "14px",
            formatOnType: true,
            autoClosingBrackets: true,
            minimap: { scale: 10 }
          }}
        />
      </div>
    </>
  );
}
