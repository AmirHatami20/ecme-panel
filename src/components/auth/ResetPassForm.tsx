'use client'

import React, { useState } from "react";
import FormFiled from "./FormFiled";
import Link from "next/link";

export default function ResetPassForm() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Reset password for:", email);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormFiled
                label="ایمیل"
                placeholder="ایمیل خود را وارد کنید"
                value={email}
                type="email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <button
                type="submit"
                className="w-full mt-4 bg-primary text-white py-2 rounded-md hover:bg-primary-deep transition"
            >
                ارسال
            </button>

            <div className="mt-6 text-center text-sm">
                <span>بازگشت به </span>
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
