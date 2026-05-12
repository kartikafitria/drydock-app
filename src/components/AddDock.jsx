import { useState } from 'react'

export default function AddDock({
  open,
  onClose,
  onSave
}) {
  const [form, setForm] = useState({
    code: '',
    status: 'Planning',
    description: '',
    shipyard: '',
    shipyardDetail: '',
    plannedStart: '',
    plannedEnd: '',
    actualStart: '',
    actualEnd: '',
    currency: 'USD',
    budget: '',
    manager: '',
    company: ''
  })

  if (!open) return null

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-6">

      <div className="w-full max-w-4xl bg-white rounded-2xl p-6 overflow-y-auto max-h-[90vh]">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">

          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Add Dock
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

        {/* FORM */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">

          <div>
            <p className="text-sm text-gray-500 mb-2">Dock List No</p>
            <input
              name="code"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Status</p>
            <input
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div className="col-span-2">
            <p className="text-sm text-gray-500 mb-2">Description</p>
            <textarea
              name="description"
              rows="4"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Shipyard</p>
            <input
              name="shipyard"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Shipyard Detail</p>
            <input
              name="shipyardDetail"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Planned Start</p>
            <input
              name="plannedStart"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Planned End</p>
            <input
              name="plannedEnd"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Actual Start</p>
            <input
              name="actualStart"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Actual End</p>
            <input
              name="actualEnd"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Budget</p>
            <input
              name="budget"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Manager</p>
            <input
              name="manager"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Company</p>
            <input
              name="company"
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3"
            />
          </div>



          <div className="col-span-2 flex justify-end gap-3 mt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 border border-gray-200 rounded-xl text-sm"
            >
              Batal
            </button>

            <button
              type="submit"
              className="px-5 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm"
            >
              Smpan
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}