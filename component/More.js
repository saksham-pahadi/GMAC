import React from 'react'

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from '../redux/slices/counterSlice';


const More = () => {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => dispatch(increment())}>➕</button>
            <button onClick={() => dispatch(decrement())}>➖</button>
        </div>
    )
}

export default More
