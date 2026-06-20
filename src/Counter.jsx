import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decCount, incCount } from "./redux/actions";

function Counter() {
  const [value, setValue]=useState();
  const data = useSelector((state) => state);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>{data}</h2>
      <input
        type="number"
        name=""
        id=""
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={() => dispatch(incCount(value))}>+</button>
      <button onClick={() => dispatch(decCount())}>-</button>
    </div>
  );
}

export default Counter;
