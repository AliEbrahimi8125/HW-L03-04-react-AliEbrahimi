import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { loginSchema, registerSchema } from "./validation.js";
import CustomButton from "../../components/CustomButton/index.jsx";

const Login = () => {
  const { login, register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(isRegister ? registerSchema : loginSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = (data) => {
    setAuthError("");
    const result = isRegister
      ? registerUser(data.name, data.email, data.password)
      : login(data.email, data.password);

    if (result.error) {
      setAuthError(result.error);
      return;
    }

    reset();
    navigate("/");
  };

  const toggleMode = () => {
    setIsRegister((prev) => !prev);
    setAuthError("");
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-slate-800 p-8 rounded-xl shadow-xl w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">
          {isRegister ? "Create Account" : "Welcome Back"}
        </h1>

        {isRegister && (
          <div>
            <input
              type="text"
              placeholder="Name"
              {...register("name")}
              className="w-full p-3 rounded bg-slate-700 outline-none"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>
        )}

        <div>
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full p-3 rounded bg-slate-700 outline-none"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full p-3 rounded bg-slate-700 outline-none"
          />
          {errors.password && (
            <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        {authError && <p className="text-red-400 text-sm">{authError}</p>}

        <CustomButton type="submit" disabled={isSubmitting}>
          {isRegister ? "Sign Up" : "Login"}
        </CustomButton>

        <p className="text-center text-sm text-slate-400">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <CustomButton variant="ghost" onClick={toggleMode} className="w-auto inline p-0">
            {isRegister ? "Login" : "Register"}
          </CustomButton>
        </p>
      </form>
    </div>
  );
};

export default Login;
