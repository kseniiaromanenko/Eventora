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
      <header className="navbar bg-base-100 px-4 shadow-sm sm:px-8">
        <div className="mx-auto flex w-full max-w-7xl">
          <div className="flex-1">
            <Link to="/" className="text-2xl font-bold text-primary">
              Eventora
            </Link>
          </div>

          <nav>
            <Link to="/" className="btn btn-ghost [&.active]:btn-active">
              Events
            </Link>
          </nav>
        </div>
        <nav className="flex items-center gap-2">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button type="button" className="btn btn-ghost">
                Sign in
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button type="button" className="btn btn-primary">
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
