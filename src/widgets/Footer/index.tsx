import { FC } from "react";
import { useTranslations } from "next-intl";

import { LocationIcon, MessageIcon, PhoneIcon } from "@/icons";

interface Props {
};

const Index: FC<Props> = () => {

  const t = useTranslations();

  const contacts = [
    { icon: <PhoneIcon width={32} height={32} />, title: "MainPage.phone", subtitle: "+99364958474" },
    { icon: <MessageIcon width={32} height={32} />, title: "MainPage.email", subtitle: "salam_yurt@mail.ru" },
    { icon: <LocationIcon width={32} height={32} />, title: "MainPage.address", subtitle: "microraynon choto tam" },
  ];

  const links = ["MainPage.about", "MainPage.advertisement", "MainPage.collab", "MainPage.feedback"];

  return (
    <footer className="bg-gray-3 w-full px-40 py-14 z-[2000] shadow-2xl h-64">
      <div className="flex flex-col space-y-8 max-w-[1440px] mx-auto">
        <div className="flex justify-between space-x-6">
          {contacts.map(({ icon, title, subtitle }) => (
            <div key={title} className="flex space-x-3">
              {icon}
              <div>
                <p className="text-text-4">{t(title as any)}</p>
                <p>{subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="py-6 border-t border-gray-2">
          <ul className="flex space-x-8">
            {links.map((link) => (
              <li key={link}>{t(link as any)}</li>
            ))}
            <li className="flex-1 text-end">© 2023-2024. {t('MainPage.rights')}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Index;
