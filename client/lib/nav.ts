import {
  LayoutDashboard,
  MessageSquare,
  Mail,
  Users,
  Megaphone,
  FileText,
  ScrollText,
  KeyRound,
  Webhook,
  CreditCard,
  Wallet,
  BarChart3,
  Settings,
  BookOpen,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Messaging",
    items: [
      { title: "Send SMS", href: "/dashboard/send-sms", icon: MessageSquare },
      { title: "Send Email", href: "/dashboard/send-email", icon: Mail },
      { title: "Contacts", href: "/dashboard/contacts", icon: Users },
      { title: "Campaigns", href: "/dashboard/campaigns", icon: Megaphone },
      { title: "Templates", href: "/dashboard/templates", icon: FileText },
    ],
  },
  {
    label: "Developers",
    items: [
      { title: "Delivery Logs", href: "/dashboard/logs", icon: ScrollText },
      { title: "API Keys", href: "/dashboard/api-keys", icon: KeyRound },
      { title: "Webhooks", href: "/dashboard/webhooks", icon: Webhook },
      { title: "Documentation", href: "/dashboard/documentation", icon: BookOpen },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Billing", href: "/dashboard/billing", icon: CreditCard },
      { title: "Payments", href: "/dashboard/payments", icon: Wallet },
      { title: "Usage Stats", href: "/dashboard/usage", icon: BarChart3 },
      { title: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
]
