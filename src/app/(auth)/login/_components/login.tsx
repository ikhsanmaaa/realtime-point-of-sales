"use client";

import FormInput from "@/components/common/form-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import {
  INITIAL_LOGIN_FORM,
  INITIAL_STATE_LOGIN_FORM,
} from "@/constants/auth-constant";
import { LoginForm, loginSchemaForm } from "@/validations/auth-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { login } from "../action";
import { Check, Copy, KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";

const DEMO_ACCOUNTS = [
  { role: "Admin", email: "admin@gmail.com", password: "admin123" },
  { role: "Kitchen", email: "kitchen@gmail.com", password: "kitchen" },
];

export function Login() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedKey(key);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedKey(null), 1500);
  };
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchemaForm),
    defaultValues: INITIAL_LOGIN_FORM,
  });

  const [loginState, loginAction, isPendingLogin] = useActionState(
    login,
    INITIAL_STATE_LOGIN_FORM,
  );

  const onSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });
    startTransition(() => {
      loginAction(formData);
    });
  });

  useEffect(() => {
    if (loginState?.status === "error") {
      toast.error("Login Failed", {
        description: loginState.errors?._form?.[0],
      });
      startTransition(() => {
        loginAction(null);
      });
    }
  }, [loginState]);

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Welcome</CardTitle>
        <CardDescription>Login to access all feature</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={onSubmit} className="space-y-4">
            <FormInput
              form={form}
              name="email"
              label="email"
              placeholder="insert email here"
              type="email"
            />
            <FormInput
              form={form}
              name="password"
              label="password"
              placeholder="*****"
              type="password"
            />
            <div className="flex items-center gap-2">
              <Button type="submit" className="flex-1">
                {isPendingLogin ? <Loader2 className="animate-spin" /> : "Login"}
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button type="button" variant="outline">
                    <KeyRound className="size-4" />
                    Demo Accounts
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Demo Accounts</DialogTitle>
                    <DialogDescription>
                      Use one of the accounts below to sign in.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3">
                    {DEMO_ACCOUNTS.map((account) => (
                      <div
                        key={account.email}
                        className="rounded-lg border p-3 space-y-2"
                      >
                        <p className="text-sm font-semibold">{account.role}</p>
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="text-muted-foreground">Email:</span>
                          <div className="flex items-center gap-1.5">
                            <code className="rounded bg-muted px-2 py-0.5 text-xs">
                              {account.email}
                            </code>
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="size-7"
                              aria-label={`Copy ${account.role} email`}
                              onClick={() =>
                                handleCopy(account.email, `${account.role}-email`)
                              }
                            >
                              {copiedKey === `${account.role}-email` ? (
                                <Check className="size-3.5 text-green-600" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                            </Button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="text-muted-foreground">
                            Password:
                          </span>
                          <div className="flex items-center gap-1.5">
                            <code className="rounded bg-muted px-2 py-0.5 text-xs">
                              {account.password}
                            </code>
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="size-7"
                              aria-label={`Copy ${account.role} password`}
                              onClick={() =>
                                handleCopy(
                                  account.password,
                                  `${account.role}-pass`,
                                )
                              }
                            >
                              {copiedKey === `${account.role}-pass` ? (
                                <Check className="size-3.5 text-green-600" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
