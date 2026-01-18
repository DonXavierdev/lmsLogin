import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import api from "../api/axios";
import { isAuthenticated } from "../auth/auth";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import loginTest from "@/assets/logintest2.png";
import apple from "@/assets/apple.png";
import google from "@/assets/google.png";
import facebook from "@/assets/facebook.png";

export default function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/register/", {
        username,
        password,
      });

      toast.success("Account created successfully");
      navigate("/login");
    } catch {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex items-center justify-center gap-10 h-screen">
      <div className="hidden md:block">
        <img src={loginTest} alt="Register" />
      </div>

      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Sign up</CardTitle>
            <CardDescription className="text-black text-md">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-700 hover:underline">
                Sign in
              </Link>
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Username</label>
                <Input
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  "Register"
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-6">
            <div className="flex items-center w-full text-sm text-gray-500">
              <div className="flex-grow border-t border-gray-300" />
              <span className="mx-4 whitespace-nowrap">
                Other sign up options
              </span>
              <div className="flex-grow border-t border-gray-300" />
            </div>

            <div className="flex gap-10">
              <img
                src={google}
                alt="Google"
                className="size-10 border-2 p-2 rounded-full"
              />
              <img
                src={facebook}
                alt="Facebook"
                className="size-10 border-2 p-2 rounded-full"
              />
              <img
                src={apple}
                alt="Apple"
                className="size-10 border-2 p-2 rounded-full"
              />
            </div>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
