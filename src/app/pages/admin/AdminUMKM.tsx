import { EditableTablePage } from "./EditableTablePage";

export function AdminUMKM() {
  return (
    <EditableTablePage
      table="UMKM"
      title="Kelola UMKM"
      subtitle="Tambah, edit, dan hapus data stand kuliner. Untuk create/edit paling aman gunakan nama key yang sama persis dengan nama kolom di tabel UMKM NocoDB kamu."
    />
  );
}
