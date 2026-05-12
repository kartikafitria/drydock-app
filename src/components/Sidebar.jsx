export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen p-5">
      <h1 className="text-2xl font-bold mb-10">
        Dry Dock
      </h1>

      <nav className="space-y-2 text-sm">
        <div className="p-3 rounded-lg hover:bg-blue-600 cursor-pointer">
          Dashboard
        </div>

        <div className="p-3 rounded-lg hover:bg-blue-600 cursor-pointer">
          Specification Groups
        </div>

        <div className="p-3 rounded-lg hover:bg-blue-600 cursor-pointer">
          Work Order Master
        </div>

        <div className="p-3 rounded-lg hover:bg-blue-600 cursor-pointer">
          Checklist
        </div>

        <div className="p-3 rounded-lg bg-blue-600 cursor-pointer">
          Dry Docks
        </div>
      </nav>
    </aside>
  )
}