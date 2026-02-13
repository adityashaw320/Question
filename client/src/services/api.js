import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

export const getCurrentUser = async (dispatch) => {
  try {
    const result = await axios.get(
      serverUrl + "/api/user/currentUser",
      {
        withCredentials: true,
      }
    );
    dispatch(setUserData(result.data));
    return result.data;
  } catch (error) {
    console.error(error);
  }
};
