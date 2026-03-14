import { memo } from "react";

interface Props {
    subtitle: string;
    callMyAPI: () => void;
    // callMyAPI: (myValue: string) => void;
}

export const MySubtitle = memo(({ subtitle, callMyAPI }: Props) => {
    console.log('My subtitle re-render')

    return (
        <>

            <h6 className="text-2xl font-bold">{subtitle}</h6>

            <button className=" bg-indigo-500 text-white px-2 py-1 rounded-md cursor-pointer"
            onClick={callMyAPI}
            // onClick={() => callMyAPI(subtitle)}
            >Llamar a la función</button>
        </>
    )
})
