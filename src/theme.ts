import { createTheme } from '@mui/material/styles';


const theme = createTheme({
// palette: {
// mode: 'light',
// primary: { main: '#E91E63' }, // Pink
// secondary: { main: '#C9A227' }, // Gold
// background: { default: '#FFF7FB', paper: '#FFFFFF' },
// },
shape: { borderRadius: 16 },
typography: {
fontFamily: 'Kanit, Prompt, Noto Sans Thai, system-ui, Roboto, sans-serif',
fontWeightBold: 800,
},
components: {
MuiButton: {
styleOverrides: {
root: { textTransform: 'none', borderRadius: 999 },
contained: { boxShadow: 'none' },
},
},
MuiPaper: { styleOverrides: { root: { borderRadius: 20 } } },
},
});


export default theme;