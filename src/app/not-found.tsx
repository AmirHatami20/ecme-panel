'use client'

import Link from 'next/link'
import {FileX} from 'lucide-react'

export default function NotFound() {
    return (
        <div className="flex flex-auto flex-col h-[100vh]">
            <div className="h-full bg-white dark:bg-gray-800">
                <div className="flex flex-col flex-auto items-center justify-center min-w-0 h-full">
                    <div className="min-w-[320px] md:min-w-[500px] max-w-[500px]">
                        <div className="text-center">

                            <div className="mb-10 flex justify-center">
                                <div
                                    className="flex items-center justify-center w-40 h-40 rounded-full bg-gray-100 dark:bg-gray-700">
                                    <FileX
                                        className="w-24 h-24 text-gray-400 dark:text-gray-300"
                                        strokeWidth={1.5}
                                    />
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold">
                                صفحه یافت نشد
                            </h2>

                            <p className="text-lg mt-6 text-gray-600 dark:text-gray-300">
                                این صفحه وجود ندارد یا حذف شده است، ما پیشنهاد می‌کنیم به صفحه اصلی بازگردید
                            </p>

                            <div className="mt-8">
                                <Link
                                    href="/"
                                    className="inline-flex items-center justify-center bg-white border border-gray-300
                                    dark:bg-gray-700 dark:border-gray-700 ring-primary dark:ring-white
                                    hover:border-primary dark:hover:border-white hover:ring-1
                                    hover:text-primary dark:hover:text-white
                                    dark:hover:bg-transparent text-gray-600 dark:text-gray-100
                                    h-14 rounded-xl px-8 py-2 text-base transition-all"
                                >
                                    بازگشت به خانه
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
