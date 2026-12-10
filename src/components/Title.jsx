import { glass } from "../ui";

function Title({ name = "", sub }) {
  const [first, ...rest] = name.trim().split(/\s+/);
  const highlighted = rest.join(" ");

  return (
    <div
      className={`flex w-full max-w-2xl flex-col items-center gap-1.5 rounded-3xl sm:rounded-full px-6 py-4 text-center text-white ${glass}`}
    >
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold break-words">
        {first}
        {highlighted && (
          <>
            {" "}
            <span className="bg-gradient-to-tl from-red-500 to-orange-300 bg-clip-text text-transparent">
              {highlighted}
            </span>
          </>
        )}
      </h2>
      {sub && <p className="text-sm sm:text-base text-gray-300">{sub}</p>}
    </div>
  );
}

export default Title;
