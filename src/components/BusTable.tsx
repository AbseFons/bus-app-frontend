import type { Bus } from "../types/bus";

interface BusTableProps {
  buses: Bus[];
  onViewDetail: (id: number) => void;
}

function BusTable({ buses, onViewDetail }: BusTableProps) {
  return (
    <div className="table-wrapper">
      <table className="bus-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Número de bus</th>
            <th>Placa</th>
            <th>Fecha de creación</th>
            <th>Características</th>
            <th>Marca</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {buses.length > 0 ? (
            buses.map((bus) => (
              <tr key={bus.id}>
                <td>#{bus.id}</td>
                <td className="bus-number-cell">{bus.busNumber}</td>
                <td>{bus.plate}</td>
                <td>{new Date(bus.createdAt).toLocaleString()}</td>
                <td className="features-cell">{bus.features}</td>
                <td>{bus.brandName}</td>
                <td>
                  <span
                    className={`status-badge ${
                      bus.active ? "status-active" : "status-inactive"
                    }`}
                  >
                    {bus.active ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td>
                  <button
                    className="primary-button"
                    onClick={() => onViewDetail(bus.id)}
                  >
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="empty-row">
                No hay buses registrados
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BusTable;