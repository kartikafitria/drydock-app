export default function Topbar({ search, setSearch, onAdd }) {
  return (
    <div className="flex items-center justify-end gap-3 mt-8">

      <div className="relative">
        <input
          type="text"
          placeholder="Cari dry dock..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64 h-11 bg-white border border-gray-200 rounded-xl pl-10 pr-4 text-sm outline-none"
        />

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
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

      <select className="h-11 px-4 bg-white border border-gray-200 rounded-xl text-sm text-gray-600">
        <option>All Status</option>
        <option>Planning</option>
        <option>Execution</option>
        <option>Completed</option>
      </select>

      <button
        onClick={onAdd}
        className="h-11 px-5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm"
      >
        Add
      </button>

      <button className="h-11 px-5 bg-white border border-gray-200 rounded-xl text-sm">
        Export
      </button>

    </div>
  )
}