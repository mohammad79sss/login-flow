import React, { forwardRef } from "react";
import styles from "./Input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    type?: "text" | "number" | "password";
    placeholder?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, type = "text", placeholder, ...props }, ref) => {
        return (
            <div className={styles.wrapper}>
                {label && <label className={styles.label}>{label}</label>}
                <input
                    ref={ref}
                    type={type}
                    placeholder={placeholder}
                    className={styles.input}
                    {...props}
                />
            </div>
        );
    }
);

Input.displayName = "Input";
export default Input;
