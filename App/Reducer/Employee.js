import Constant from "../Network/Constant";

const initialState = {
  isLoading: false,
  userData: [],
  scheduledUserData: [],
  awayFromOfcUserData: [],
  allEmployeesData: [],
  employeeListLoading: false,
  employeeListPage: 1,
  employeeListTotalPage: 100,
};

export default (state = initialState, action) => {
  switch (action.type) {
    ///////////GET SCHEDULED///////////////////
    case Constant.GET_SCHEDULED_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.GET_SCHEDULED_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        scheduledUserData: action?.payload?.data,
        error: undefined,
      };

    case Constant.GET_SCHEDULED_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    ///////////GET AWAY FROM OFFICE///////////////////
    case Constant.GET_AWAY_FROM_OFFICE_REQUEST:
      return {
        ...state,
        isLoading: true,
        type: action.type,
        error: action.error,
      };

    case Constant.GET_AWAY_FROM_OFFICE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        awayFromOfcUserData: action?.payload?.data,
        error: undefined,
      };

    case Constant.GET_AWAY_FROM_OFFICE_FAILURE:
      return {
        ...state,
        isLoading: false,
        type: action.type,
        error: action.error,
      };

    ///////////GET ALL EMPLOYEE LIST///////////////////
    case Constant.GET_ALL_EMPLOYEE_LIST_REQUEST:
      return {
        ...state,
        employeeListLoading: true,
        employeeListPage: action.body.page,
        isLoading: state.page === 1 || state.page === "1" ? true : false,
        type: action.type,
        error: action.error,
      };

    case Constant.GET_ALL_EMPLOYEE_LIST_SUCCESS:
      const data = action?.payload;
      return {
        ...state,
        isLoading: false,
        type: action.type,
        allEmployeesData:
          action?.payload.page === 1 || action.payload.page === "1"
            ? [...data]
            : [...state.allEmployeesData, ...data],
        employeeListLoading: false,
        employeeListTotalPage: action?.payload?.total_page,
        error: undefined,
      };

    case Constant.GET_ALL_EMPLOYEE_LIST_FAILURE:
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
