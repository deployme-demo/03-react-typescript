import { useState } from 'react';
import { KpiCard } from './components/KpiCard';
import { OrdersTable } from './components/OrdersTable';
import { RevenueChart } from './components/RevenueChart';
import { SettingsPanel, type WorkspaceSettings } from './components/SettingsPanel';
import { INITIAL_ORDERS, MONTHLY_METRICS, type OrderRecord, type OrderStatus } from './data/mockData';

type NavTab = 'overview' | 'orders' | 'analytics' | 'settings';

const STORAGE_KEY = 'pulsecommerce-settings';

function loadSettings(): WorkspaceSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as WorkspaceSettings;
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    storeName: 'PulseCommerce Global',
    supportEmail: 'ops@pulsecommerce.example',
    autoArchiveDays: 30,
    maintenanceBanner: false,
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [settings, setSettings] = useState<WorkspaceSettings>(loadSettings);

  const totalRevenue = orders.reduce((sum, item) => sum + item.totalUsd, 0);
  const fulfilledCount = orders.filter((item) => item.status === 'Fulfilled').length;

  function handleStatusChange(id: string, status: OrderStatus) {
    setOrders((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  }

  function handleSaveSettings(next: WorkspaceSettings) {
    setSettings(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  return (
    <div className="dashboard-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <span className="brand-square">P</span>
          <div>
            <strong>{settings.storeName}</strong>
            <small>Operations Console</small>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Dashboard sections">
          {(
            [
              ['overview', 'Overview'],
              ['orders', 'Orders'],
              ['analytics', 'Analytics'],
              ['settings', 'Settings'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`nav-item ${activeTab === id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(id);
                setSidebarOpen(false);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <div>
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
          </div>
          <span className="env-pill">Static TypeScript Build</span>
        </header>

        {settings.maintenanceBanner && (
          <div className="notice-banner">
            Maintenance banner is enabled for {settings.storeName}.
          </div>
        )}

        <main className="main-content">
          {activeTab === 'overview' && (
            <>
              <section className="kpi-grid">
                <KpiCard label="Sample Batch Value" value={`$${totalRevenue.toLocaleString()}`} delta="+14.2% vs prior week" />
                <KpiCard label="Fulfilled Rate" value={`${Math.round((fulfilledCount / orders.length) * 100)}%`} delta={`${fulfilledCount} of ${orders.length} orders`} />
                <KpiCard label="December Volume" value="938 orders" delta="+11.4% MoM" />
                <KpiCard label="Delayed Queue" value={String(orders.filter((o) => o.status === 'Delayed').length)} delta="Target < 2" positive={false} />
              </section>
              <RevenueChart data={MONTHLY_METRICS} />
              <OrdersTable orders={orders} onStatusChange={handleStatusChange} />
            </>
          )}

          {activeTab === 'orders' && (
            <OrdersTable orders={orders} onStatusChange={handleStatusChange} />
          )}

          {activeTab === 'analytics' && (
            <>
              <RevenueChart data={MONTHLY_METRICS} />
              <section className="panel">
                <h3>Regional Volume Breakdown</h3>
                <div className="region-grid">
                  {(['US-West', 'US-East', 'EU-Central', 'EU-West', 'AP-South'] as const).map((region) => {
                    const regionOrders = orders.filter((o) => o.region === region);
                    const sum = regionOrders.reduce((acc, o) => acc + o.totalUsd, 0);
                    return (
                      <div key={region} className="region-card">
                        <strong>{region}</strong>
                        <span>{regionOrders.length} orders</span>
                        <span className="region-sum">\${sum.toLocaleString()}</span>
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {activeTab === 'settings' && (
            <SettingsPanel settings={settings} onSave={handleSaveSettings} />
          )}
        </main>
      </div>
    </div>
  );
}
