/**
 * Gym owner login. Default seed account:
 *   owner@musclemania.gym / Admin@123
 */
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Dumbbell } from "lucide-react";
import { useAuth } from "../../hooks/useAuth.js";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const { user, loading, login, forgotPassword } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("owner@musclemania.gym");
  const [password, setPassword] = useState("Admin@123");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  if (!loading && user) return <Navigate to="/" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleforgotPassword(e) {
    e.preventDefault();
    setError("");
    try {
      debugger;
      await forgotPassword(forgotEmail, newPassword);
      setShowForgotModal(false);
      setForgotEmail("");
      setNewPassword("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <section className="gym-grid relative hidden flex-col justify-between overflow-hidden bg-ink p-12 lg:flex">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-orange-600/10 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-black">
            <Dumbbell />
          </div>
          <span className="font-display text-4xl text-white">
            Muscle Mania Gym
          </span>
        </div>
        <div className="relative max-w-md">
          <p className="font-display text-6xl leading-none text-white">
            Run the floor.
            <span className="block text-orange-500">Own the numbers.</span>
          </p>
          <p className="mt-6 text-zinc-400">
            Track members, collect monthly fees, and see who is paid up — all
            from one admin desk.
          </p>
        </div>
        <p className="relative text-xs uppercase tracking-[0.25em] text-zinc-600">
          Owner portal
        </p>
      </section>

      <section className="flex items-center justify-center bg-[#121216] px-4 py-10 sm:px-6 sm:py-16">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          <div className="mb-2 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-black">
              <Dumbbell size={20} />
            </div>
            <span className="font-display text-3xl text-white">
              Muscle Mania Gym
            </span>
          </div>
          <div>
            <p className="font-display text-4xl text-white sm:text-5xl">
              Welcome back
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Sign in to manage Muscle Mania Gym
            </p>
          </div>
          <Input
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && (
            <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={submitting}
          >
            {submitting ? "Signing in…" : "Sign in"}
          </Button>
          <p className="text-center text-sm text-zinc-400 underline">
            <button
              type="button"
              onClick={() => setShowForgotModal(true)}
              className="cursor-pointer hover:text-orange-500"
            >
              Forgot Password?
            </button>
          </p>
          <p className="text-center text-xs text-zinc-600">
            First run seed login is pre-filled. Change it in Settings after you
            sign in.
          </p>
        </form>
      </section>
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#121216] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-3xl text-white">
                Forgot Password
              </h2>

              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="text-2xl text-zinc-400 hover:text-white"
              >
                &times;
              </button>
            </div>

            <p className="mb-5 text-sm text-zinc-400">
              Enter your registered email address to reset your password.
            </p>

            <Input
              label="Email"
              type="email"
              required
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              placeholder="Enter your email"
            />
            <br />
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter your New Password"
                className="pr-10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 bottom-3 text-gray-500"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="flex-1 rounded-xl border border-zinc-700 px-4 py-3 text-zinc-400 hover:bg-zinc-800"
              >
                Cancel
              </button>

              <Button
                type="button"
                className="flex-1"
                onClick={(e) => handleforgotPassword(e)}
              >
                Reset Password
              </Button>
            </div>
            <br />
            {error && (
              <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                {error}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
