"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { OrganizationSwitcher, UserButton, useClerk } from "@clerk/nextjs";
import {
  type LucideIcon,
  Home,
  LayoutGrid,
  AudioLines,
  Volume2,
  Settings,
  Headphones,
} from "lucide-react";
import Link from "next/link";
import { UsageContainer } from "@/features/billing/components/usage-container";
import { VoiceCreateDialog } from "@/features/voices/components/voice-create-dialog";
import { useState } from "react";

interface MenuItem {
  title: string;
  url?: string;
  icon: LucideIcon;
  onClick?: () => void;
}

interface NavSectionProps {
  label?: string;
  items: MenuItem[];
  pathname: string;
}

function NavSection({ label, items, pathname }: NavSectionProps) {
  return (
    <SidebarGroup>
      {label && (
        <SidebarGroupLabel className="text-[13px] uppercase text-sidebar-foreground/50">
          {label}
        </SidebarGroupLabel>
      )}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild={!!item.url}
                isActive={
                  item.url
                    ? item.url === "/app"
                      ? pathname === "/app"
                      : pathname.startsWith(item.url)
                    : false
                }
                onClick={item.onClick}
                tooltip={item.title}
                className="h-9 px-3 py-2 text-[13px] tracking-tight font-medium border border-transparent data-[active=true]:border-sidebar-border data-[active=true]:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),inset_0px_0px_0px_1px_rgba(255,255,255,0.06)]"
              >
                {item.url ? (
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                ) : (
                  <>
                    <item.icon />
                    <span>{item.title}</span>
                  </>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const clerk = useClerk();
  const [voiceDialogOpen, setVoiceDialogOpen] = useState(false);

  const mainMenuItems: MenuItem[] = [
    {
      title: "Dashboard",
      url: "/app",
      icon: Home,
    },
    {
      title: "Explore voices",
      url: "/app/voices",
      icon: LayoutGrid,
    },
    {
      title: "Text to speech",
      url: "/app/text-to-speech",
      icon: AudioLines,
    },
    {
      title: "Voice cloning",
      icon: Volume2,
      onClick: () => setVoiceDialogOpen(true),
    },
  ];

  const othersMenuItems: MenuItem[] = [
    {
      title: "Settings",
      icon: Settings,
      onClick: () => clerk.openOrganizationProfile(),
    },
    {
      title: "Help and support",
      url: "mailto:hiteshsolanki4623@gmail.com",
      icon: Headphones,
    },
  ];

  return (
    <>
      <VoiceCreateDialog
        open={voiceDialogOpen}
        onOpenChange={setVoiceDialogOpen}
      />
      <Sidebar collapsible="icon">
        <SidebarHeader className="flex flex-col gap-4 pt-4">
          <div className="flex items-center gap-2 pl-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:pl-0">
            <Link href="/app" className="flex items-center gap-2 shrink-0">
              <Image
                src="/logo.svg"
                alt="Resonance"
                width={32}
                height={32}
                className="rounded-sm"
              />
              <span className="group-data-[collapsible=icon]:hidden font-semibold text-lg tracking-tighter text-sidebar-foreground">
                Resonance
              </span>
            </Link>
            <SidebarTrigger className="ml-auto lg:hidden" />
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <OrganizationSwitcher
                hidePersonal
                fallback={
                  <Skeleton className="h-8.5 w-full group-data-[collapsible=icon]:size-8 rounded-md border border-sidebar-border bg-sidebar-accent" />
                }
                appearance={{
                  variables: {
                    colorForeground: "#000000",
                    colorMutedForeground: "#4b5563",
                    colorBackground: "#ffffff",
                  },
                  elements: {
                    rootBox:
                      "w-full! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:flex! group-data-[collapsible=icon]:justify-center!",

                    organizationSwitcherTrigger:
                      "w-full! justify-between! bg-sidebar-accent! border! border-sidebar-border! rounded-md! pl-1! pr-2! py-1! gap-3! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:p-1! shadow-none! hover:bg-sidebar-accent/80!",

                    organizationPreview: "gap-2!",
                    organizationPreviewAvatarBox: "size-6! rounded-sm!",

                    /**
                     * Keep this ONLY for the sidebar trigger.
                     * Do not force sidebar foreground globally unless you override popover below.
                     */
                    organizationPreviewTextContainer:
                      "text-xs! tracking-tight! font-medium! group-data-[collapsible=icon]:hidden!",

                    organizationPreviewMainIdentifier:
                      "text-[13px]! text-sidebar-foreground!",

                    organizationSwitcherTriggerIcon:
                      "size-4! text-sidebar-foreground/60! group-data-[collapsible=icon]:hidden!",

                    /**
                     * Important part: force every organization preview inside popover to black.
                     */
                    organizationSwitcherPopoverCard:
                      "bg-white! text-black! border! border-gray-200! shadow-lg! [&_.cl-organizationPreviewMainIdentifier]:text-black! [&_.cl-organizationPreviewSecondaryIdentifier]:text-gray-600! [&_.cl-organizationPreviewTextContainer]:text-black!",

                    organizationSwitcherPopoverActionButton:
                      "text-black! hover:bg-gray-100!",
                    organizationSwitcherPopoverActionButtonText: "text-black!",
                    organizationSwitcherPopoverActionButtonIcon: "text-black!",
                    organizationSwitcherPopoverFooter: "bg-white! text-black!",
                  },
                }}
              />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <div className="border-b border-dashed border-sidebar-border" />
        <SidebarContent>
          <NavSection items={mainMenuItems} pathname={pathname} />
          <NavSection
            label="Others"
            items={othersMenuItems}
            pathname={pathname}
          />
        </SidebarContent>
        <div className="border-b border-dashed border-sidebar-border" />
        <SidebarFooter className="gap-3 py-3">
          <UsageContainer />
          <SidebarMenu>
            <SidebarMenuItem>
              <UserButton
                showName
                fallback={
                  <Skeleton className="h-8.5 w-full group-data-[collapsible=icon]:size-8 rounded-md border border-sidebar-border bg-sidebar-accent" />
                }
                appearance={{
                  elements: {
                    rootBox:
                      "w-full! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:flex! group-data-[collapsible=icon]:justify-center!",
                    userButtonTrigger:
                      "w-full! justify-between! bg-sidebar-accent! border! border-sidebar-border! rounded-md! pl-1! pr-2! py-1! shadow-none! hover:bg-sidebar-accent/80! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:p-1! group-data-[collapsible=icon]:after:hidden!",
                    userButtonBox: "flex-row-reverse! gap-2!",
                    userButtonOuterIdentifier:
                      "text-[13px]! tracking-tight! font-medium! text-sidebar-foreground! pl-0! group-data-[collapsible=icon]:hidden!",
                    userButtonAvatarBox: "size-6!",
                  },
                }}
              />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </>
  );
}
