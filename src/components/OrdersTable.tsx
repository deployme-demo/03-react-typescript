import { useMemo, useState } from 'react';
import type { OrderRecord, OrderStatus } from '../data/mockData';

interface OrdersTableProps {
  orders: OrderRecord[];
  onStatusChange: (id: string, status: OrderStatus) => void;
}

const STATUS_OPTIONS: Array<'All' | OrderStatus> = [
  'All',
  'Fulfilled',
  'Processing',
  'Delayed',
  'Refunded',
];

export function OrdersTable({ orders, onStatusChange }: OrdersTableProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [sortDesc, setSortDesc] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders
      .filter((order) => {
        const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
        const matchesQuery =
          !q ||
          order.id.toLowerCase().includes(q) ||
          order.customer.toLowerCase().includes(q) ||
          order.region.toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
      })
      .sort((a, b) => (sortDesc ? b.totalUsd - a.totalUsd : a.totalUsd - b.totalUsd));
  }, [orders, query, statusFilter, sortDesc]);

  return (
    <section className="panel">
      <div className="table-toolbar">
        <div>
          <h3>Recent Orders</h3>
          <p className="muted">Filter, sort, and update fulfillment status locally</p>
        </div>

        <div className="toolbar-controls">
          <input
            type="search"
            placeholder="Search ID, customer, region..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | OrderStatus)}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn-outline"
            onClick={() => setSortDesc((prev) => !prev)}
          >
            Amount {sortDesc ? '↓' : '↑'}
          </button>
        </div>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Region</th>
              <th>Items</th>
              <th>Total</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-row">
                  No orders match your current search or filter.
                </td>
              </tr>
            ) : (
              filtered.map((order) => (
                <tr key={order.id}>
                  <td>
                    <code>{order.id}</code>
                  </td>
                  <td>{order.customer}</td>
                  <td>{order.region}</td>
                  <td>{order.items}</td>
                  <td>\${order.totalUsd.toLocaleString()}</td>
                  <td>{order.createdAt}</td>
                  <td>
                    <select
                      aria-label={`Status for ${order.id}`}
                      className={`status-select status-${order.status.toLowerCase()}`}
                      value={order.status}
                      onChange={(e) => onStatusChange(order.id, e.target.value as OrderStatus)}
                    >
                      <option value="Fulfilled">Fulfilled</option>
                      <option value="Processing">Processing</option>
                      <option value="Delayed">Delayed</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
