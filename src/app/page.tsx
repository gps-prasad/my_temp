// "use client"
// import { Button } from "@mui/material";
// import { useRouter } from "next/navigation";

// export default function Home() {
//   const router = useRouter()

//   return (
//     <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
//       <Button variant="contained" onClick={()=>router.replace('/auth/login')}>Login</Button>
//     </div>
//   );
// }


"use client"
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import './globals.css'; // Import the global CSS file

export default function Home() {
  const router = useRouter();

  return (
    <div className="page-container">
      <Button variant="contained" onClick={() => router.replace('/auth/login')}>Login</Button>
    </div>
  );
}