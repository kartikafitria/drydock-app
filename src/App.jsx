import Sidebar from './components/Sidebar'

export default function App() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold">
          Dry Docks
        </h1>
      </main>
    </div>
  )
}