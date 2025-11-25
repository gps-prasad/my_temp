'use client'
import { Box } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  LinkBubbleMenu,
  RichTextEditor,
  TableBubbleMenu,
  type RichTextEditorRef,
} from "mui-tiptap";
import EditorMenuControls from "./editorMenuControls";
import useExtensions from "./useExtensions";

type CustomRichTextEditorProps = {
  value: string;
  placeholder?: string,
  enableMenuBar? : boolean,
  rows?:number,
  onChange: (value: string) => void;
};

export default function CustomRichTextEditor({
  value,
  placeholder,
  enableMenuBar=true,
  rows=3,
  onChange,
}: CustomRichTextEditorProps) {
  const extensions = useExtensions({
    placeholder: placeholder ?? "Add your own content here...",
  });
  const rteRef = useRef<RichTextEditorRef>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);
  const [showMenuBar, setShowMenuBar] = useState(false);
  const [editorValue,setEditorValue] = useState(value);
  const debounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debouncedOnChange = useCallback((value: string) => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(() => {
      onChange(value);
    }, 500);
  }, [onChange]);


  useEffect(() => {
    const handleMoveOut = (event: FocusEvent) => {
      console.log('mouse leave')
      const nextFocused = event.relatedTarget as HTMLElement | null;
      const container = editorContainerRef.current;
      const isInsideEditor = container?.contains(nextFocused) ?? false;
      const isInMuiPortal = nextFocused?.closest('[role="presentation"]');
      const isPopover = nextFocused?.closest('.MuiPopover-root');

      // const isSafe = isInsideEditor || isInMuiPortal;

      console.log({ nextFocused, isInsideEditor, isInMuiPortal, isPopover });

      if (!isInMuiPortal && !isInsideEditor) {
        setShowMenuBar(false);
      }
    };

    const handleMoveIn = (event: FocusEvent) => {
      setShowMenuBar(true);
      console.log("Editor container is focused:", event.target);
    };

    const container = editorContainerRef.current;
    if (container) {
      container.addEventListener("mouseenter", handleMoveIn);
      container.addEventListener("mouseleave", handleMoveOut);
    }

    return () => {
      if (container) {
        container.removeEventListener("mouseenter", handleMoveIn);
        container.removeEventListener("mouseleave", handleMoveOut);
      }
    };
  }, []);


  useEffect(() => {
    const editor = rteRef.current?.editor;
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value, false);
    }
  }, [value]);
  
  // useEffect(() => {
  //   const handleMoveIn = (event: FocusEvent) => {
  //     setShowMenuBar(true);
  //     console.log("Editor container is focused:", event.target);
  //   };

  //   const handleEditorFocusOut = (event: FocusEvent) => {
  //     setShowMenuBar(false);
  //     console.log("Editor container is focused out:", event.target);
  //   };
  
  //   const container = editorContainerRef.current;
  //   if (container) {
  //     container.addEventListener("mouseenter", handleMoveIn);
  //     container.addEventListener("mouseleave", handleEditorFocusOut);
  //   }
  
  //   return () => {
  //     if (container) {
  //       container.removeEventListener("mouseenter", handleMoveIn);
  //       container.removeEventListener("mouseleave", handleEditorFocusOut);
  //     }
  //   };
  // }, []);

  return (
    <>
      <Box
        ref={editorContainerRef}
        sx={{
          "& .ProseMirror": {
            "& h1, & h2, & h3, & h4, & h5, & h6": {
              scrollMarginTop: showMenuBar ? 50 : 0,
            },
          },
          "& .MuiTiptap-FieldContainer-root": {
            minHeight: `${21 * rows}px`,
            borderRadius: '4px',
            backgroundColor: 'white',
          }
        }}
        className="editor w-[100%]"
      >
        <RichTextEditor
          ref={rteRef}
          extensions={extensions}
          content={editorValue}
          editable={true}
          onUpdate={({ editor }) => {
            const html = editor.getHTML();
            debouncedOnChange(html);
          }}
          editorProps={{
            handleDOMEvents: {
              focus: (_view, _event) => {
                setShowMenuBar(enableMenuBar && true)
                return false;
              },
              // blur: (_view, event) => {
              //   console.log(event.target);
              //   setTimeout(() => {
              //     const activeEl = document.activeElement;
              //     const editorContainer = document.querySelector(".editor");
              //     const isInsideEditor = editorContainer?.contains(activeEl);
              
              //     const isInMuiPortal = activeEl?.closest('[role="presentation"]');
              //     const isPopover = activeEl?.closest('.MuiPopover-root');
              
              //     const isSafe = isInsideEditor || isInMuiPortal
              
              //     console.log({ isInsideEditor, isInMuiPortal, isPopover });
              
              //     if (!isSafe || !isPopover) {
              //       setShowMenuBar(false);
              //     }
              //   }, 150);
              // }
              
            },
          }}
          renderControls={() => <EditorMenuControls />}
          RichTextFieldProps={{
            variant: "outlined",
            MenuBarProps: {
              hide: !showMenuBar,
            },
          }}
        >
          {() => (
            <>
              <LinkBubbleMenu />
              <TableBubbleMenu />
            </>
          )}
        </RichTextEditor>
      </Box>
    </>
  );
}
