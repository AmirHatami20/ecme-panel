import React from 'react';
import ResetPassForm from "@/src/components/auth/ResetPassForm";

export default function Page() {
    return (
        <>
            <div className="mb-10">
                <h2 className="mb-2">رمز عبور خود را فراموش کرده‌اید</h2>
                <p className="font-semibold heading-text text-sm">
                    لطفاً ایمیل خود را وارد کنید تا کد تأیید را دریافت کنید
                </p>
            </div>

            <ResetPassForm/>

        </>
    );
}