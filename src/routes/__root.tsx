import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";

export const Route = createRootRoute({
  component: RootLayout,

  notFoundComponent: () => (
    <main className="grid min-h-screen place-items-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary">404</h1>
        <p className="mt-4">Page not found</p>

        <Link to="/" className="btn btn-primary mt-6">
          Back to events
        </Link>
      </div>
    </main>
  ),
});

function RootLayout() {
  return (
    <>
      <header className="navbar sticky top-0 z-50 border-b border-violet-400/20 bg-slate-950/75 px-4 text-slate-100 shadow-lg shadow-black/20 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex w-full max-w-7xl items-center">
          <div className="flex-1">
            <Link
              to="/"
              className="flex items-center gap-2 text-2xl font-black tracking-tight text-indigo-700"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-base text-white shadow-lg shadow-indigo-200">
                E
              </span>
              <span className="hidden sm:inline">Eventora</span>
            </Link>
          </div>

          <nav className="flex items-center gap-1">
            <Link
              to="/"
              className="btn btn-ghost btn-sm rounded-full text-slate-200 hover:bg-white/10 [&.active]:bg-violet-500/20 [&.active]:text-violet-300"
            >
              Events
            </Link>
            <Link
              to="/dashboard"
              className="btn btn-ghost btn-sm rounded-full text-slate-200 hover:bg-white/10 [&.active]:bg-violet-500/20 [&.active]:text-violet-300"
            >
              Dashboard
            </Link>
          </nav>
        </div>
        <nav className="ml-2 flex items-center gap-2">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button type="button" className="btn btn-ghost text-slate-200">
                Sign in
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button
                type="button"
                className="btn btn-primary btn-sm rounded-full border-0 bg-gradient-to-r from-indigo-600 to-violet-600"
              >
                Sign up
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>
        </nav>
      </header>

      <Outlet />
    </>
  );
}
