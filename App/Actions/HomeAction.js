import Constant from "../Network/Constant";
import API from "../Network/Api";

export function AddAttendance(body, callback) {
  return (dispatch) => {
    dispatch({ type: Constant.ADD_ATTENDANCE_REQUEST, body: body });
    return API.post("addAttendance", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.ADD_ATTENDANCE_SUCCESS,
            payload: responseData,
          });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.ADD_ATTENDANCE_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error, false);
        dispatch({
          type: Constant.ADD_ATTENDANCE_FAILURE,
          payload: error,
        });
      });
  };
}

export function otherDocuments(body, callback) {
  return (dispatch) => {
    dispatch({ type: Constant.OTHER_DOCUMENTS_REQUEST, body: body });
    return API.post("otherDocuments", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.OTHER_DOCUMENTS_SUCCESS,
            payload: responseData,
          });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.OTHER_DOCUMENTS_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error, false);
        dispatch({
          type: Constant.OTHER_DOCUMENTS_FAILURE,
          payload: error,
        });
      });
  };
}

export function officeAnnouncements(body, callback) {
  return (dispatch) => {
    dispatch({
      type: Constant.OFFICE_ANNOUNCEMENTS_REQUEST,
      page: body.page,
      body: body,
    });
    return API.post("announcementsListing", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.OFFICE_ANNOUNCEMENTS_SUCCESS,
            page: body.page,
            payload: responseData,
          });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.OFFICE_ANNOUNCEMENTS_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error, false);
        dispatch({
          type: Constant.OFFICE_ANNOUNCEMENTS_FAILURE,
          payload: error,
        });
      });
  };
}

export function getDocuments(body, callback) {
  return (dispatch) => {
    dispatch({ type: Constant.GET_DOCUMENTS_REQUEST, body: body });
    return API.post("documentListing", body)
      .then((response) => {
        const responseData = response.data;
        if (responseData.success === "yes" && responseData.data) {
          callback(responseData, true);
          dispatch({
            type: Constant.GET_DOCUMENTS_SUCCESS,
            payload: responseData,
          });
        } else {
          callback(responseData, false);
          dispatch({
            type: Constant.GET_DOCUMENTS_FAILURE,
            payload: responseData,
          });
        }
      })
      .catch((error) => {
        callback(error, false);
        dispatch({
          type: Constant.GET_DOCUMENTS_FAILURE,
          payload: error,
        });
      });
  };
}
