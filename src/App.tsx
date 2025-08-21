import { useEffect, useState } from "react";
import {
  Container,
  Box,
  Button,
  Stack,
  Typography,
  Paper,
  Snackbar,
  Alert,
  Avatar,
} from "@mui/material";
import StampCard from "./components/StampCard";
import Scanner from "./components/Scanner";
import { authStatus, openFacebookLogin, logout, bootstrapAuthFromUrl } from "./lib/auth";
import { Icon } from "@iconify/react/dist/iconify.js";

function App() {
  const [user, setUser] = useState<any>(null);
  const [stampCount, setStampCount] = useState<number>(0);
  const [toast, setToast] = useState<{
    open: boolean;
    msg: string;
    sev: "success" | "error";
  }>({ open: false, msg: "", sev: "success" });

  const refresh = async () => {
    const s = await authStatus();
    if (s.loggedIn) {
      setUser(s.user);
      setStampCount(s.user.stampCount ?? 0);
    } else {
      setUser(null);
      setStampCount(0);
    }
  };

  useEffect(() => {
    refresh();
    bootstrapAuthFromUrl();
  }, []);

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Stack spacing={4} alignItems="stretch">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h5" fontWeight={800}>
            Eyelash Rewards
          </Typography>
          {user ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <Avatar
                src={user.photo || undefined}
                sx={{ width: 32, height: 32 }}
              />
              <Button
                variant="outlined"
                startIcon={<Icon icon="ic:outline-facebook" />}
                onClick={async () => {
                  await logout();
                  await refresh();
                }}
              >
                Logout
              </Button>
            </Stack>
          ) : (
            <>
              <Button
                startIcon={<Icon icon="ic:outline-facebook" />}
                variant="contained"
                color="primary"
                onClick={openFacebookLogin}
              >
                Login with Facebook
              </Button>
            </>
          )}
        </Stack>

        <Paper elevation={0} sx={{ p: 3 }}>
          <StampCard count={stampCount} />
        </Paper>

        {user && (
          <Paper elevation={0} sx={{ p: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              สแกนคูปองที่ร้าน
            </Typography>
            <Scanner
              onToast={(msg: any, severity: any) => {
                setToast({ open: true, msg, sev: severity });
                refresh();
              }}
            />
          </Paper>
        )}

        <Box textAlign="center">
          <Typography variant="caption">
            Goodmorninglash Studio
          </Typography>
        </Box>
      </Stack>

      <Snackbar
        open={toast.open}
        autoHideDuration={2500}
        onClose={() => setToast({ ...toast, open: false })}
      >
        <Alert
          onClose={() => setToast({ ...toast, open: false })}
          severity={toast.sev}
          variant="filled"
        >
          {toast.msg}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
