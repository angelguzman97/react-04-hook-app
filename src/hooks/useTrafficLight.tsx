import { useEffect, useEffectEvent, useState } from "react";

const colors = {
    red: 'bg-red-500 animate-pulse',
    yellow: 'bg-yellow-500 animate-pulse',
    green: 'bg-green-500 animate-pulse',
}

type TrafficLightColor = keyof typeof colors;

export const useTrafficLight = (initialColor: TrafficLightColor) => {
    const [light, setLight] = useState<TrafficLightColor>(initialColor);
    const [countdown, setCountdown] = useState(5);

    // Countdown Effect
    useEffect(() => {
        if (countdown == 0) return;

        const intervalId = setInterval(() => {
            setCountdown(prev => prev - 1);
        }, 1000);

        return () => {
            console.log('Cleanup effect');
            clearInterval(intervalId);
        }

    }, [countdown]);

    // Change light color effect
    const setLightEffect = useEffectEvent(() => {

        setCountdown(5);

        if (light == 'red') {
            setLight('green');
            return;
        }
        if (light == 'green') {
            setCountdown(2);
            setLight('yellow');
            return;
        }
        if (light == 'yellow') {
            setLight('red');
            return;
        }

    });

    useEffect(() => {
        if (countdown > 0) return;
        setLightEffect()
    }, [countdown])

    return {
        // Props
        colors,
        light,
        countdown,

        // Computed
        percentage: (countdown / 5) * 100,
        redLight: light == 'red' ? colors.red : 'bg-gray-500',
        yellowLight: light == 'yellow' ? colors.yellow : 'bg-gray-500',
        greenLight: light == 'green' ? colors.green : 'bg-gray-500',

        // Methods

    }
}
