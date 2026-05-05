import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { vouchersAPI } from '../services/api';
import { ArrowLeft, Truck, MapPin, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VehicleProfit() {
  const navigate = useNavigate();
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, [date]);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await vouchersAPI.list({ status: 'CLOSED', dateFrom: date, dateTo: date, limit: 200 });
      setVouchers(res.data?.vouchers || res.data || []);
    } catch (err) {
      toast.error('Failed to load vouchers');
      setVouchers([]);
    } finally {
      setLoading(false);
    }
  };

  const vehicleGroups = useMemo(() => {
    const groups = {};
    vouchers.forEach(v => {
      const key = v.vehicleNumber || 'UNKNOWN';
      if (!groups[key]) {
        groups[key] = { vehicleNumber: key, driverName: v.driverName || '', cities: {} };
      }
      const cityKey = v.cityId || v.city?.name || 'Unknown';
      const cityName = v.city?.name || 'Unknown';
      if (!groups[key].cities[cityKey]) {
        groups[key].cities[cityKey] = { name: cityName, vouchers: [] };
      }
      groups[key].cities[cityKey].vouchers.push(v);
    });
    return groups;
  }, [vouchers]);

  const calcCityData = (cityVouchers) => {
    let totalRent = 0, commission = 0, delivery = 0, vehicleRent = 0, bb = 0, tt = 0, labor = 0, advance = 0, paidRent = 0;
    cityVouchers.forEach(v => {
      totalRent += Number(v.totalRent) || 0;
      commission += Number(v.totalCommission) || 0;
      delivery += Number(v.deliveryCharges) || 0;
      vehicleRent += Number(v.vehicleRent) || 0;
      bb += Number(v.totalBiltyCharges) || 0;
      tt += Number(v.totalTt) || 0;
      labor += Number(v.totalLabor) || 0;
      advance += Number(v.totalAdvance) || 0;
      // Paid rent = sum of rent from bilties where isPaid=true
      (v.bilties || []).forEach(b => {
        if (b.isPaid) paidRent += Number(b.rent) || 0;
      });
    });
    const profit = totalRent - commission - delivery - vehicleRent + bb + tt;
    return { totalRent, commission, delivery, vehicleRent, bb, tt, labor, advance, paidRent, profit };
  };

  const dailySummary = useMemo(() => {
    let totalProfit = 0, totalLabor = 0, totalAdvance = 0, totalPaidRent = 0, totalCommission = 0, totalDelivery = 0, totalVehicleRent = 0, totalRent = 0, totalBB = 0, totalTT = 0;
    Object.values(vehicleGroups).forEach(vehicle => {
      Object.values(vehicle.cities).forEach(city => {
        const d = calcCityData(city.vouchers);
        totalProfit += d.profit;
        totalLabor += d.labor;
        totalAdvance += d.advance;
        totalPaidRent += d.paidRent;
        totalCommission += d.commission;
        totalDelivery += d.delivery;
        totalVehicleRent += d.vehicleRent;
        totalRent += d.totalRent;
        totalBB += d.bb;
        totalTT += d.tt;
      });
    });
    return { totalProfit, totalLabor, totalAdvance, totalPaidRent, totalCommission, totalDelivery, totalVehicleRent, totalRent, totalBB, totalTT };
  }, [vehicleGroups]);

  const fmt = (n) => `Rs ${Number(n).toLocaleString()}`;

  return (
    <div style={{ padding: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex' }}>
          <ArrowLeft size={22} />
        </button>
        <h1 style={{ margin: 0, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <TrendingUp size={24} /> Vehicle-wise Profit
        </h1>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          style={{
            marginLeft: 'auto', padding: '0.5rem 0.75rem', borderRadius: 8,
            border: '1px solid var(--border)', background: 'var(--bg-card)',
            color: 'var(--text-primary)', fontSize: '0.9rem'
          }}
        />
      </div>

      {loading && <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Loading...</p>}

      {!loading && Object.keys(vehicleGroups).length === 0 && (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '3rem' }}>No closed vouchers for this date.</p>
      )}

      {/* Vehicle Cards */}
      {Object.values(vehicleGroups).map(vehicle => {
        let vehicleProfit = 0;
        const cityEntries = Object.values(vehicle.cities).map(city => {
          const d = calcCityData(city.vouchers);
          vehicleProfit += d.profit;
          return { ...city, data: d };
        });

        return (
          <div key={vehicle.vehicleNumber} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderTop: '3px solid #6366f1', borderRadius: 12,
            padding: '1.25rem', marginBottom: '1.25rem'
          }}>
            {/* Vehicle Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Truck size={22} style={{ color: '#6366f1' }} />
              <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {vehicle.vehicleNumber}
              </span>
              {vehicle.driverName && (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  (Driver: {vehicle.driverName})
                </span>
              )}
            </div>

            {/* Cities */}
            {cityEntries.map((city, idx) => (
              <div key={idx} style={{
                marginLeft: '1.5rem', paddingLeft: '1rem',
                borderLeft: '2px solid var(--border)', marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <MapPin size={16} style={{ color: '#f59e0b' }} />
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{city.name}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.85rem' }}>
                  <LineItem label="Total Rent" value={fmt(city.data.totalRent)} color="var(--text-primary)" />
                  <LineItem label="− Commission" value={fmt(city.data.commission)} color="#ef4444" />
                  <LineItem label="− Delivery Charges" value={fmt(city.data.delivery)} color="#ef4444" />
                  <LineItem label="− Vehicle Rent" value={fmt(city.data.vehicleRent)} color="#ef4444" />
                  <LineItem label="+ BB & TT" value={fmt(city.data.bb + city.data.tt)} color="#22c55e" />
                  <LineItem label="Labor" value={fmt(city.data.labor)} color="var(--text-muted)" />
                  <LineItem label="Advance" value={fmt(city.data.advance)} color="var(--text-muted)" />
                  <LineItem label="Paid Rent" value={fmt(city.data.paidRent)} color="var(--text-muted)" />
                  <div style={{ borderTop: '1px dashed var(--border)', marginTop: '0.25rem', paddingTop: '0.35rem' }}>
                    <LineItem label="= City Profit" value={fmt(city.data.profit)} color="#22c55e" bold />
                  </div>
                </div>
              </div>
            ))}

            {/* Vehicle Total */}
            <div style={{
              borderTop: '1px solid var(--border)', paddingTop: '0.75rem', marginTop: '0.5rem',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Vehicle Total Profit</span>
              <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#22c55e' }}>{fmt(vehicleProfit)}</span>
            </div>
          </div>
        );
      })}

      {/* Daily Summary */}
      {!loading && Object.keys(vehicleGroups).length > 0 && (
        <div style={{
          background: 'var(--bg-card)', border: '2px solid #6366f1', borderRadius: 12,
          padding: '1.25rem', marginTop: '1.5rem'
        }}>
          <h3 style={{ margin: '0 0 0.75rem', color: 'var(--text-primary)', textAlign: 'center' }}>Daily Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.95rem' }}>
            <LineItem label="Total Rent" value={fmt(dailySummary.totalRent)} color="var(--text-primary)" />
            <LineItem label="− Total Commission" value={fmt(dailySummary.totalCommission)} color="#ef4444" />
            <LineItem label="− Total Delivery" value={fmt(dailySummary.totalDelivery)} color="#ef4444" />
            <LineItem label="− Total Vehicle Rent (Given)" value={fmt(dailySummary.totalVehicleRent)} color="#ef4444" />
            <LineItem label="+ Total BB & TT" value={fmt(dailySummary.totalBB + dailySummary.totalTT)} color="#22c55e" />
            <div style={{ borderTop: '2px solid var(--border)', marginTop: '0.3rem', paddingTop: '0.5rem' }}>
              <LineItem label="Daily Total Profit" value={fmt(dailySummary.totalProfit)} color="#22c55e" bold />
            </div>
            <div style={{ borderTop: '1px dashed var(--border)', marginTop: '0.3rem', paddingTop: '0.3rem' }}>
              <LineItem label="Total Labor" value={fmt(dailySummary.totalLabor)} color="var(--text-muted)" />
              <LineItem label="Total Advance" value={fmt(dailySummary.totalAdvance)} color="var(--text-muted)" />
              <LineItem label="Total Paid Rent" value={fmt(dailySummary.totalPaidRent)} color="var(--text-muted)" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LineItem({ label, value, color, bold }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontWeight: bold ? 700 : 400 }}>{label}</span>
      <span style={{ color, fontWeight: bold ? 700 : 500 }}>{value}</span>
    </div>
  );
}
