import { Sidebar } from "./components/Sidebar";

function App() {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[16rem_1fr]">
      <Sidebar />
      <main className="p-4 pb-20 md:p-8">
        <h1 className="text-3xl font-bold text-blue-500">Tailwind funcionando</h1>
      </main>
    </div>
  )
}

export default App