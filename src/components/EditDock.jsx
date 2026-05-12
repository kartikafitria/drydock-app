export default function EditDock({
  selectedDock,
  onClose
}) {
  if (!selectedDock) return null

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-6">

      <div className="w-full max-w-4xl bg-white rounded-2xl p-6 overflow-y-auto max-h-[90vh]">

        <div className="flex items-center justify-between mb-8">

          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              {selectedDock.vessel}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Dry dock information
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-lg hover:bg-gray-100"
          >
            ✕
          </button>

        </div>

        <div className="grid grid-cols-2 gap-5">

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Dock List No
            </p>

            <input
              defaultValue={selectedDock.code}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Status
            </p>

            <input
              defaultValue={selectedDock.status}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div className="col-span-2">
            <p className="text-sm text-gray-500 mb-2">
              Description
            </p>

            <textarea
              rows="4"
              defaultValue={selectedDock.description}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Shipyard
            </p>

            <input
              defaultValue={selectedDock.shipyard}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Details of Shipyard
            </p>

            <input
              defaultValue={selectedDock.shipyardDetail}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Planned Start Date
            </p>

            <input
              defaultValue={selectedDock.plannedStart}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Planned End Date
            </p>

            <input
              defaultValue={selectedDock.plannedEnd}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Actual Start Date
            </p>

            <input
              defaultValue={selectedDock.actualStart}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Actual End Date
            </p>

            <input
              defaultValue={selectedDock.actualEnd}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              USD
            </p>

            <input
              defaultValue={selectedDock.currency}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Budget
            </p>

            <input
              defaultValue={selectedDock.budget}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Manager (User)
            </p>

            <input
              defaultValue={selectedDock.manager}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">
              Company
            </p>

            <input
              defaultValue={selectedDock.company}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

        </div>

        <div className="flex items-center justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="px-5 py-3 border border-gray-200 rounded-xl text-sm hover:bg-gray-50"
          >
            Batal
          </button>

          <button
            className="px-5 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm"
          >
            Simpan
          </button>

        </div>

      </div>

    </div>
  )
}