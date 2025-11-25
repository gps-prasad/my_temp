// "use client"
// import * as React from 'react';
// import CssBaseline from '@mui/material/CssBaseline';
// import Stack from '@mui/material/Stack';
// import Image from 'next/image';
// import SignInCard from './signInCard';

// export default function LoginPage() {
//   return (
//     <>
//       <CssBaseline enableColorScheme />
//       <Stack
//         direction="column"
//         component="main"
//         sx={[
//           {
//             justifyContent: 'center',
//             height: 'calc((1 - var(--template-frame-height, 0)) * 100%)',
//             marginTop: 'max(40px - var(--template-frame-height, 0px), 0px)',
//             minHeight: '100%',
//           },
//           (theme) => ({
//             '&::before': {
//               content: '""',
//               display: 'block',
//               position: 'absolute',
//               zIndex: -1,
//               inset: 0,
//               backgroundImage:
//                 'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
//               backgroundRepeat: 'no-repeat',
//               ...theme.applyStyles('dark', {
//                 backgroundImage:
//                   'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
//               }),
//             },
//           }),
//         ]}
//       >
//         <Stack
//           direction={{ xs: 'column-reverse', md: 'row' }}
//           sx={{
//             justifyContent: 'center',
//             gap: { xs: 6, sm: 12 },
//             p: 2,
//             mx: 'auto',
//           }}
//         >
//           <Stack
//             direction={{ xs: 'column-reverse', md: 'row' }}
//             sx={{
//               justifyContent: 'center',
//               gap: { xs: 6, sm: 12 },
//               p: { xs: 2, sm: 4 },
//               m: 'auto',
//             }}
//           >
//                 <Image
//       src="/login.png"
//       width={500}
//       height={500}
//       alt="Picture of the author"
//     />
//             <SignInCard />
//           </Stack>
//         </Stack>
//       </Stack>
//       </>
//   );
// }


"use client"
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import Image from 'next/image';
import SignInCard from './signInCard';
import styles from './logsign.module.css'; // Import the CSS module

export default function LoginPage() {
  return (
    <>
      <CssBaseline enableColorScheme />
      <Stack
        direction="column"
        component="main"
        className={styles['log-main-stack']}
      >
        <Stack
          direction={{ xs: 'column-reverse', md: 'row' }}
          className={styles['log-outer-stack']}
        >
          <Stack
            direction={{ xs: 'column-reverse', md: 'row' }}
            className={styles['log-inner-stack']}
          >
            <Image
              src="/login.png"
              width={500}
              height={500}
              alt="Picture of the author"
              className={styles['log-image']} // Apply image specific styles
            />
            <SignInCard />
          </Stack>
        </Stack>
      </Stack>
    </>
  );
}