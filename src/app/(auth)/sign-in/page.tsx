import React from 'react';
import SignInForm from "@/src/components/auth/SignInForm";

export default function Page() {
    return (
        <>
            <div className="mb-10">
                <h2 className="mb-2">خوش آمدید!</h2>
                <p className="font-semibold heading-text text-sm">
                    لطفاً اطلاعات ورود خود را وارد کنید!
                </p>
            </div>

            <SignInForm/>
        </>
    );
}