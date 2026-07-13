import Dashboard from "./components/Dashboard.jsx";
import Test from "./components/Test.jsx";

const Card = () => {
    return (
        <div className="card">
            <div className="m-10 rounded-lg bg-white px-6 py-6 shadow-xl dark:bg-black dark:shadow-[0_0_40px_rgba(251,191,36,0.8)]">
                <h1
                    className='text-base font-medium tracking-tight text-slate-900 dark:text-white'
                >
                    Hello
                </h1>

                <p className="mt-2 text-sm text-slate-500 dark:text-blue-100">
                    Let's Write here something
                </p>

                <button
                    className='px-4 py-2 text-sm font-medium mt-8 text-blue-900 bg-blue-100 rounded-md'
                    id='toogleDark'
                    onClick={() => {document.body.classList.toggle('dark')}}
                    >
                    Toggle Dark Mode
                </button>

            </div>
        </div>
    )
}

const App = () => {
    return (
        <div className="p-20">
          {/*<Dashboard />*/}
            <Test />
        </div>
    )
}
export default App
