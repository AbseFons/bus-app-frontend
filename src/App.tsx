import { useEffect, useState } from "react";
import "./App.css";
import BusTable from "./components/BusTable";
import Pagination from "./components/Pagination";
import { getBuses, getBusById } from "./services/busService";
import type { Bus } from "./types/bus";

function App() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [page, setPage] = useState<number>(0);
  const [size] = useState<number>(10);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    loadBuses(page, size);
  }, [page, size]);

  const loadBuses = async (currentPage: number, pageSize: number) => {
    try {
      setLoading(true);
      setError("");
      const data = await getBuses(currentPage, pageSize);
      setBuses(data.content ?? []);
      setTotalPages(data.totalPages ?? 0);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocurrió un error inesperado");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetail = async (id: number) => {
    try {
      const bus = await getBusById(id);
      alert(
        `Bus: ${bus.busNumber}
Placa: ${bus.plate}
Marca: ${bus.brandName}
Activo: ${bus.active ? "Sí" : "No"}
Características: ${bus.features}`
      );
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("Ocurrió un error inesperado");
      }
    }
  };

  return (
    <div className="container">
      <h1>Listado de buses</h1>

      {loading && <p>Cargando buses...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <BusTable buses={buses} onViewDetail={handleViewDetail} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPrevious={() => setPage((prev) => Math.max(prev - 1, 0))}
            onNext={() =>
              setPage((prev) => Math.min(prev + 1, totalPages - 1))
            }
          />
        </>
      )}
    </div>
  );
}

export default App;