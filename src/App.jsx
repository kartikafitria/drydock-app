import { useState } from 'react'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import DryDockCard from './components/DryDockCard'
import DryDockTable from './components/DryDockTable'
import DockOverview from './components/DockOverview'
import EditDock from './components/EditDock'
import AddDock from './components/AddDock'

import { dryDockData } from './data/drydock'

export default function App() {
  const [search, setSearch] = useState('')
  const [dockData, setDockData] = useState(dryDockData)

  const [selectedDock, setSelectedDock] = useState(null)
  const [openAdd, setOpenAdd] = useState(false)

  const filteredData = dockData.filter((d) => {
    const q = search.toLowerCase()

    return (
      d.code.toLowerCase().includes(q) ||
      d.vessel.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q)
    )
  })

  function handleDelete(id) {
    const ok = window.confirm('Delete this data?')
    if (!ok) return

    setDockData(dockData.filter((d) => d.id !== id))
  }

  function handleEdit(id) {
    const data = dockData.find((d) => d.id === id)
    setSelectedDock(data || null)
  }

  function handleAdd(data) {
    setDockData([
      ...dockData,
      { id: Date.now(), ...data }
    ])

    setOpenAdd(false)
  }

  return (
    <div className="flex min-h-screen bg-[#f4f7fb]">

      <Sidebar />

      <main className="flex-1 p-6">

        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">
            Dry Docks
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Vessel docking monitoring dashboard
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            My Dry Docks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-10">

          {filteredData.map((d) => (
            <DryDockCard key={d.id} item={d} />
          ))}

        </div>

        <Topbar search={search} setSearch={setSearch} />

        <DryDockTable
          data={filteredData}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onAdd={() => setOpenAdd(true)}
        />

        <DockOverview
          data={filteredData}
          search={search}
          setSearch={setSearch}
          onAdd={() => setOpenAdd(true)}
        />

        <EditDock
          selectedDock={selectedDock}
          onClose={() => setSelectedDock(null)}
        />

        <AddDock
          open={openAdd}
          onClose={() => setOpenAdd(false)}
          onSave={handleAdd}
        />

      </main>

    </div>
  )
}