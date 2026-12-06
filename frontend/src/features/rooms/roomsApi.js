import { apiRequest } from "../../shared/api/httpClient";

export function searchAvailableRooms(filters) {
  const query = new URLSearchParams({
    tanggal: filters.tanggal,
    jam_mulai: filters.jam_mulai,
    jam_selesai: filters.jam_selesai,
    kapasitas: filters.kapasitas,
  });
  if (filters.building_id) query.set("building_id", filters.building_id);

  return apiRequest(`/api/admin/rooms/search/available?${query}`);
}

export function getActiveBuildings() {
  return apiRequest("/api/buildings");
}

export function searchRoomsByName(name) {
  const query = new URLSearchParams({ nama_ruangan: name.trim() });
  return apiRequest(`/api/admin/rooms/search?${query}`);
}
