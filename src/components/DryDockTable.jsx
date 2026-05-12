import { useState } from 'react'

export default function DryDockTable({
  data,
  onDelete,
  onEdit
}) {
  const [activeMenu, setActiveMenu] = useState(null)

  return (
    <div className="mt-10 bg-white border border-gray-200 rounded-2xl overflow-hidden">

      <div className="px-6 py-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">
          All Dry Docks
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">

          <thead className="bg-gray-50 text-sm text-gray-500">
            <tr>
              <th className="text-left px-6 py-4">Dock List No</th>
              <th className="text-left px-6 py-4">Description</th>
              <th className="text-left px-6 py-4">Vessel</th>
              <th className="text-right px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50">

                <td className="px-6 py-5 text-sm font-medium">
                  {item.code}
                </td>

                <td className="px-6 py-5 text-sm">
                  {item.description}
                </td>

                <td className="px-6 py-5 text-sm">
                  {item.vessel}
                </td>

                <td className="px-6 py-5 text-right relative">

                  <button
                    onClick={() =>
                      setActiveMenu(activeMenu === item.id ? null : item.id)
                    }
                  >
                    ⋮
                  </button>

                  {activeMenu === item.id && (
                    <div className="absolute right-6 top-14 bg-white border rounded-xl shadow-md">

                      <button
                        onClick={() => {
                          onEdit(item.id)
                          setActiveMenu(null)
                        }}
                        className="block px-4 py-2 text-left w-full hover:bg-gray-100"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          onDelete(item.id)
                          setActiveMenu(null)
                        }}
                        className="block px-4 py-2 text-left w-full text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>

                    </div>
                  )}

                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  )
}