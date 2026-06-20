import { DEC, INC } from "./types";

function reducer(state, action) {
  switch (action.type) {
    case INC:
      return state + +action.payload;
    case DEC:
      return state - 1;
    default:
      return state;
  }
}

export default reducer;
