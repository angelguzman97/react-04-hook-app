import { useRef } from "react"

export const FocusScreen = () => {
    // useRef es para que no redibuje un elemento
    const inputRef = useRef<HTMLInputElement>(null); // Hay que tiparlo para saber lo que estará manejando

    const handleClick = () => {
        console.log(inputRef.current?.value);
        inputRef.current?.focus(); // Mantiene el cursor(focus) a la derecha del texto
        // inputRef.current?.select(); // Similar al focus, solo que este selecciona el texto
    }

    return (
        <div className="bg-gradient flex flex-col gap-4">
            <h1 className="text-2xl font-thin text-white">Focus Screen</h1>
            <input
                ref={inputRef}
                type="text"
                className="bg-white text-black px-4 py-2 rounded-b-md"
                autoFocus />

            <button
                className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
                onClick={handleClick}
            >Set Focus</button>
        </div>
    )
}
