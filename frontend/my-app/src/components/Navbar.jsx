import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Avatar,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const initials = user?.name
        ? user.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "";

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box
            sx={{
                width: 260,
                background:
                    "linear-gradient(135deg, rgba(25,118,210,0.95) 0%, rgba(63,81,181,0.95) 100%)",
                color: "#fff",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
            }}
            onClick={handleDrawerToggle}
        >
            <Box>
                <Typography
                    variant="h6"
                    sx={{
                        m: 2,
                        fontWeight: 700,
                        cursor: "pointer",
                        letterSpacing: "1px",
                    }}
                    onClick={() => navigate("/")}
                >
                    RBAC App
                </Typography>

                <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />

                <List>
                    {!user ? (
                        <>
                            <ListItem disablePadding>
                                <ListItemButton component={Link} to="/">
                                    <ListItemText primary="Home" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemButton component={Link} to="/login">
                                    <ListItemText primary="Login" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemButton component={Link} to="/register">
                                    <ListItemText primary="Register" />
                                </ListItemButton>
                            </ListItem>
                        </>
                    ) : (
                        <>
                            <ListItem disablePadding>
                                <ListItemButton component={Link} to="/">
                                    <ListItemText primary="Dashboard" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemButton component={Link} to="/profile">
                                    <ListItemText primary="Profile" />
                                </ListItemButton>
                            </ListItem>
                        </>
                    )}
                </List>
            </Box>

            {user && (
                <Box
                    sx={{
                        p: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        borderTop: "1px solid rgba(255,255,255,0.2)",
                    }}
                >
                    <Avatar
                        sx={{
                            bgcolor: "#fff",
                            color: "primary.main",
                            width: 36,
                            height: 36,
                            fontWeight: 700,
                        }}
                    >
                        {initials}
                    </Avatar>
                    <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {user.name}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.8 }}>
                            {user.role}
                        </Typography>
                    </Box>
                </Box>
            )}
        </Box>
    );

    return (
        <>
            <AppBar
                position="fixed"
                sx={{
                    background:
                        "linear-gradient(135deg, rgba(25,118,210,0.95) 0%, rgba(63,81,181,0.95) 100%)",
                    boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                    borderBottom: "1px solid rgba(255,255,255,0.2)",
                }}
            >
                <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                    {/* Left: App Name */}
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            cursor: "pointer",
                            letterSpacing: "1px",
                            textShadow: '3px 3px 3px black',
                            ":hover": {
                                color: "rgba(255, 255, 255, 1)",
                                textShadow: '3px 3px 3px black',
                                transform: 'scale(1.1)',
                            },
                        }}
                        onClick={() => navigate("/")}
                    >
                        RBAC App
                    </Typography>

                    {/* Desktop Menu */}
                    <Box
                        sx={{
                            display: { xs: "none", md: "flex" },
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        {!user ? (
                            <>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/"
                                    sx={{
                                        fontWeight: 500,
                                        textTransform: "none",
                                        "&:hover": {
                                            backgroundColor: "rgba(255,255,255,0.2)",
                                            transform: "scale(1.05)",
                                        },
                                    }}
                                >
                                    Home
                                </Button>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/login"
                                    sx={{
                                        fontWeight: 500,
                                        textTransform: "none",
                                        "&:hover": {
                                            backgroundColor: "rgba(255,255,255,0.2)",
                                            transform: "scale(1.05)",
                                        },
                                    }}
                                >
                                    Login
                                </Button>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/register"
                                    sx={{
                                        fontWeight: 500,
                                        textTransform: "none",
                                        "&:hover": {
                                            backgroundColor: "rgba(255,255,255,0.2)",
                                            transform: "scale(1.05)",
                                        },
                                    }}
                                >
                                    Register
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/"
                                    sx={{
                                        fontWeight: 500,
                                        textTransform: "none",
                                        "&:hover": {
                                            backgroundColor: "rgba(255,255,255,0.2)",
                                            transform: "scale(1.05)",
                                        },
                                    }}
                                >
                                    Dashboard
                                </Button>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/profile"
                                    sx={{
                                        fontWeight: 500,
                                        textTransform: "none",
                                        "&:hover": {
                                            backgroundColor: "rgba(255,255,255,0.2)",
                                            transform: "scale(1.05)",
                                        },
                                    }}
                                >
                                    {/* Profile */}
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                                        <Avatar
                                            sx={{
                                                bgcolor: "#fff",
                                                color: "primary.main",
                                                width: 34,
                                                height: 34,
                                                fontWeight: 700,
                                                boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
                                            }}
                                        >
                                            {initials}
                                        </Avatar>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {user.role}
                                        </Typography>
                                    </Box>
                                </Button>
                            </>
                        )}
                    </Box>

                    {/* Mobile Menu Button */}
                    <IconButton
                        color="inherit"
                        edge="end"
                        onClick={handleDrawerToggle}
                        sx={{ display: { md: "none" } }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* Drawer for Mobile */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{
                    display: { md: "none" },
                    "& .MuiDrawer-paper": {
                        boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
                    },
                }}
            >
                {drawer}
            </Drawer>

            {/* Spacer */}
            <Toolbar />
        </>
    );
};

export default Navbar;
