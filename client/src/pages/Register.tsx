import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import axios from "axios";
import React from "react";

const Register = () => {
    const navigate = useNavigate();

    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanPassword = password.trim();

        if (!cleanName || !cleanEmail || !cleanPassword) {
            alert("All fields required");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/auth/register", {
                name: cleanName,
                email: cleanEmail,
                password: cleanPassword,
            });

            const data = response.data;

            if (!data?.token || !data?.user) {
                alert("Invalid server response");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            alert(`Welcome ${data.user.name}`);

            navigate("/home");
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message || "Register Failed"
                );
            } else {
                alert("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };

    const styles: Record<string, React.CSSProperties> = {
        container: {
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#f1f3f6",
        },
        form: {
            width: "350px",
            background: "#fff",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        },
        title: {
            textAlign: "center",
            color: "#2874f0",
            marginBottom: "20px",
        },
        input: {
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #ddd",
            borderRadius: "5px",
        },
        button: {
            width: "100%",
            padding: "12px",
            background: "#2874f0",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
        },
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h1 style={styles.title}>Register</h1>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={styles.input}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                />

                <button type="submit" disabled={loading} style={styles.button}>
                    {loading ? "Please Wait..." : "Register"}
                </button>
            </form>
        </div>
    );
};

export default Register;