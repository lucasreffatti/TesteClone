import { Search, Menu, X, ChevronRight, Phone, Mail, ArrowRight, Play, ArrowUpRight, MapPin, Globe } from "lucide-react";

export const Icons = {
  Search,
  Menu,
  Close: X,
  ChevronRight,
  Phone,
  Mail,
  ArrowRight,
  Play,
  ArrowUpRight,
  Globe,
  Facebook: Globe,
  Instagram: Globe,
  Linkedin: Globe,
  MapPin,
  Logo: (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M15 10H25V30H15V10Z" fill="currentColor" />
      <path d="M35 30L45 10L55 30H35ZM40 20H50" fill="currentColor" />
      <path d="M65 10C70.5228 10 75 14.4772 75 20C75 25.5228 70.5228 30 65 30H60V10H65Z" fill="currentColor" />
      <path d="M85 20C85 14.4772 89.4772 10 95 10C100.523 10 105 14.4772 105 20C105 25.5228 100.523 30 95 30C89.4772 30 85 25.5228 85 20Z" fill="currentColor" />
    </svg>
  ),
};
