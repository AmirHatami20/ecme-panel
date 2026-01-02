'use client'

import React, {useState} from "react";
import FormFiled from "./FormFiled";
import Link from "next/link";

export default function SignInForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <form>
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
                showForgetPassword={true}
            />

            <button
                type="submit"
                className="auth-button"
            >
                ورود
            </button>

            <div className="mt-8">
                <div className="flex items-center gap-2 mb-6">
                    <div className="border-t border-gray-200 dark:border-gray-800 flex-1 mt-[1px]"/>
                    <p className="font-semibold text-sm heading-text">
                        یا ادامه با
                    </p>
                    <div className="border-t border-gray-200 dark:border-gray-800 flex-1 mt-[1px]"/>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        className="flex-1 border border-gray-200 rounded-xl p-3 hover:border-primary transition"
                        type="button"
                    >
                        <img
                            className="h-[25px] w-[25px]"
                            src="/images/others/google.png"
                            alt="Google sign in"
                        />
                        <span className="text-sm pt-0.5">Google</span>

                    </button>
                    <button
                        className="flex-1 border border-gray-200 rounded-xl p-3 hover:border-primary transition"
                        type="button"
                    >
                        <img
                            className="h-[25px] w-[25px]"
                            src="/images/others/github.png"
                            alt="Google sign in"
                        />
                        <span className="text-sm pt-0.5">Github</span>
                    </button>
                </div>
                <div>
                    <div className="mt-6 text-center text-sm">
                        <span>حساب کاربری ندارید؟ </span>
                        <Link
                            href="/sign-up"
                            className="font-bold hover:text-primary"
                        >
                            ثبت نام
                        </Link>
                    </div>
                </div>
            </div>
        </form>

    );
}
