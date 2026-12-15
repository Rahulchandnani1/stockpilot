
export default function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">{title}</p>

        <div className="p-2 bg-blue-50 rounded-lg">
          <Icon size={20} className="text-blue-600" />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-slate-800 mt-4">
        {value}
      </h2>

      <p className="text-xs text-slate-500 mt-2">
        {subtitle}
      </p>
    </div>
  );
}