import { EditableTablePage } from "./EditableTablePage";

export function AdminMenu() {
  return (
    <EditableTablePage
      table="MENU"
      title="Kelola Menu"
      subtitle="Kelola daftar menu dan harga. Jika tabel MENU punya relasi ke UMKM, edit lewat JSON sesuai format relasi yang tampil dari data NocoDB."
    />
  );
}
