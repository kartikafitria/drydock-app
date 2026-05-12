export default function DryDockCard({ item }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition">
      <img
        src={item.image}
        alt={item.vessel}
        className="w-full h-44 object-cover"
      />

      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">
              {item.vessel}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {item.code}
            </p>
          </div>

          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
            {item.status}
          </span>
        </div>

        <p className="text-sm text-gray-600 mt-4 leading-relaxed">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between text-sm">
          <div>
            <p className="text-gray-400">
              Manager
            </p>

            <p className="font-medium text-gray-700 mt-1">
              {item.manager}
            </p>
          </div>

          <div className="text-right">
            <p className="text-gray-400">
              Specs
            </p>

            <p className="font-medium text-gray-700 mt-1">
              {item.specs}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}