import React, { useState } from "react";
import {
    Container,
    Paper,
    Typography,
    Box,
    Button,
    Avatar,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../api";

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [openLogout, setOpenLogout] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    if (!user)
        return (
            <Container maxWidth="sm" sx={{ mt: 10 }}>
                <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
                    <Typography variant="h6" color="text.secondary">
                        You are not logged in.
                    </Typography>
                </Paper>
            </Container>
        );

    const initials = user.name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleDelete = async () => {
        try {
            await API.delete(`/users/${user.id || user._id}`);
            logout();
            navigate("/register");
        } catch (err) {
            console.error("Delete failed:", err);
            alert("Failed to delete account. Please try again.");
        }
    };

    return (
        <>
            <Typography
                variant="h6"
                sx={{ fontWeight: "bold", mt: 5, ml: 3 }}
            >
                Profile
            </Typography>
            <Container maxWidth="sm" sx={{ mt: 3, mb: 5 }}>
                <Paper
                    sx={{
                        p: 4,
                        textAlign: "center",
                        borderRadius: 3,
                        boxShadow: 3,
                    }}
                >
                    {/* Profile Avatar */}
                    <Avatar
                        sx={{
                            bgcolor: "primary.main",
                            width: 90,
                            height: 90,
                            fontSize: 30,
                            margin: "0 auto",
                        }}
                    >
                        {initials}
                    </Avatar>

                    <Typography variant="h5" sx={{ mt: 2, fontWeight: "bold" }}>
                        {user.name}
                    </Typography>
                    <Typography color="text.secondary">{user.email}</Typography>
                    <Typography sx={{ mt: 1, fontWeight: 500 }}>
                        Role: {user.role}
                    </Typography>

                    <Divider sx={{ my: 3 }} />

                    {/* Action Buttons */}
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                            alignItems: "center",
                        }}
                    >
                        <Button
                            variant="contained"
                            color="warning"
                            sx={{ width: "80%", py: 1 }}
                            onClick={() => setOpenLogout(true)}
                        >
                            Log Out
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ width: "80%", py: 1 }}
                            onClick={() => setOpenDelete(true)}
                        >
                            Delete Account
                        </Button>
                    </Box>
                </Paper>

                {/* Logout Confirmation Dialog */}
                <Dialog open={openLogout} onClose={() => setOpenLogout(false)}>
                    <DialogTitle>Confirm Log Out</DialogTitle>
                    <DialogContent>
                        <DialogContentText>
                            You will need to log in again to access your account.
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpenLogout(false)}>Cancel</Button>
                        <Button
                            onClick={handleLogout}
                            color="warning"
                            variant="contained"
                        >
                            Log Out
                        </Button>
                    </DialogActions>
                </Dialog>

                {/* Delete Account Confirmation Dialog */}
                <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
                    <DialogTitle color="error">Delete Account</DialogTitle>
                    <DialogContent>
                        <DialogContentText color="error">
                            Deleting your account will permanently remove your data. This action cannot be undone.
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
                        <Button
                            onClick={handleDelete}
                            color="error"
                            variant="contained"
                        >
                            Delete Account
                        </Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </>

    );
};

export default Profile;
