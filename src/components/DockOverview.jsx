export default function DockOverview({
  data,
  search,
  setSearch,
  onAdd
}) {
  return (
    <div className="mt-10 bg-white border border-gray-200 rounded-2xl overflow-hidden">

      {/* HEADER ACTION */}
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-end gap-3">

        {/* SEARCH */}
        <div className="relative">
          <input
            type="text"
            placeholder="Cari data..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64 border border-gray-200 rounded-xl px-4 py-2 pl-10 text-sm outline-none focus:ring-2 focus:ring-blue-400"
          />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* ADD */}
        <button
          onClick={onAdd}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl text-sm"
        >
          Add
        </button>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[1400px]">

          <thead className="bg-gray-50 text-sm text-gray-500">
            <tr>

              <th className="text-left px-6 py-4 font-medium">
                Dry Dock No
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Description
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Manager
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Planned Start
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Planned End
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Actual Start
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Actual End
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Status
              </th>

              <th className="text-left px-6 py-4 font-medium">
                No of Spaces
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Total Budget
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Total Estimates
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Variance
              </th>

              <th className="text-left px-6 py-4 font-medium">
                Shipyard Name
              </th>

            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                className="border-t border-gray-100 hover:bg-gray-50"
              >

                <td className="px-6 py-4 text-sm font-medium text-gray-700">
                  {item.code}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.description}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.manager}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.plannedStart}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.plannedEnd}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.actualStart}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.actualEnd}
                </td>

                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                    {item.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.specs}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  ${item.budget}
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  $220000
                </td>

                <td className="px-6 py-4 text-sm text-green-600">
                  +30000
                </td>

                <td className="px-6 py-4 text-sm text-gray-600">
                  {item.shipyard}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  )
}