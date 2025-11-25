'use client';
import { createTheme } from '@mui/material/styles';

declare module "@mui/material/styles" {
  interface Palette {
    gradientNav: string;
    borderColor: string;
  }
  interface PaletteOptions {
    gradientNav: string;
    borderColor: string;
  }
}



export const indigoLightTheme = createTheme({
  palette :{
    mode: 'light',
    primary: {main: '#4f52bd',contrastText: '#ffffff',},
    secondary: {main: '#ff4081', },
    background : {default:'#fafafa'},
    gradientNav : 'linear-gradient(to bottom, #3F51B5, #5C6BC0, #C5CAE9)',
    borderColor : '#E2E8F0',
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          input: {
            "&:-webkit-autofill": {
              WebkitBoxShadow: "0 0 0 100px #000000 inset",
              WebkitTextFillColor: "#000000",
            },
          },
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '0px 10px',
          height: '32px',
          fontSize: '14px',
          lineHeight: 1,
          textTransform: 'none', // optional: keeps casing as-is
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          width:'32px',
          height:'32px',
          fontSize: '16px',
          textTransform: 'none',
          fontWeight: 'bold',
          lineHeight: 1,
        },
      },
    },
    MuiTab: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiCheckbox: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          fontSize:'14px',
          padding:0,
          '&:hover': {
            backgroundColor: 'transparent',
          },
          '& svg': {
            fontSize: '16px', // 🔹 Control the checkbox icon size here
          },
        },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding:'0px 24px 24px 24px',
        },
      },
    },
  },
  typography: {
    fontFamily: '"Source Sans 3", "Roboto", "Helvetica", "Arial", sans-serif',
    allVariants: {
      color: 'rgb(15,19,20)',
    },
  },
  cssVariables: true,
});

export const lightTheme = createTheme({
  palette :{
    background : {default:'#fafafa'},
    gradientNav : 'linear-gradient(180deg, rgba(4,52,74,1) 0%, rgba(2,113,143,1) 50%, rgba(60,181,114,1) 100%)',
    borderColor : '#E2E8F0',
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          input: {
            "&:-webkit-autofill": {
              WebkitBoxShadow: "0 0 0 100px #000000 inset",
              WebkitTextFillColor: "#000000",
            },
          },
        },
      },
    },
  },
  typography: {
    fontFamily: 'var(--font-roboto)',
    allVariants: {
      color: '#333333', // Set your desired global font color
    },
  },
  cssVariables: true,
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
      light: '#e3f2fd',
      dark: '#42a5f5',
      contrastText: '#000000',
    },
    secondary: {
      main: '#f48fb1',
      light: '#f8bbd0',
      dark: '#d81b60',
      contrastText: '#000000',
    },
    error: {
      main: '#f44336',
      light: '#e57373',
      dark: '#d32f2f',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ff9800',
      light: '#ffb74d',
      dark: '#f57c00',
      contrastText: '#000000',
    },
    info: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
      contrastText: '#ffffff',
    },
    success: {
      main: '#4caf50',
      light: '#81c784',
      dark: '#388e3c',
      contrastText: '#ffffff',
    },
    text: {
      primary: '#e0e0e0',
      secondary: '#bdbdbd',
      disabled: '#757575',
    },
    background: {
      paper: '#303030',
      default: '#121212',
    },
    divider: '#757575',
    action: {
      active: '#ffffff',
      hover: '#616161',
      selected: '#9e9e9e',
      disabled: '#424242',
      disabledBackground: '#616161',
    },
    gradientNav : 'linear-gradient(180deg, rgba(2, 30, 45, 1) 0%, rgba(1, 50, 70, 1) 50%, rgba(30, 90, 60, 1) 100%)',
    borderColor : '#d7d7d7',
  },  
  typography: {
    fontFamily: 'var(--font-roboto)',
  },
  cssVariables: true,
});