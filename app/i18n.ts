import i18n from "i18n-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

import en from "./en.json";
import hi from "./hi.json";

i18n.translations = {
  en,
  hi,
};

i18n.fallbacks = true;

// Load saved language
export const loadLanguage = async () => {
  const lang = await AsyncStorage.getItem("APP_LANGUAGE");
  if (lang) {
    i18n.locale = lang;
  } else {
    i18n.locale = "en"; // default
  }
};

export default i18n;