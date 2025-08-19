"use client";

import React from "react";
import Input from "@/components/input/Input";
import Button from "@/components/button/Button";
import styles from "./auth.module.scss";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/lib/validation";

function Page() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (res.ok) {
                window.location.href = "/dashboard";
            } else {
                console.error(result.error);
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                <h1 className={styles.title}>Login</h1>

                <Input
                    label="Phone Number"
                    placeholder="Enter your phone"
                    type="text"
                    {...register("phone")}
                />
                {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}

                <Input
                    label="Password"
                    placeholder="Enter your password"
                    type="password"
                    {...register("password")}
                />
                {errors.password && <span className={styles.error}>{errors.password.message}</span>}

                <Button label="Login" type="submit" />
            </form>
        </div>
    );
}

export default Page;
