import { useCounter } from '@/03-examples/hook/useCounter'
import React, { useMemo } from 'react'

const heavyStuff = (iterationNumber: number) => {
    console.time('Heavy_stuff_started');

    for (let i = 0; i < iterationNumber; i++) {
        console.log('Ahí vamos...');

    }

    console.timeEnd('Heavy_stuff_started');

    return `${iterationNumber} iteraciones realizadas`
}

export const MemoCounter = () => {
    const { counter, increment } = useCounter(40_000);
    const { counter: counter2, increment: increment2 } = useCounter(10);

    // const myHeavyValue = heavyStuff(counter);
    const myHeavyValue = useMemo(() => heavyStuff(counter), [counter]); // useMemo se utiliza para memorizar valores de retorno.
    // Al igual que useEffect, espera la dependencia. Cada que el valor de counter cambie, dispara el proceso de memorización

    return (
        <div className="bg-gradient flex flex-col gap-4">
            <h1>Memo - useMemo - {myHeavyValue}</h1>
            <hr />

            <h4>
                Counter: {counter}
            </h4>
            <h4>
                Counter2: {counter2}
            </h4>

            <button className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer'
                onClick={increment}
            >+1</button>
            <button className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer'
                onClick={increment2}
            >+1 counter2</button>
        </div>
    )
}
