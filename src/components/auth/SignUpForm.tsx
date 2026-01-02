'use client'

import React, { useState } from "react";
import FormFiled from "./FormFiled";
import Link from "next/link";

export default function SignUpForm() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ username, email, password, confirmPassword });
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormFiled
                label="نام کاربری"
                placeholder="نام کاربری"
                value={username}
                type="text"
                onChange={(e) => setUsername(e.target.value)}
            />
            <FormFiled
                label="ایمیل"
                placeholder="ایمیل"
                value={email}
                type="email"
                onChange={(e) => setEmail(e.target.value)}
            />
            <FormFiled
                label="رمز عبور"
                placeholder="رمز عبور"
                value={password}
                type="password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <FormFiled
                label="تکرار رمز عبور"
                placeholder="تکرار رمز عبور"
                value={confirmPassword}
                type="password"
                onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button
                type="submit"
                className="w-full mt-4 bg-primary text-white py-2 rounded-md hover:bg-primary-deep transition"
            >
                ثبت نام
            </button>

            <div className="mt-6 text-center text-sm">
                <span>آیا قبلا ثبت نام کرده‌اید؟ </span>
                <Link
                    href="/sign-in"
                    className="font-bold hover:text-primary"
                >
                    ورود
                </Link>
            </div>
        </form>
    );
}
