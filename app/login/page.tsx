import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";

async function signIn(formData: FormData) {
    "use server";

    const email = formData.get("email");
    const password = formData.get("password");

    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
        redirect("/login?error=missing");
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,

    });

    if (error) {
        redirect("/login?error=sign-in");
    }
    redirect("/");
}

type LoginPageProps = {
    searchParams: Promise<{ error?: String | string[] }>;
};

async function LoginError({ searchParams }: LoginPageProps) {
    const { error } = await searchParams;

    if (error === "missing") {
        return (
            <p role="alert" className="text-sm text-red-700">
                Enter your email and password.
            </p>
        );
    }

    if (error === "sign-in") {
        return (
            <p role="alert" className="text-sm text-red-700">
                Couldn’t sign in. Check your email and password and try again.
            </p>
        );
    }

    return null;
}

export default function LoginPage({ searchParams }: LoginPageProps) {

    return (
        <main className="grid main-h-dvh place-items-center bg-[#F7F7F5] px-4 text-neutral-900">
            <section className="w-full max-w-sm rounded-[20px] border border-neutral-200 bg-white p-6">
                <h1 className="text-2xl font-semibold">Sign In to Your  Command Center</h1>

                <form action={signIn} className="mt-6 space-y-4">
                    <label className="block text-sm font-medium">
                        Email
                        <input
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="mt-1 block w-full rounded-lg border border-neutral-300 px-3 py-2"
                        />
                    </label>

                    <label className="block text-sm font-medium">
                        Password
                        <input
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="mt-1 block w-full rounded-lg border border-neutral-300 px-3 py-2"
                        />
                    </label>

                    <Suspense fallback={null}>
                        <LoginError searchParams={searchParams} />
                    </Suspense>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-[#819883] px-4 py-2 font-medium text-neutral-950"
                    >
                        Sign in
                    </button>
                </form>
            </section>
        </main>
    );
}