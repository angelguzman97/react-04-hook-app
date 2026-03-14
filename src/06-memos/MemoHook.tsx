import { useCallback, useState } from "react"
import { MyTitle } from "./ui/MyTitle"
import { MySubtitle } from "./ui/MySubtitle";

// const handleMyApiCall = (myValue: string) => {
//     console.log("Llamar a mi API sin callback " + myValue);
// };
// Si la función está fuera del componente, no es necesario usar el useCallback, porque no está amarrado o no pertence al componente.
// También funcionaría mandándole el argumento


export const MemoHook = () => {
    const [title, setTitle] = useState('Hola');
    const [subtitle, setSubtitle] = useState('Mundo');

    const handleMyAPICall = useCallback(() => {
        console.log("Llamar a mi API - ", subtitle);
    }, [subtitle]); // Igual que useEffect que lleva dependencia, cuando una de esas dependencias cambia,
    // se vuelve a memorizar la función. useCallback - sirve para memorizar funciones

    return (
        <div className='bg-gradient flex flex-col gap-4'>
            <h1 className="text-2xl text-white">MemoApp</h1>

            <MyTitle title={title} />

            <MySubtitle subtitle={subtitle}
                // callMyAPI={handleMyAPICall}
                // callMyAPI={() => handleMyApiCall(subtitle)}
                callMyAPI={handleMyAPICall}
            />

            <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
                onClick={() => setTitle('Hello, ' + new Date().getTime())}
            >
                Cambiar título
            </button>

            <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
                // onClick={() => setSubtitle('World, ' + new Date().getTime())}
                onClick={() => setSubtitle('World')}
            >
                Cambiar subtítulo
            </button>
        </div>
    )
}
