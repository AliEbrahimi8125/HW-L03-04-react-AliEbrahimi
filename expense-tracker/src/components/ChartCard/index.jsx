const ChartCard = ({ title, empty, children }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-xl">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      {empty ? (
        <p className="text-slate-400">{empty}</p>
      ) : (
        <div style={{ width: "100%", height: 300 }}>{children}</div>
      )}
    </div>
  );
};

export default ChartCard;
