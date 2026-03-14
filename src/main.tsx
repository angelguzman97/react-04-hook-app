import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner';

// import { HookApp } from './HookApp'
// import { TrafficLight } from './01-useState/TrafficLight'
// import { TrafficLightWithEffect } from './02-useEffect/TrafficLightWithEffect'
// import { TrafficLightWithHook } from './02-useEffect/TrafficLightWithHook'
// import { PokemonPage } from './03-examples/PokemonPage'
// import { FocusScreen } from './04-useRef/FocusScreen'
// import { TasksApp } from './05-useReducer/TasksApp'
// import { ScrambleWords } from './05-useReducer/ScrambleWords'
// import { ScrambleWordsR } from './05-useReducer/ScrambleWordsR'
// import { MemoHook } from './06-memos/MemoHook'
// import { MemoCounter } from './06-memos/MemoCounter'
// import { InstagromApp } from './07-useOptimistic/InstagromApp'
// import { getUserAction } from './08-use-suspense/api/get-user.action';
// import { ClientInformation } from './08-use-suspense/ClientInformation';
import { ProfessionalApp } from './09-useContext/ProfessionalApp';
import './index.css'

// rm -rf node_modules
// rm package-lock.json
// npm install
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster />
    {/* <HookApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    {/* <TasksApp /> */}
    {/* <ScrambleWords /> */}
    {/* <ScrambleWordsR /> */}
    {/* <MemoHook/> */}
    {/* <MemoCounter /> */}
    {/* <InstagromApp /> */}
    {/* <ClientInformation id={5}/> */}
    {/* <Suspense fallback={
      <div className='bg-gradient flex flex-col'>
        <h1 className='text-2xl'>Cargando...</h1>
      </div>}>
      <ClientInformation getUser={getUserAction(1009)} />
    </Suspense> */}

    <ProfessionalApp />
  </StrictMode>,
)
