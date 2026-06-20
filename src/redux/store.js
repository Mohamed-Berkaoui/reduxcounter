import { createStore,applyMiddleware } from "redux";
import reducer from "./CountReducer";
import logger from "redux-logger";


const countStore = createStore(reducer, 1,applyMiddleware(logger));

export default countStore

// middleware in programming