import React, { useEffect, useState } from "react";
import {
    Container,
    Typography,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    CircularProgress,
    Box,
    Divider,
    TableContainer,
} from "@mui/material";
import API from "../api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const res = await API.get("/users");
                setUsers(res.data);
            } catch (err) {
                console.error("Error fetching users:", err);
            } finally {
                setLoading(false);
            }
        };
        if (user) loadUsers();
        else setLoading(false);
    }, [user]);

    if (loading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                <CircularProgress />
            </Box>
        );


    return (
        <>
            <Typography
                variant="h6"
                sx={{ fontWeight: "bold", mt: 5, ml: 3 }}
            >
                Dashboard
            </Typography>
            <Container sx={{ mt: 5, mb: 5 }}>
                <Paper sx={{ p: 3, borderRadius: 3 }}>
                    <Typography
                        variant="h5"
                        align="center"
                        sx={{ fontWeight: "bold", color: "primary.main", mb: 2 }}
                    >
                        {user.role} Dashboard
                    </Typography>

                    {/* User Info */}
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Your Information
                        </Typography>
                        <Divider sx={{ my: 1 }} />
                        <Typography>Name: {user.name}</Typography>
                        <Typography>Email: {user.email}</Typography>
                        <Typography>Role: {user.role}</Typography>
                    </Box>

                    {(user.role === "Manager" || user.role === "Admin") && (
                        <>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                                All Users
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            {users.length === 0 ? (
                                <Typography align="center" color="text.secondary">
                                    No users found.
                                </Typography>
                            ) : (
                                <TableContainer sx={{ overflowX: "auto", border: '1px solid rgb(0,0,0)', borderRadius: '10px', }}>
                                    <Table>
                                        <TableHead>
                                            <TableRow sx={{ backgroundColor: "primary.main" }}>
                                                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                                                    S/No
                                                </TableCell>
                                                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                                                    Name
                                                </TableCell>
                                                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                                                    Email
                                                </TableCell>
                                                <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                                                    Role
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {users.map((item, index) => (
                                                <TableRow
                                                    key={item._id || index}
                                                    sx={{
                                                        backgroundColor: index % 2 === 1 ? "#d8e6ffff" : "#ffffff",
                                                        "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.07)" },
                                                    }}
                                                >
                                                    <TableCell>{index + 1}</TableCell>
                                                    <TableCell>{item.name}</TableCell>
                                                    <TableCell>{item.email}</TableCell>
                                                    <TableCell>{item.role}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                        </>
                    )}
                </Paper>
            </Container>
        </>

    );
};

export default Dashboard;
