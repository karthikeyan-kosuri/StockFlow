import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Login({ className, ...props }: React.ComponentProps<"form">) {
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
          <div className="max-w-xs w-full">
            <form className={cn("flex flex-col gap-6", className)} {...props}>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Login to your account</h1>
                <p className="text-muted-foreground text-sm text-balance">
                  Enter your email below to login to your account
                </p>
              </div>
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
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
                  <Input id="password" type="password" required />
                </div>
                <Button type="submit" className="w-full cursor-pointer">
                  Login
                </Button>
                <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                  <span className="bg-background text-muted-foreground relative z-10 px-2">
                    Don&apos;t have an account?{" "}
                  </span>
                </div>
                <Button variant="outline" type="button" className="w-full cursor-pointer">
                  Sign up
                </Button>
              </div>
              <div className="text-center text-sm text-muted-foreground">
                By clicking continue, you agree to our<br></br>
                <a href="#" className="underline underline-offset-4 text-accent-foreground">
                Terms of service & Privacy policy
                </a>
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

export default Login;
