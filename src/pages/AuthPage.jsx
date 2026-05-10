import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plane, Eye, EyeOff } from "lucide-react";
import useAuth from "../hooks/useAuth";

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

function Field({ label, type = "text", placeholder, value, onChange, showToggle }) {
  const [show, setShow] = useState(false);
  const inputType = showToggle ? (show ? "text" : "password") : type;

  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-[#374151] mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-[#F8FAFF] border border-[#E5E9F2] rounded-xl px-4 py-3 text-sm text-[#1A1A2E] placeholder-[#9CA3AF] outline-none focus:border-[#006CE4] focus:ring-2 focus:ring-[#006CE4]/15 hover:border-[#C7D4F0] transition-all duration-200 font-medium"
        />
        {showToggle && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}

const LoginForm = ({ onSwitch }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await login(form.email, form.password);
    setLoading(false);
    if (result.success) navigate("/");
    else setError(result.message);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-[#1A1A2E] mb-1">Welcome back</h2>
      <p className="text-sm text-[#6B7280] mb-6">Sign in to continue planning your trips</p>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl mb-4">
          <p className="text-xs text-[#EF4444] font-medium">{error}</p>
        </div>
      )}

      <Field label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Field label="Password" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} showToggle />

      <div className="flex justify-end -mt-2 mb-4">
        <button type="button" className="text-xs text-[#006CE4] hover:text-[#0057B8] font-semibold hover:underline">
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-[#006CE4] text-white text-sm font-bold rounded-xl hover:bg-[#0057B8] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-[#E5E9F2]" />
        <span className="text-xs text-[#9CA3AF] font-medium">or continue with</span>
        <div className="flex-1 h-px bg-[#E5E9F2]" />
      </div>

      <button
        type="button"
        className="w-full py-2.5 border border-[#E5E9F2] bg-white rounded-xl text-sm text-[#374151] font-semibold hover:border-[#C7D4F0] hover:bg-[#F8FAFF] transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
      >
        <GoogleIcon /> Continue with Google
      </button>

      <p className="mt-5 text-center text-sm text-[#6B7280]">
        Don't have an account?{" "}
        <button type="button" onClick={onSwitch} className="text-[#006CE4] font-bold hover:underline">
          Sign up free
        </button>
      </p>
    </form>
  );
};

const SignupForm = ({ onSwitch }) => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await register(form);
    setLoading(false);
    if (result.success) navigate("/");
    else setError(result.message);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-[#1A1A2E] mb-1">Create account</h2>
      <p className="text-sm text-[#6B7280] mb-6">Start planning your dream trips today</p>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl mb-4">
          <p className="text-xs text-[#EF4444] font-medium">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Field label="First name" placeholder="Alex" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
        <Field label="Last name" placeholder="Ray" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
      </div>
      <Field label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Field label="Password" placeholder="Min. 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} showToggle />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-[#006CE4] text-white text-sm font-bold rounded-xl hover:bg-[#0057B8] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed mt-1"
      >
        {loading ? "Creating account..." : "Create account"}
      </button>

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-[#E5E9F2]" />
        <span className="text-xs text-[#9CA3AF] font-medium">or continue with</span>
        <div className="flex-1 h-px bg-[#E5E9F2]" />
      </div>

      <button
        type="button"
        className="w-full py-2.5 border border-[#E5E9F2] bg-white rounded-xl text-sm text-[#374151] font-semibold hover:border-[#C7D4F0] hover:bg-[#F8FAFF] transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
      >
        <GoogleIcon /> Continue with Google
      </button>

      <p className="mt-5 text-center text-sm text-[#6B7280]">
        Already have an account?{" "}
        <button type="button" onClick={onSwitch} className="text-[#006CE4] font-bold hover:underline">
          Sign in
        </button>
      </p>
    </form>
  );
};

export default function AuthPage() {
  const [tab, setTab] = useState("login");

  return (
    <div className="min-h-screen bg-[#EEF2FF] flex items-center justify-center relative overflow-hidden px-4 py-8">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#006CE4]/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#003580]/6 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#006CE4]/4 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full max-w-4xl min-h-[560px] rounded-3xl overflow-hidden border border-[#E5E9F2] shadow-2xl">
        {/* Left panel */}
        <div
          className="hidden md:flex flex-col justify-between flex-1 p-10 relative overflow-hidden"
          style={{ background: "linear-gradient(145deg, #003580 0%, #005BB5 50%, #006CE4 100%)" }}
        >
          {/* Pattern overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.3) 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, rgba(255,255,255,0.2) 0%, transparent 50%)`,
            }}
          />
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full" />

          {/* Logo */}
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <Plane size={20} className="text-[#006CE4]" strokeWidth={2.5} />
            </div>
            <span className="text-white text-2xl font-bold tracking-tight">Traveloop</span>
          </div>

          {/* Tagline */}
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white leading-tight mb-4">
              Plan trips that feel like{" "}
              <span className="text-[#7EC8FF]">adventures</span>
            </h2>
            <p className="text-sm text-white/70 leading-relaxed max-w-[280px]">
              Build multi-city itineraries, track budgets, and share your journey with the world.
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex flex-col gap-2.5 relative z-10">
            {[
              { icon: "✈", text: "Multi-city trip planning" },
              { icon: "💰", text: "Budget tracking & insights" },
              { icon: "🗺", text: "Shareable itineraries" },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2.5 border border-white/15">
                <span className="text-base">{f.icon}</span>
                <span className="text-sm text-white/85 font-medium">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 bg-white px-8 py-10 flex flex-col justify-center">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-6 md:hidden">
            <div className="w-8 h-8 bg-[#006CE4] rounded-xl flex items-center justify-center">
              <Plane size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[#003580] text-lg font-bold">Traveloop</span>
          </div>

          {/* Tab switcher */}
          <div className="flex bg-[#F3F4F6] rounded-xl p-1 mb-7">
            {["login", "signup"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-200
                  ${tab === t
                    ? "bg-white text-[#1A1A2E] shadow-sm"
                    : "text-[#6B7280] hover:text-[#374151]"
                  }`}
              >
                {t === "login" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          {tab === "login"
            ? <LoginForm onSwitch={() => setTab("signup")} />
            : <SignupForm onSwitch={() => setTab("login")} />
          }
        </div>
      </div>
    </div>
  );
}
