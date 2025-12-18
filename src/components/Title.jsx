const Title = ({ title, description }) => {
  return (
    <div className="flex flex-col items-center mb-8">
      <h3 className="text-2xl font-bold text-gray-800"> {title} </h3>
      <p className="text-gray-600 mt-2 text-center max-w-[540px]">
        {" "}
        {description}{" "}
      </p>
    </div>
  );
};

export default Title;
