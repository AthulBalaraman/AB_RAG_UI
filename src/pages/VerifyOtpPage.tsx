import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import SpaceBackground from "@/components/3d/SpaceBackground";
import { verifyOtp } from "@/lib/auth";

export default function VerifyOtpPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const code = otp.join("");
    if (code.length < 6) { setError("Please enter the full 6-digit code"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const result = verifyOtp(email, code);
    setLoading(false);
    if (result.success) {
      navigate(`/reset-password?email=${encodeURIComponent(email)}`);
    } else {
      setError(result.error || "Invalid code");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden hero-gradient grid-bg">
      <SpaceBackground />
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6 }} className="relative z-10 w-full max-w-md mx-4">
        <div className="glass-card p-8 rounded-2xl shadow-neon-violet">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="h-7 w-7 text-neon-pink" />
            <span className="text-2xl font-bold neon-text">AB-RAG</span>
          </div>

          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, hsl(var(--neon-pink) / 0.15), hsl(var(--neon-violet) / 0.15))", border: "1px solid hsl(var(--neon-pink) / 0.3)" }}>
              <ShieldCheck className="h-8 w-8 text-neon-pink" />
            </div>
          </div>

          <h2 className="text-xl font-bold text-foreground text-center mb-1">Enter verification code</h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            We sent a 6-digit code to <span className="text-foreground font-medium">{email}</span>
          </p>
          <p className="text-xs text-muted-foreground text-center mb-6">(Use <span className="text-primary font-mono">123456</span> for demo)</p>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm text-center">{error}</motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center gap-3">
              {otp.map((digit, i) => (
                <motion.input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value.replace(/\D/, ""))}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-12 h-14 text-center text-xl font-bold rounded-xl bg-muted/30 border border-border/50 text-foreground focus:outline-none focus:border-primary focus:shadow-neon-pink transition-all"
                />
              ))}
            </div>
            <Button type="submit" variant="neon" className="w-full" disabled={loading}>
              {loading ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" /> : "Verify Code"}
            </Button>
          </form>

          <Link to="/forgot-password" className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
