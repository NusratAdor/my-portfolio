export default function Footer() {
    return (
        <footer className="w-full px-[12%] pt-20 pb-10">

            <div className="border-t border-gray-200 dark:border-white/10 pt-8">

                <div className="flex flex-col md:flex-row
                items-start md:items-center
                justify-between gap-8">

                    <div>

                        <h2 className="text-lg font-semibold">
                            Nusrat Jahan
                        </h2>

                        <p className="mt-2 text-sm text-gray-500 dark:text-white/45 max-w-md">
                            Full-stack developer focused on building
                            scalable and production-ready web applications.
                        </p>

                    </div>

                    <div className="flex items-center gap-5 text-sm">

                        <a href="https://github.com">
                            GitHub
                        </a>

                        <a href="https://linkedin.com">
                            LinkedIn
                        </a>

                        <a href="mailto:your@gmail.com">
                            Email
                        </a>

                    </div>

                </div>

                <div className="mt-10 pt-5
                border-t border-gray-100 dark:border-white/5
                text-xs text-gray-400 dark:text-white/25
                flex justify-between flex-col sm:flex-row gap-3">

                    <p>
                        © {new Date().getFullYear()} Nusrat Jahan
                    </p>

                    <p>
                        Built with Next.js & Tailwind CSS
                    </p>

                </div>

            </div>
        </footer>
    )
}