import Constant from "../Network/Constant";
import API from "../Network/Api";
import DialogHelper from "../Helpers/DialogHelper";

export function SignIn(body, callback) {
  return (dispatch) => {
    dispatch({ type: Constant.LOGIN_REQUEST, body: body });
    return API.post("signin", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({ type: Constant.LOGIN_SUCCESS, payload: responseData });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.LOGIN_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error, false);
        dispatch({
          type: Constant.LOGIN_FAILURE,
          payload: error,
        });
      });
  };
}

export function SignUp(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.NEW_SIGNUP_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("signup", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.NEW_SIGNUP_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          DialogHelper.showAPIMessage(responseData);
          callback(responseData.data, false);
          dispatch({
            type: Constant.NEW_SIGNUP_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.NEW_SIGNUP_FAILURE,
          isLoading: false,
          payload: error,
        });
      });
  };
}

export function LogOut(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.LOGOUT_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("logout", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.LOGOUT_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          callback(responseData.data, false);
          dispatch({
            type: Constant.LOGOUT_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.LOGOUT_FAILURE,
          isLoading: false,
          payload: error,
        });
      });
  };
}

export function CheckUniqueUserData(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.CHECK_UNIQUE_USERDATA_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("checkEmailPhoneUsername", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.CHECK_UNIQUE_USERDATA_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          DialogHelper.showAPIMessage(responseData);
          callback(responseData.data, false);
          dispatch({
            type: Constant.CHECK_UNIQUE_USERDATA_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.CHECK_UNIQUE_USERDATA_FAILURE,
          isLoading: false,
          payload: error,
        });
      });
  };
}

export function uploadDocuments(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.UPLOAD_DOCUMENTS_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("uploadDocument", body, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.UPLOAD_DOCUMENTS_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          DialogHelper.showAPIMessage(responseData);
          callback(responseData.data, false);
          dispatch({
            type: Constant.UPLOAD_DOCUMENTS_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.UPLOAD_DOCUMENTS_FAILURE,
          status: error?.response?.status,
          isLoading: false,
          payload: error,
        });
      });
  };
}

export const setPersonalInfoList = (info) => ({
  type: Constant.SET_PERSONAL_INFO,
  payload: info,
});

export const setContactList = (contacts) => ({
  type: Constant.SET_CONTACTS,
  payload: contacts,
});

export const setDocumentList = (documents) => ({
  type: Constant.SET_DOCUMENTS,
  payload: documents,
});

export const clearSignUpList = () => ({
  type: Constant.CLEAR_SIGNUP_DATA,
});

export function VerifyCode(isFromForgotPassword, body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.VERIFY_CODE_REQUEST,
    });
    return API.post(
      isFromForgotPassword ? "forgotCodeVerify" : "codeVerify",
      body
    )
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.VERIFY_CODE_SUCCESS,
            payload: responseData,
          });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.VERIFY_CODE_FAILURE,
            payload: responseData,
          });
        }
        console.log("Errors", response);
      })
      .catch((error) => {
        console.log("Error", error);
        callback(error, false);
        dispatch({
          type: Constant.VERIFY_CODE_FAILURE,
          payload: error,
        });
      });
  };
}

export function ResendCode(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.RESEND_CODE_REQUEST,
    });
    return API.post("sendCode", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.RESEND_CODE_SUCCESS,
          });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.RESEND_CODE_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error, false);
        dispatch({
          type: Constant.RESEND_CODE_FAILURE,
          payload: error,
        });
      });
  };
}

export function UpdatePassword(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.RESEND_CODE_REQUEST,
    });
    return API.post("updatePassword", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.RESEND_CODE_SUCCESS,
          });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.RESEND_CODE_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error, false);
        dispatch({
          type: Constant.RESEND_CODE_FAILURE,
          payload: error,
        });
      });
  };
}

// export function userDetails(body, callback) {
//   return (dispatch) => {
//     dispatch({
//       type: Constant.USER_DETAILS_REQUEST,
//     });
//     return API.post("userDetail", body)
//       .then((response) => {
//         const responseData = response.data;
//         if (responseData.success === "yes" && responseData.data) {
//           callback(responseData, true);
//           dispatch({
//             type: Constant.USER_DETAILS_SUCCESS,
//           });
//         } else {
//           callback(responseData, false);
//           dispatch({
//             type: Constant.USER_DETAILS_FAILURE,
//             payload: responseData,
//           });
//         }
//       })
//       .catch((error) => {
//         callback(error, false);
//         dispatch({
//           type: Constant.USER_DETAILS_FAILURE,
//           payload: error,
//         });
//       });
//   };
// }

export function userDetails(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.USER_DETAILS_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("userDetail", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.USER_DETAILS_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          callback(responseData.data, false);
          dispatch({
            type: Constant.USER_DETAILS_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.USER_DETAILS_FAILURE,
          isLoading: false,
          payload: error,
        });
      });
  };
}

export function checkSocialId(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.CHECK_SOCIAL_ID_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("checkSocialId", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.CHECK_SOCIAL_ID_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          callback(responseData.data, false);
          dispatch({
            type: Constant.CHECK_SOCIAL_ID_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.CHECK_SOCIAL_ID_FAILURE,
          isLoading: false,
          status: error?.response?.status,
          payload: error,
        });
      });
  };
}

export function getGoogleVerificationToken(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.GET_GOOGLE_VERIFICATION_TOKEN_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("verifyGoogleToken", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.GET_GOOGLE_VERIFICATION_TOKEN_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          callback(responseData.data, false);
          dispatch({
            type: Constant.GET_GOOGLE_VERIFICATION_TOKEN_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.GET_GOOGLE_VERIFICATION_TOKEN_FAILURE,
          isLoading: false,
          status: error?.response?.status,
          payload: error,
        });
      });
  };
}
