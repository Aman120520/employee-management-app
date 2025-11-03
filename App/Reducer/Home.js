import Constant from "../Network/Constant";

const initialState = {
  isLoading: false,
  userData: [],
  clockStatus: [],
  otherDocumentsData: [],
  officeAnnouncementsData: [],
  announcementsLoading: false,
  announcementsPage: 1,
  announcementsTotalPage: 100,
  documentsData: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    ///////////ADD_ATTENDANCE///////////////////
    case Constant.ADD_ATTENDANCE_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.ADD_ATTENDANCE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        clockStatus: action?.payload?.data?.clock_status,
        error: undefined,
      };

    case Constant.ADD_ATTENDANCE_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    ///////////GENERAL SETTINGS///////////////////
    case Constant.OTHER_DOCUMENTS_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.OTHER_DOCUMENTS_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        otherDocumentsData: action?.payload?.data,
        error: undefined,
      };

    case Constant.OTHER_DOCUMENTS_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    ///////////OFFICE ANNOUNCEMENTS///////////////////
    case Constant.OFFICE_ANNOUNCEMENTS_REQUEST:
      return {
        ...state,
        announcementsLoading: true,
        announcementsPage: action.body.page,
        isLoading: state.page === 1 || state.page === "1" ? true : false,
        type: action.type,
        error: action.error,
      };

    case Constant.OFFICE_ANNOUNCEMENTS_SUCCESS:
      const data = action?.payload?.data;
      return {
        ...state,
        isLoading: false,
        type: action.type,
        officeAnnouncementsData:
          action?.payload.page === 1 || action.payload.page === "1"
            ? [...data]
            : [...state.officeAnnouncementsData, ...data],
        announcementsLoading: false,
        announcementsTotalPage: action?.payload?.total_page,
        error: undefined,
      };

    case Constant.OFFICE_ANNOUNCEMENTS_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    ///////////DOCUMENTS///////////////////
    case Constant.GET_DOCUMENTS_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.GET_DOCUMENTS_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        documentsData: action?.payload?.data,
        error: undefined,
      };

    case Constant.GET_DOCUMENTS_FAILURE:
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
