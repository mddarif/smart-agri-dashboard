const InfoCard = ({ title, value, image, color }) => {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-lg shadow bg-white dark:bg-gray-700`}>
      <img src={image} alt={title} className="w-14 h-14" />
      <div>
        <p className="text-gray-500 dark:text-gray-300">{title}</p>
        <h3 className={`text-xl font-bold ${color}`}>{value}</h3>
      </div>
    </div>
  );
};

export default InfoCard;
