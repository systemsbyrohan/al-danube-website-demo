import {
  AirVent, ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown, Clock, Cog, Droplets,
  Globe, Handshake, KeyRound, Mail, MapPin, MapPinned, Menu, MessageCircle, Phone, Sparkles, Star,
  UtensilsCrossed, Wrench, X, Zap, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  arrow: ArrowUpRight,
  arrowSide: ArrowRight,
  up: ArrowUp,
  down: ArrowDown,
  bolt: Zap,
  gear: Cog,
  drop: Droplets,
  snow: AirVent,
  wrench: Wrench,
  key: KeyRound,
  dish: UtensilsCrossed,
  handshake: Handshake,
  map: MapPinned,
  spark: Sparkles,
  star: Star,
  pin: MapPin,
  phone: Phone,
  mail: Mail,
  clock: Clock,
  chat: MessageCircle,
  check: Check,
  menu: Menu,
  close: X,
  chevron: ChevronDown,
  globe: Globe,
};

export default function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Svg = icons[name] ?? Sparkles;
  return <Svg aria-hidden="true" className={className} strokeWidth={1.5} absoluteStrokeWidth={false} />;
}
