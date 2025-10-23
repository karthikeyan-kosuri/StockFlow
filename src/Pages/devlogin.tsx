import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DevLogin({ className, ...props }: React.ComponentProps<"form">) {
  const [formdata, setformdata] = useState({
    email: "",
    password: "",
  });
  const [formStatus, setFormStatus] = useState<{
    submitted: boolean;
    success: boolean;
    message: string;
  }>({
    submitted: false,
    success: false,
    message: "",
  });
  const Navigate = useNavigate();
  //api base url
  const API_BASE_URL =
    import.meta.env.MODE === "production" ? "https://stockflow-n9d1.onrender.com": "http://localhost:3000";
  //handle change
  const handlechange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setformdata((prev) => ({ ...prev, [id]: value }));
  };
  //handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/dev/login`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(formdata),
        credentials: "include",
      });
      const data = await res.json();

      if (res.ok) {
        setFormStatus({
          submitted: true,
          success: true,
          message: "User registered successfully",
        });
        setTimeout(() => {
          Navigate("/devprofile");
        }, 1000);
      } else {
        setFormStatus({
          submitted: true,
          success: false,
          message: data.message || "Please enter valid details",
        });
      }
    } catch (error) {
      setFormStatus({
        submitted: false,
        success: false,
        message: "Something went wrong. Please try again later.",
      });
    }
    setformdata({
      email: "",
      password: ""
    });
  };
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md">
              <img src="/Logo.svg" alt="Logo" className="size-5"></img>
            </div>
            StockFlow
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="max-w-sm w-full">
            <form className={cn("flex flex-col gap-6", className)} {...props} onSubmit={handleSubmit}>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Login to your developer account</h1>
                <p className="text-muted-foreground text-sm text-balance">
                  Enter your email below to login to your account
                </p>
              </div>
              {formStatus.submitted && (
                <div
                  className={`${
                    formStatus.success
                      ? `text-green-500 border-green-500 bg-green-500/10`
                      : `text-red-500 border-red-500 bg-red-500/10`
                  } border rounded-lg items-center p-2 backdrop-blur-3xl`}
                >
                  {formStatus.message}
                </div>
              )}
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={formdata.email}
                    onChange={handlechange}
                  />
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input id="password" type="password" required value={formdata.password} onChange={handlechange}/>
                </div>
                <Button type="submit" className="w-full cursor-pointer">
                  Login
                </Button>
                <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                  <span className="bg-background text-muted-foreground relative z-10 px-2">
                    Don&apos;t have an account?{" "}
                  </span>
                </div>
                <Button variant="outline" type="button" className="w-full cursor-pointer" onClick={()=>{Navigate('/devsignup')}}>
                  Sign up
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <img 
        src="/cms.svg"
        alt="cms image"
        className="w-full max-w-md h-full max-h-md m-auto"
        />
      </div>
    </div>
  );
}

export default DevLogin;
