"use client";

import React, { useEffect, useState } from "react";
import type { User } from "@/interfaces/user";
import styles from "./dashboard.module.scss";

function Page() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Welcome to the Dashboard</h1>
            {user && (
                <div className={styles.profile}>
                    <img
                        src={user.picture.medium}
                        alt={user.username}
                        className={styles.avatar}
                    />
                    <h2 className={styles.name}>
                        {user.name.first} {user.name.last}
                    </h2>
                    <p className={styles.username}>Username: {user.username}</p>
                </div>
            )}
        </div>
    );
}

export default Page;
