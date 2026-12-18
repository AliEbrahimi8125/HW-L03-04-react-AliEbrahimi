const DataCard = ({ label, value, color = "text-white" }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-xl">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
};

export default DataCard;
