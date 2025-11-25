'use client'
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import MyForm from "./form";
import CodeField from "@/app/components/forms/codeField";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@mui/material";

const MonacoEditor = dynamic(() => import("./monacoEditor"), { ssr: false });

const data = {
  onLoad: `function onLoad() {
    console.log("Form is loading with config data :");
  }`,

  onChange: {
    dob: `
      function onChange(fieldName,newValue) {
        const birthDate = new Date(newValue);
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();
        const hasHadBirthdayThisYear =
          today.getMonth() > birthDate.getMonth() ||
          (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

        if (!hasHadBirthdayThisYear) age--;

        this.gForm.setValue('age', age);
        this.gForm.setDisabled('age', true);
        this.gForm.showFieldMsg('dob', 'good');
        console.log(this.gForm.getValue('dob'))

        console.log("Calculated age:", age);
        console.log(\`Field "\${fieldName}" changed to:\`, newValue);
      }
    `,

    name: `
      function onChange(fieldName, newValue) {
        console.log(\`Updated name to: \${newValue}\`);
      }
    `
  },

  onSubmit: [
    `function firstSubmitHandler(formData) {
      console.log("Step 1 validation or mutation");
    }`,

    `function secondSubmitHandler(formData) {
      console.log("Step 2 logging or analytics");
    }`,

    `function finalSubmitHandler(formData) {
      console.log("Final step: submitting to API");
    }`,
  ]
};


export default function CodePen() {
  const { control, handleSubmit, register, formState: { errors } } = useForm<{ onLoad: string, onChange: { [x: string]: string }, onSubmit: string[] }>();
  const [selectedFunction, setSelectedFunction] = useState<"onLoad" | "onSubmit" | "onCellEdit">("onLoad");
  const [config, setConfig] = useState();
  const [code, setCode] = useState<string>('');
  function extractNamedFunction(code: string, functionName: string) {
    const context = {};
    try {
      const fnWrapper = new Function('ctx', `
        with (ctx) {
          ${code}
          return ${functionName};
        }
      `);
      const result = fnWrapper(context);
      if (typeof result === "function") {
        return result;
      } else {
        console.warn("Parsed result is not a function");
        return null;
      }
    } catch (error) {
      console.error("Function parsing error:", error);
      return null;
    }
  }

  function compileFormLogic(rawData:any) {
    const compiled = { ...rawData };

    if (typeof rawData.onLoad === 'string') {
      compiled.onLoad = extractNamedFunction(rawData.onLoad, 'onLoad');
    }

    if (typeof rawData.onChange === 'object') {
      compiled.onChange = {};
      for (const [field, fnStr] of Object.entries(rawData.onChange)) {
        compiled.onChange[field] = extractNamedFunction(fnStr as string, `onChange`);
      }
    }

    if (Array.isArray(rawData.onSubmit)) {
      compiled.onSubmit = rawData.onSubmit.map((fnStr:string, index:number) =>
        extractNamedFunction(fnStr, `onSubmit`)
      );
    }

    return compiled;
  }

  useEffect(()=>{
    const validationLogic = compileFormLogic(data)
    console.log(validationLogic)
    setConfig({...validationLogic})
  },[])

  const onSubmit = (data:any) => {
    console.log(data)
  }

  return (
    <div className="grid grid-cols-2 gap-4 p-4 h-[100%]">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-4">
                                  <Controller
                                    name="onLoad"
                                    control={control}
                                    defaultValue=""
                                    render={({ field }) => (
                                      <CodeField
                                        {...field}
                                        placeholder={"onLoad"}
                                        error={!!errors.onLoad}
                                      />
                                    )}
                                  />
          {/* <Controller
            name="onChange"
            control={control}
            defaultValue={data.onChange}
            render={({ field }) => (
              <CodeField
                {...field}
                placeholder={"onChange"}
                error={!!errors.onChange}
              />
            )}
          />
          <Controller
            name="onSubmit"
            control={control}
            defaultValue={data.onSubmit}
            render={({ field }) => (
              <CodeField
                {...field}
                placeholder={"onSubmit"}
                error={!!errors.onSubmit}
              />
            )}
          /> */}
        </div>
        <Button variant="contained" className="mt-2" type="submit">Submit</Button>
      </form>
      <MyForm config={config}/>
    </div>
  );
}
