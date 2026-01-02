import React from 'react';
import SignUpForm from "@/src/components/auth/SignUpForm";

export default function Page() {
    return (
        <>
            <div className="mb-10">
                <h2 className="mb-2">ثبت نام!</h2>
                <p className="font-semibold heading-text text-sm">
                    لطفاً اطلاعات ثبت نام خود را وارد نمایید!
                </p>
            </div>

            <SignUpForm/>
        </>
    );
}