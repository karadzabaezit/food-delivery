import ru from "../../../locales/ru.json";

type Messages = typeof ru;

declare global {
  interface IntlMessages extends Messages {}

  interface TitleValue {
    title: string;
    value: string;
  }
}
