import { ShoppingBag } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ title, subtitle, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
      <h3 className="text-xl font-semibold text-gray-600">{title}</h3>
      {subtitle && <p className="text-gray-400 mt-2">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
