import { FormBuilderProvider } from "./context";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <FormBuilderProvider>
          {children}
      </FormBuilderProvider>
  );
}
