import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { registerSchema } from "../../schemas/authSchema";
import { registerUser } from "./authApi";
import { useAuthContext } from "../../context/AuthContext";
import GlassCard from "../../components/GlassCard";
import GradientButton from "../../components/GradientButton";

function RegisterPage() {
  const navigate = useNavigate();
  const { setUser } = useAuthContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      setUser(data);
      navigate("/dashboard");
    },
  });

  const onSubmit = (formData) => mutation.mutate(formData);

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#6366F1] opacity-20 blur-3xl animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#8B5CF6] opacity-20 blur-3xl animate-float-slower" />
      </div>

      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Create your account
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Start discovering opportunities
          </p>
        </div>

        <GlassCard hover={false}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-600">
                Full name
              </label>
              <input
                {...register("name")}
                placeholder="Your name"
                className="w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-2.5 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-transparent"
              />
              {errors.name && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-medium text-gray-600">Email</label>
              <input
                {...register("email")}
                placeholder="you@college.edu"
                className="w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-2.5 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-transparent"
              />
              {errors.email && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-medium text-gray-600">
                Password
              </label>
              <input
                {...register("password")}
                type="password"
                placeholder="••••••••"
                className="w-full bg-white/70 border border-gray-200 rounded-xl px-4 py-2.5 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40 focus:border-transparent"
              />
              {errors.password && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {mutation.isError && (
              <p className="text-rose-500 text-xs bg-rose-50 rounded-lg px-3 py-2">
                {mutation.error.response?.data?.message ||
                  "Registration failed"}
              </p>
            )}

            <GradientButton
              type="submit"
              disabled={mutation.isPending}
              className="w-full"
            >
              {mutation.isPending ? "Creating account..." : "Sign up"}
            </GradientButton>

            <p className="text-xs text-gray-500 text-center pt-1">
              Already have an account?{" "}
              <Link to="/login" className="text-[#6366F1] font-semibold">
                Log in
              </Link>
            </p>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

export default RegisterPage;
