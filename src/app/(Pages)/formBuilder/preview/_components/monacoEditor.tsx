import Editor from "@monaco-editor/react";

type Props = {
  code: string;
  onChange: (value: string | undefined) => void;
};

export default function MonacoEditor({ code, onChange }: Props) {
  return (
    <Editor
      height="200px"
      language="javascript"
      theme="vs-dark"
      value={code}
      onChange={onChange}
    />
  );
}
