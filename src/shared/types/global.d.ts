import ru from "../../../locales/ru.json";

type Messages = typeof ru;

declare global {
  interface IntlMessages extends Messages {}
}
