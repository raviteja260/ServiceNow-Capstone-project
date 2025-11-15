import { AppBar, Toolbar, Typography, Container, Box, IconButton, CssBaseline} from "@mui/material";
import Icon from '@mui/material/Icon';
import { Link, Routes, Route, Outlet } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import NotFound from "./NotFound.jsx";
import styles from "./App.module.css";
import { AuthContext } from "./AuthProvider.jsx";
import { useContext, useMemo, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";

function App() {
  const [mode, setMode] = useState(localStorage.getItem("themeMode") || "light");

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#16e6e6ff" },
          secondary: { main: "#9c27b0" },
        },
      }),
    [mode]
  );

  const toggleMode = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    localStorage.setItem("themeMode", newMode);
  };

  function Layout() {
    const { isLogged, logout, login } = useContext(AuthContext);

    return (
      <>
        <AppBar position="fixed" color="primary">
          <Toolbar sx={{ justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>Revature</Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {isLogged ? (
                <>
                  <Link className={styles.link} to="/">Home</Link>
                  <Link className={styles.link} to="/about">About</Link>
                  <Link className={styles.link} to="/does-not-exist">404 Test</Link>
                  <Link className={styles.link} onClick={logout}>Logout</Link>
                </>
              ) : (
                <Link className={styles.link} onClick={login}>
                  Login with ServiceNow
                </Link>
              )}

              <IconButton color="inherit" onClick={toggleMode} sx={{ ml: 1,borderRadius: "50%", p: 1 }}>
                  <Icon>{mode === "dark" ? "light_mode" : "dark_mode"}</Icon>
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        <Container sx={{ mt: 10 }}>
          <Outlet />
        </Container>
      </>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;














































