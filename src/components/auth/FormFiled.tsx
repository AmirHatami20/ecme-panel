"use client";
import React, {useState} from "react";
import {Eye, EyeOff} from "lucide-react";
import Link from "next/link";

interface Props {
    label: string;
    placeholder?: string;
    value: string;
    type?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    showForgetPassword?: boolean;
}

export default function FormField(
    {
        label,
        placeholder = "",
        value,
        type = "text",
        onChange,
        showForgetPassword = false,
    }: Props) {
    const [showPassword, setShowPassword] = useState(false);

    const inputType = type === "password" ? (showPassword ? "text" : "password") : type;

    return (
        <div className="mb-4 relative">
            <label className="block text-gray-500 text-sm font-semibold mb-3">
                {label}
            </label>
            <input
                type={inputType}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="auth-input"
            />
            {type === "password" && (
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-11 left-3  text-gray-500"
                >
                    {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
                </button>
            )}
            {showForgetPassword && (
                <Link
                    href="/forget-password"
                    type="button"
                    className="hover:underline font-semibold heading-text mt-2 underline text-sm"
                >
                    فراموشی رمز عبور
                </Link>
            )}
        </div>
    );
}
