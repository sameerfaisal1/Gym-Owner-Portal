/** Gym profile, default monthly fee, owner account, and password. */
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth.js";
import { settingsService } from "../../services/settingsService.js";
import { authService } from "../../services/authService.js";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";

export default function Settings() {
  const { settings, refreshSettings, user, setUser } = useAuth();
  const [gym, setGym] = useState(settings);
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  useEffect(() => {
    if (settings) setGym(settings);
  }, [settings]);
  useEffect(() => {
    if (user) setProfile({ name: user.name, email: user.email });
  }, [user]);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!gym) return <p className="text-zinc-500">Loading settings…</p>;

  async function saveGym(e) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await settingsService.update(gym);
      setGym(data);
      await refreshSettings();
      setMessage("Gym settings saved.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveProfile(e) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await authService.updateProfile(profile);
      setUser(data);
      setMessage("Owner profile saved.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function savePassword(e) {
    e.preventDefault();
    setError("");
    try {
      await authService.updatePassword(passwords);
      setPasswords({ currentPassword: "", newPassword: "" });
      setMessage("Password updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 animate-fade-up">
      {message && (
        <p className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400">
          {message}
        </p>
      )}
      {error && (
        <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
          {error}
        </p>
      )}

      <form
        onSubmit={saveGym}
        className="space-y-4 rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-6"
      >
        <h2 className="font-display text-2xl text-white sm:text-3xl">
          Gym profile
        </h2>
        <Input
          label="Gym name"
          value={gym.gymName}
          onChange={(e) => setGym({ ...gym, gymName: e.target.value })}
        />
        <Input
          label="Address"
          value={gym.address || ""}
          onChange={(e) => setGym({ ...gym, address: e.target.value })}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Phone"
            value={gym.phone || ""}
            onChange={(e) => setGym({ ...gym, phone: e.target.value })}
          />
          <Input
            label="Email"
            value={gym.email || ""}
            onChange={(e) => setGym({ ...gym, email: e.target.value })}
          />
          <Input
            label="Default monthly fee"
            type="number"
            value={gym.defaultMonthlyFee}
            onChange={(e) =>
              setGym({ ...gym, defaultMonthlyFee: e.target.value })
            }
          />
          <Input
            label="Currency"
            value={gym.currency}
            onChange={(e) => setGym({ ...gym, currency: e.target.value })}
          />
        </div>
        <Button type="submit">Save gym settings</Button>
      </form>

      <form
        onSubmit={saveProfile}
        className="space-y-4 rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-6"
      >
        <h2 className="font-display text-2xl text-white sm:text-3xl">
          Owner account
        </h2>
        <Input
          label="Name"
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
        />
        <Input
          label="Email"
          type="email"
          value={profile.email}
          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        />
        <Button type="submit">Save profile</Button>
      </form>

      <form
        onSubmit={savePassword}
        className="space-y-4 rounded-2xl border border-white/10 bg-[#121216] p-4 sm:p-6"
      >
        <h2 className="font-display text-2xl text-white sm:text-3xl">
          Change password
        </h2>
        <Input
          label="Current password"
          type="password"
          value={passwords.currentPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, currentPassword: e.target.value })
          }
        />
        <Input
          label="New password"
          type="password"
          value={passwords.newPassword}
          onChange={(e) =>
            setPasswords({ ...passwords, newPassword: e.target.value })
          }
        />
        <Button type="submit">Update password</Button>
      </form>
    </div>
  );
}
