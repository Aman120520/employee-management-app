import AsyncStorage from "@react-native-async-storage/async-storage";
import Utils from "../Helpers/Utils";
import store from "../Store/Store";
import axios from "axios";

store.subscribe(listener);

function listener() {}

// Base API URL redacted for sample distribution. Replace with your API.
export const BASE_URl = "https://example.com/";

const fetchClient = () => {
  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const instance = axios.create(defaultOptions);
  instance.defaults.timeout = 30000;
  instance.interceptors.request.use(async (config) => {
    config.url = BASE_URl + config.url;
    var token = await AsyncStorage.getItem("@authorization_token");
    if (!Utils.isStringNull(token)) {
      config.headers["authorization-token"] = token;
    }
    return config;
  });
  return instance;
};

export default fetchClient();
