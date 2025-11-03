import Constant from "../Network/Constant";
import API from "../Network/Api";

export function GetScheduledToday() {
  return (dispatch) => {
    dispatch({ type: Constant.GET_SCHEDULED_REQUEST });
    return API.get("employees/scheduledToday")
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          dispatch({
            type: Constant.GET_SCHEDULED_SUCCESS,
            payload: responseData,
          });
        } else {
          dispatch({
            type: Constant.GET_SCHEDULED_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        dispatch({
          type: Constant.GET_SCHEDULED_FAILURE,
          payload: error,
        });
      });
  };
}

export function GetAwayFromOffice() {
  return (dispatch) => {
    dispatch({ type: Constant.GET_AWAY_FROM_OFFICE_REQUEST });
    return API.get("employees/awayFromOffice")
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          dispatch({
            type: Constant.GET_AWAY_FROM_OFFICE_SUCCESS,
            payload: responseData,
          });
        } else {
          dispatch({
            type: Constant.GET_AWAY_FROM_OFFICE_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        dispatch({
          type: Constant.GET_AWAY_FROM_OFFICE_FAILURE,
          payload: error,
        });
      });
  };
}

export function GetAllEmployeeList(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.GET_ALL_EMPLOYEE_LIST_REQUEST,
      body: body,
      isLoading: true,
    });
    return API.post("employees/listing", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.GET_ALL_EMPLOYEE_LIST_SUCCESS,
            payload: responseData.data,
            isLoading: false,
          });
        } else {
          callback(responseData.data, false);
          dispatch({
            type: Constant.GET_ALL_EMPLOYEE_LIST_FAILURE,
            isLoading: false,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error.response, false);
        dispatch({
          type: Constant.GET_ALL_EMPLOYEE_LIST_FAILURE,
          isLoading: false,
          payload: error,
        });
      });
  };
}
