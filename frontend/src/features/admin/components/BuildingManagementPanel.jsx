export default function BuildingManagementPanel({
  buildings,
  loading,
  form,
  editingBuildingId,
  onFormChange,
  onSubmit,
  onAction,
}) {
  return (
    <section
      data-motion="section"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      onClick={onAction}
    >
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-900">Data gedung</h2>
        <p className="mt-1 text-sm text-slate-600">
          Kelola gedung sebagai data master yang dipilih saat membuat ruang.
        </p>
      </div>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          className="min-w-0 flex-1 rounded-lg border bg-white p-2"
          maxLength="150"
          value={form.nama_gedung}
          onChange={onFormChange}
          placeholder="Nama gedung"
          required
        />
        <button
          data-motion="button"
          className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white"
        >
          {editingBuildingId ? "Simpan gedung" : "Tambah gedung"}
        </button>
        {editingBuildingId && (
          <button
            data-building-action="cancel"
            type="button"
            className="rounded-lg border px-4 py-2"
          >
            Batal
          </button>
        )}
      </form>

      <div className="mt-4 divide-y divide-slate-100">
        {buildings.map((building) => (
          <article
            data-motion="card"
            key={building.id}
            className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
          >
            <div>
              <h3 className="font-semibold text-slate-900">
                {building.nama_gedung}
              </h3>
              <p className="text-sm text-slate-600">
                {building.room_count} ruang ·{" "}
                {Number(building.is_active) === 1 ? "Aktif" : "Nonaktif"}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                data-building-action="edit"
                data-building-id={building.id}
                type="button"
                className="rounded-lg border px-3 py-2 text-sm"
              >
                Ubah nama
              </button>
              <button
                data-building-action="toggle"
                data-building-id={building.id}
                type="button"
                className="rounded-lg border px-3 py-2 text-sm"
              >
                {Number(building.is_active) === 1 ? "Nonaktifkan" : "Aktifkan"}
              </button>
              <button
                data-building-action="delete"
                data-building-id={building.id}
                type="button"
                className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-700"
              >
                Hapus
              </button>
            </div>
          </article>
        ))}
        {loading && (
          <p className="py-4 text-sm text-slate-500">Memuat data gedung...</p>
        )}
        {!loading && buildings.length === 0 && (
          <p className="py-4 text-sm text-slate-500">
            Belum ada gedung. Tambahkan gedung sebelum membuat ruang.
          </p>
        )}
      </div>
    </section>
  );
}
