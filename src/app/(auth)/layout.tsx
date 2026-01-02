import React, { ReactNode } from 'react'

const Layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="flex flex-auto flex-col h-[100vh]">
            <div className="flex h-full p-6 bg-white dark:bg-gray-800">
                <div className=" flex flex-col justify-center items-center flex-1">
                    <div className="w-full xl:max-w-[450px] px-8 max-w-[380px]">
                        <div className="mb-8">
                            <img
                                src="/images/logo/logo-light-streamline.png"
                                className="w-15 h-15"
                                alt="logo"
                            />
                        </div>
                        {children}
                    </div>
                </div>
                <div className="py-6 px-10 lg:flex flex-col flex-1 justify-between hidden rounded-3xl items-end relative max-w-[520px] 2xl:max-w-[720px]">
                    <img
                        src="/images/others/auth-side-bg.png"
                        className="absolute h-full w-full top-0 left-0 rounded-3xl"
                        alt="auth-side-bg"
                    />
                </div>
            </div>
        </div>
    )
}

export default Layout
