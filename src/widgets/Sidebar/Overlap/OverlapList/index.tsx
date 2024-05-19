import { FC } from "react";

interface Props {
  overlap: string;
  handleChange: (locale: "ru" | "tk") => void;
  handleCitySelect: (item: string) => void;
}
const cities = ["Turkmenabat", "Sakar", "Seydi", "Kerki"];
const languages = [
  { title: "Русский", value: "ru" },
  { title: "Turkmen", value: "tk" },
];

const Index: FC<Props> = ({ overlap, handleChange, handleCitySelect }) => {
  return (
    <ul className="flex flex-col text-base *:border-b *:border-gray-1 *:p-4 *:hover:cursor-pointer">
      {overlap === "language" &&
        languages.map(({ title, value }) => (
          <li
            key={value}
            className="flex items-center space-x-4 hover:bg-gray-2"
            onClick={() => {
              handleChange(value as "tk" | "ru");
            }}
          >
            {title}
          </li>
        ))}
      {overlap === "cities" &&
        cities.map((item) => (
          <li
            key={item}
            className="flex items-center space-x-4 hover:bg-gray-2"
            onClick={() => {
              handleCitySelect(item);
            }}
          >
            {item}
          </li>
        ))}
    </ul>
  );
};

export default Index;
