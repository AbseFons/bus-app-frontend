import { useEffect, useState } from "react";
import "./App.css";
import BusTable from "./components/BusTable";
import Pagination from "./components/Pagination";
import { getBuses, getBusById } from "./services/busService";
import type { Bus } from "./types/bus";

function App() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [page, setPage] = useState<number>(0);
  const size = 10;
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [detailLoading, setDetailLoading] = useState<boolean>(false);

  useEffect(() => {
    loadBuses(page, size);
  }, [page]);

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
      setDetailLoading(true);
      const bus = await getBusById(id);
      setSelectedBus(bus);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocurrió un error inesperado");
      }
    } finally {
      setDetailLoading(false);
    }
  };

  const closeDetail = () => setSelectedBus(null);

  return (
    <div className="page-shell">
      <div className="background-orb orb-1"></div>
      <div className="background-orb orb-2"></div>

      <main className="container">
        <section className="hero-card">
          <div className="hero-copy">
            <span className="eyebrow">Reto Técnico FullStack</span>
            <div className="hero-heading">
              <h1>Gestión de buses</h1>
              <p className="hero-text">
                Visualiza la flota registrada, revisa su estado y consulta el
                detalle de cada unidad desde una interfaz limpia y moderna.
              </p>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <span className="stat-label">Registros visibles</span>
              <strong className="stat-value">{buses.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Página actual</span>
              <strong className="stat-value">{page + 1}</strong>
            </div>
          </div>
        </section>

        <section className="content-card">
          <div className="section-header">
            <div>
              <h2>Listado de buses</h2>
              <p className="section-subtitle">
                Consulta rápida de buses con paginación y detalle por unidad.
              </p>
            </div>
          </div>

          {loading && (
            <div className="state-box">
              <div className="spinner"></div>
              <p>Cargando buses...</p>
            </div>
          )}

          {error && !loading && (
            <div className="state-box error-box">
              <p>{error}</p>
            </div>
          )}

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
        </section>
      </main>

      {(detailLoading || selectedBus) && (
        <div className="modal-overlay" onClick={closeDetail}>
          <div
            className="detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {detailLoading ? (
              <div className="state-box">
                <div className="spinner"></div>
                <p>Cargando detalle...</p>
              </div>
            ) : selectedBus ? (
              <>
                <div className="modal-header">
                  <div>
                    <span className="eyebrow">Detalle del bus</span>
                    <h3>{selectedBus.busNumber}</h3>
                  </div>
                  <button className="icon-button" onClick={closeDetail}>
                    ✕
                  </button>
                </div>

                <div className="detail-grid">
                  <div className="detail-item">
                    <span>ID</span>
                    <strong>{selectedBus.id}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Placa</span>
                    <strong>{selectedBus.plate}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Marca</span>
                    <strong>{selectedBus.brandName}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Estado</span>
                    <strong>
                      {selectedBus.active ? "Activo" : "Inactivo"}
                    </strong>
                  </div>
                  <div className="detail-item detail-item-full">
                    <span>Características</span>
                    <strong>{selectedBus.features}</strong>
                  </div>
                  <div className="detail-item detail-item-full">
                    <span>Fecha de creación</span>
                    <strong>
                      {new Date(selectedBus.createdAt).toLocaleString()}
                    </strong>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;