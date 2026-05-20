import { OrganizationList } from "@clerk/nextjs";
import { Building2 } from "lucide-react";

export default function OrgSelectionPage() {
  return (
    <div className="w-full max-w-sm flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Building2 className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Workspace
          </span>
        </div>
        <h1 className="font-sans text-2xl font-bold tracking-tight text-foreground">
          Select your workspace
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Choose an existing organisation or create a new one to get started with Resonance.
        </p>
      </div>

      {/* Clerk OrganizationList — styled to match the app */}
      <OrganizationList
        hidePersonal
        afterCreateOrganizationUrl="/app"
        afterSelectOrganizationUrl="/app"
        appearance={{
          elements: {
            rootBox: "w-full",
            cardBox: "w-full shadow-none border-0 bg-transparent",
            card: "shadow-none border-0 bg-transparent p-0",

            /* Hide Clerk's own header — we render our own above */
            header: "hidden",
            headerTitle: "hidden",
            headerSubtitle: "hidden",

            /* Org list items */
            organizationListPreviewItem:
              "rounded-xl border border-border bg-background hover:bg-accent transition-colors px-3 py-2.5 cursor-pointer",
            organizationListPreviewItemActionButton:
              "text-xs font-medium text-primary hover:text-primary/80 transition-colors",
            organizationPreviewAvatarBox: "size-8! rounded-lg!",
            organizationPreviewMainIdentifier:
              "text-sm font-semibold text-foreground",
            organizationPreviewSecondaryIdentifier:
              "text-xs text-muted-foreground",

            /* "Create organisation" button */
            createOrganizationButton:
              "w-full mt-3 h-10 rounded-xl border border-dashed border-border bg-background hover:bg-accent text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",

            /* Footer */
            footer: "hidden",
          },
        }}
      />
    </div>
  );
}
