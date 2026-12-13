import {
  Accessibility, Award, BadgeCheck, BarChart3, BrainCircuit, BriefcaseBusiness, Clock, Code2, Coins, Compass,
  Component, Cpu, CreditCard, Database, Eye, FolderKanban, FolderOpen, Gauge, Globe, Globe2, GraduationCap,
  Handshake, HeartHandshake, Layers, LayoutDashboard, LifeBuoy, Lightbulb, Lock, MapPin, Megaphone,
  MessagesSquare, MousePointerClick, Network, PackageCheck, Palette, PenTool, RefreshCw, Rocket, Route, Search,
  Server, ShieldCheck, ShoppingCart, Smartphone, Smile, Sparkles, TrendingUp, UserCheck, Users, Workflow,
  Wrench, Zap,
} from 'lucide-react'

/**
 * Data files reference icons by name; this map keeps the bundle limited to
 * the icons actually used. Add a name here when a data file needs a new one.
 */
const icons = {
  Accessibility, Award, BadgeCheck, BarChart3, BrainCircuit, BriefcaseBusiness, Clock, Code2, Coins, Compass,
  Component, Cpu, CreditCard, Database, Eye, FolderKanban, FolderOpen, Gauge, Globe, Globe2, GraduationCap,
  Handshake, HeartHandshake, Layers, LayoutDashboard, LifeBuoy, Lightbulb, Lock, MapPin, Megaphone,
  MessagesSquare, MousePointerClick, Network, PackageCheck, Palette, PenTool, RefreshCw, Rocket, Route, Search,
  Server, ShieldCheck, ShoppingCart, Smartphone, Smile, Sparkles, TrendingUp, UserCheck, Users, Workflow,
  Wrench, Zap,
}

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] || Sparkles
  return <Cmp aria-hidden="true" {...props} />
}
