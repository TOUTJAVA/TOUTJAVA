"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRightLeft,
  BrainCircuit,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Users,
  QrCode,
  Building,
  MessageSquare,
} from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { users } from "@/lib/data";

const menuItems = [
  { href: "/", label: "Tableau de Bord", icon: LayoutDashboard },
  { href: "/social", label: "Social", icon: Users },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/communities", label: "Communautés", icon: Building },
  { href: "/marketplace", label: "Place de Marché", icon: ShoppingBag },
  { href: "/verify-exchange", label: "Vérifier les Échanges", icon: QrCode },
  { href: "/ai-credits", label: "Crédits IA", icon: BrainCircuit },
  { href: "/vpn", label: "Services VPN", icon: ShieldCheck },
  { href: "/transfer", label: "Transfert d'Argent", icon: ArrowRightLeft },
];

function TJIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <path d="M20,20 H80 V35 H52.5 V80 H37.5 V35 H20 V20 Z" />
      <path d="M60,45 Q70,45 70,55 V80 H85 V55 C85,35 60,35 60,45 Z" />
    </svg>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const currentUser = users[0];

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <TJIcon className="w-8 h-8 text-primary" />
          <span className="font-bold text-lg text-primary group-data-[collapsible=icon]:hidden">TOUTJAVA</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href || (item.href === '/messages' && pathname.startsWith('/messages'))}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/settings'} tooltip="Paramètres">
                    <Link href="/settings">
                        <Settings />
                        <span>Paramètres</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center">
            <Avatar className="h-10 w-10">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="font-semibold text-sm">{currentUser.name}</span>
                <span className="text-xs text-muted-foreground">Utilisateur Premium</span>
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
