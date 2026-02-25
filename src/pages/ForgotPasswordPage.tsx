import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SpaceBackground from "@/components/3d/SpaceBackground";
import { resetPassword } from "@/lib/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const result = resetPassword(email);
    setLoading(false);
    if (result.success) {
      navigate(`/verify-otp?email=${encodeURIComponent(email)}`);
    } else {
      setError(result.error || "Failed to send reset code");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden hero-gradient grid-bg">
      <SpaceBackground />
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6 }} className="relative z-10 w-full max-w-md mx-4">
        <div className="glass-card p-8 rounded-2xl shadow-neon-pink">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Zap className="h-7 w-7 text-neon-pink" />
            <span className="text-2xl font-bold neon-text">AB-RAG</span>
          </div>
          <h2 className="text-xl font-bold text-foreground text-center mb-1">Forgot password?</h2>
          <p className="text-sm text-muted-foreground text-center mb-6">Enter your email to receive a reset code</p>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm text-center">{error}</motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10 bg-muted/30 border-border/50" required />
            </div>
            <Button type="submit" variant="neon" className="w-full" disabled={loading}>
              {loading ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" /> : "Send Reset Code"}
            </Button>
          </form>

          <Link to="/login" className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
