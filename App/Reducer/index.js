import { combineReducers } from "@reduxjs/toolkit";
import Authentication from "./Authentication";
import Constant from "../Network/Constant";
import { navigate } from "../Helpers/NavigationHelper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Home from "./Home";
import Employee from "./Employee";

const rootReducer = combineReducers({
  Authentication: Authentication,
  Home: Home,
  Employee: Employee,
});

export default (state, action) => {
  if (action.type === Constant.LOGOUT_REQUEST) {
    console.log("index reset");
    setTimeout(async function () {
      try {
        await AsyncStorage.clear();

        navigate("AuthenticationNavigator", {
          state: {
            routes: [
              {
                name: "SignInScreen",
              },
            ],
          },
        });
      } catch (error) {
        await AsyncStorage.clear();
        navigate("AuthenticationNavigator");
      }
    }, 500);
    state = undefined;
  } else if (
    action !== null &&
    action.hasOwnProperty("status") &&
    action.status !== undefined
  ) {
    if (action.status === 401) {
      console.log("401 resets");

      setTimeout(async function () {
        try {
          console.log("401 resets1");
          await AsyncStorage.clear();
          console.log("401 resets1");
          navigate("AuthenticationNavigator", {
            state: {
              routes: [
                {
                  name: "SignInScreen",
                },
              ],
            },
          });
        } catch (error) {
          await AsyncStorage.clear();
          navigate("AuthenticationNavigator");
        }
      }, 500);
    }
  }

  return rootReducer(state, action);
};
