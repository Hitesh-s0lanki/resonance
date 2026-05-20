import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <SignUp
      forceRedirectUrl="/org-selection"
      appearance={{
        elements: {
          rootBox: "w-full max-w-sm",
          cardBox: "w-full shadow-none border-0 bg-transparent",
          card: "shadow-none border-0 bg-transparent p-0",
          headerTitle:
            "font-display text-2xl font-bold tracking-tight text-foreground",
          headerSubtitle: "text-sm text-muted-foreground",
          socialButtonsBlockButton:
            "border border-border bg-background hover:bg-muted text-foreground font-medium shadow-none rounded-lg transition-colors",
          socialButtonsBlockButtonText: "font-medium text-sm",
          dividerLine: "bg-border",
          dividerText: "text-muted-foreground text-xs",
          formFieldLabel: "text-sm font-medium text-foreground",
          formFieldInput:
            "border border-border bg-background rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-ring shadow-none transition-shadow",
          formFieldInputShowPasswordButton: "text-muted-foreground hover:text-foreground",
          formButtonPrimary:
            "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg shadow-none transition-colors",
          footerActionLink: "text-primary hover:text-primary/80 font-medium transition-colors",
          footerActionText: "text-muted-foreground text-sm",
          identityPreviewText: "text-foreground text-sm",
          identityPreviewEditButtonIcon: "text-primary",
          formResendCodeLink: "text-primary hover:text-primary/80 font-medium",
          alertText: "text-sm",
          formFieldErrorText: "text-destructive text-xs",
        },
        layout: {
          logoPlacement: "none",
        },
      }}
    />
  );
}
