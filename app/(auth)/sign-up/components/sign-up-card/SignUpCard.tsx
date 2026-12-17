"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LogoMark } from "@/components/ui/Logo";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import { betterAuthClient } from "@/lib/integrations/better-auth";
import { toast } from "sonner";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

import { Caption } from "@/components/ui/Caption";
import { emailSchema } from "@/lib/extras/schemas/email";
import { nameSchema } from "@/lib/extras/schemas/name";
import { passwordSchema } from "@/lib/extras/schemas/password";
import { RoundSpinner } from "@/components/ui/spinner";

export const SignUpCard = () => {
  const router = useRouter();

  const [signUpError, setSignUpError] = useState<Error | null>(null);
  const { Field, handleSubmit, Subscribe } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      termsAndConditionsChecked: true,
    },
    onSubmit: async (value) => {
      const { name, email, password } = value.value;
      try {
        const { error } = await betterAuthClient.signUp.email({
          name,
          email,
          password,
        });
        if (error) {
          const msg = error?.message || 'Unable to sign up currently';
          toast.error(msg);
          setSignUpError(new Error(msg));
          return;
        }
        // If /feeds route exists, redirect
        router.push('/feeds');
      } catch {
        toast.error('An unexpected error occurred during signup.');
        setSignUpError(new Error('An unexpected error occurred during signup.'));
      }
    },
  });
  return (
    <Card className="reveal w-full max-w-md rounded-2xl border-border bg-card shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3"><LogoMark className="h-11 w-11" /><CardTitle className="text-2xl font-bold tracking-tight">Create an account</CardTitle></div>
        <CardDescription>Join DevLedger — technology news and discussion for engineers.</CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        <form
          className="flex flex-col items-stretch gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleSubmit();
          }}
        >
          {/* Name Field */}
          <Field
            name="name"
            validators={{
              onSubmit: (value) => {
                const { error } = nameSchema.safeParse(value.value);
                if (error && error.errors.length > 0) {
                  return error.errors[0].message;
                }
              },
            }}
          >
            {(field) => {
              return (
                <div className="flex flex-col items-stretch gap-2">
                  <Label htmlFor={field.name}>Name</Label>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    type="text"
                    placeholder="Name"
                    autoComplete="name"
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors?.length > 0 && (
                    <Caption variant="error">
                      {field.state.meta.errors.join(" | ")}
                    </Caption>
                  )}
                </div>
              );
            }}
          </Field>
          {/* Email Field */}
          <Field
            name="email"
            validators={{
              onSubmit: (value) => {
                const { error } = emailSchema.safeParse(value.value);
                if (error && error.errors.length > 0) {
                  return error.errors[0].message;
                }
              },
            }}
          >
            {(field) => {
              return (
                <div className="flex flex-col items-stretch gap-2">
                  <Label htmlFor={field.name}>Email</Label>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors?.length > 0 && (
                    <Caption variant="error">
                      {field.state.meta.errors.join(" | ")}
                    </Caption>
                  )}
                </div>
              );
            }}
          </Field>
          {/* Password Field */}
          <Field
            name="password"
            validators={{
              onSubmit: (value) => {
                const { error } = passwordSchema.safeParse(value.value);
                if (error && error.errors.length > 0) {
                  return error.errors[0].message;
                }
              },
            }}
          >
            {(field) => {
              return (
                <div className="flex flex-col items-stretch gap-2">
                  <Label htmlFor={field.name}>Password</Label>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    type="password"
                    placeholder="Password"
                    autoComplete="new-password"
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors?.length > 0 && (
                    <Caption variant="error">
                      {field.state.meta.errors.join(" | ")}
                    </Caption>
                  )}
                </div>
              );
            }}
          </Field>
          <Field
            name="termsAndConditionsChecked"
            validators={{
              onSubmit: (value) => {
                if (!value.value) {
                  return "You've to agree to our Terms of Service and Privacy Policy";
                }
              },
            }}
          >
            {(field) => {
              return (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={field.name}
                    name={field.name}
                    checked={field.state.value}
                    onBlur={field.handleBlur}
                    onCheckedChange={(e) => {
                      if (e !== "indeterminate") {
                        field.handleChange(e);
                      } else {
                        field.handleChange(false);
                      }
                    }}
                  />
                  <label
                    htmlFor={field.name}
                    className={cn(
                      "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                      field.state.meta.errors.length > 0 && "text-destructive"
                    )}
                  >
                    Accept terms and conditions
                  </label>
                </div>
              );
            }}
          </Field>
          <Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
          >
            {([canSubmit, isSubmitting]) => (
              <Button type="submit" disabled={!canSubmit || isSubmitting}>
                {isSubmitting && <RoundSpinner />}
                Sign Up
              </Button>
            )}
          </Subscribe>
        </form>
      </CardContent>
      <Separator />
      {signUpError !== null && (
        <>
          <CardContent>
            <Caption variant="error">{signUpError.message}</Caption>
          </CardContent>
          <Separator />
        </>
      )}
      <CardContent className="py-2">
        Already have an account?{" "}
        <Link
          href="/log-in"
          className="hover:underline hover:underline-offset-4 text-primary"
        >
          <span className=" text-primary p-2 ">Login</span>
        </Link>
      </CardContent>
    </Card>
  );
};
