import DialogHelper from "../Helpers/DialogHelper";
import Constant from "../Network/Constant";

const initialState = {
  userInfo: null,
  isLoading: false,
  logoutLoading: false,
  contactList: [],
  infoList: [],
  userData: [],
  documentList: [],
  documentFiles: [],
  isLoading: false,
  userClockStatus: 0,
};

export default (state = initialState, action) => {
  switch (action.type) {
    ///////////SIGN IN ///////////////////
    case Constant.LOGIN_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.LOGIN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        userData: action.payload.data,
        type: action.type,
        error: undefined,
      };

    case Constant.LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    ///////////////// CHECK SOCIAL ID ////////////////////
    case Constant.CHECK_SOCIAL_ID_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };
    case Constant.CHECK_SOCIAL_ID_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: undefined,
        userData: action.payload,
      };
    case Constant.CHECK_SOCIAL_ID_FAILURE:
      DialogHelper.showAPIMessage(action.payload);
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    ///////////////// GET GOOGLE VERIFICATION ////////////////////
    case Constant.GET_GOOGLE_VERIFICATION_TOKEN_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };
    case Constant.GET_GOOGLE_VERIFICATION_TOKEN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: undefined,
      };
    case Constant.GET_GOOGLE_VERIFICATION_TOKEN_FAILURE:
      DialogHelper.showAPIMessage(action.payload);
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    /////////////////SIGN UP////////////////////
    case Constant.NEW_SIGNUP_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };
    case Constant.NEW_SIGNUP_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        userData: action.payload,
        error: undefined,
      };
    case Constant.NEW_SIGNUP_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    /////////////////LOGOUT////////////////////
    case Constant.LOGOUT_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };
    case Constant.LOGOUT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: undefined,
      };
    case Constant.LOGOUT_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    /////////////////CHECK UNIQUE USERDATA////////////////////
    case Constant.CHECK_UNIQUE_USERDATA_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };
    case Constant.CHECK_UNIQUE_USERDATA_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: undefined,
      };
    case Constant.CHECK_UNIQUE_USERDATA_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    /////////////////UPLOAD DOCUMENTS///////////////////
    case Constant.UPLOAD_DOCUMENTS_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };
    case Constant.UPLOAD_DOCUMENTS_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        documentFiles: action.payload,
        error: undefined,
      };
    case Constant.UPLOAD_DOCUMENTS_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    /////////////////SET CONTACTS////////////////////
    case Constant.SET_CONTACTS:
      return {
        ...state,
        contactList: action.payload,
      };

    /////////////////SET DOCUMENTS////////////////////
    case Constant.SET_DOCUMENTS:
      return {
        ...state,
        documentList: action.payload,
      };

    /////////////////SET PERSONAL INFO////////////////////
    case Constant.SET_PERSONAL_INFO:
      return {
        ...state,
        infoList: action.payload,
      };

    /////////////////CLEAR SIGNUP LIST////////////////////
    case Constant.CLEAR_SIGNUP_DATA:
      return {
        ...state,
        infoList: [],
        documentList: [],
        contactList: [],
      };

    case Constant.VERIFY_CODE_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.VERIFY_CODE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        userInfo: action.payload.data,
        userData: action.payload.data,
        error: undefined,
      };

    case Constant.VERIFY_CODE_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    //////////RESEND CODE ///////////
    case Constant.RESEND_CODE_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.RESEND_CODE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: undefined,
      };

    case Constant.RESEND_CODE_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    //////////USER DETAILS///////////
    case Constant.USER_DETAILS_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.USER_DETAILS_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        userData: action?.payload,
        userClockStatus: action?.payload?.clock_status,
        error: undefined,
      };

    case Constant.USER_DETAILS_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    default:
      return state;
  }
};
