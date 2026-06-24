import { useState } from 'react';
import { Check, X, Search, DollarSign } from 'lucide-react';

export default function Financials() {
  const [transactions, setTransactions] = useState([
    { id: 'TXN-9021', type: 'Deposit',  amount: 5000, user: 'PHANTOM',  tid: '8812930219',  method: 'Easypaisa', status: 'pending', time: '10 mins ago' },
    { id: 'TXN-9022', type: 'Withdraw', amount: 2000, user: 'RYUJIN',   number: '0331XXXXXXX', method: 'JazzCash',  status: 'pending', time: '1 hour ago' },
    { id: 'TXN-9023', type: 'Deposit',  amount: 1000, user: 'VORTEX',   tid: '9928371122',  method: 'Easypaisa', status: 'approved', time: '2 hours ago' },
  ]);

  const handleApprove = (id) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, status: 'approved' } : tx));
  };

  const handleReject = (id) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, status: 'rejected' } : tx));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Financial Ledger (1 FC = 1 PKR)</h1>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div className="card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign size={16} color="#2ecc71" />
            <span style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: '600' }}>Total Deposits Today:</span>
            <span style={{ fontSize: '14px', fontWeight: '800' }}>12,500 PKR</span>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg-active)', textAlign: 'left' }}>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>ID & TIME</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>USER</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>TYPE & METHOD</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>AMOUNT (FC)</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>TID / NUMBER</th>
              <th style={{ padding: '16px', fontWeight: '600', fontSize: '13px', color: 'var(--text-3)', borderBottom: '1px solid var(--border)' }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px' }}>
                  <div style={{ fontWeight: '700', fontSize: '14px' }}>{tx.id}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-2)' }}>{tx.time}</div>
                </td>
                <td style={{ padding: '16px', fontWeight: '600' }}>{tx.user}</td>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ 
                      padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase',
                      background: tx.type === 'Deposit' ? 'rgba(46, 204, 113, 0.1)' : 'rgba(255, 69, 0, 0.1)',
                      color: tx.type === 'Deposit' ? '#2ecc71' : '#FF4500'
                    }}>
                      {tx.type}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--text-2)' }}>via {tx.method}</span>
                  </div>
                </td>
                <td style={{ padding: '16px', fontWeight: '800', fontSize: '16px' }}>
                  {tx.type === 'Deposit' ? '+' : '-'}{tx.amount}
                </td>
                <td style={{ padding: '16px', fontFamily: 'monospace', fontSize: '14px', color: 'var(--spark)' }}>
                  {tx.tid || tx.number}
                </td>
                <td style={{ padding: '16px' }}>
                  {tx.status === 'pending' ? (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleApprove(tx.id)} style={{ background: '#2ecc71', color: '#000', border: 'none', borderRadius: '4px', padding: '6px 12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Check size={14} /> Approve
                      </button>
                      <button onClick={() => handleReject(tx.id)} style={{ background: 'var(--bg)', color: '#FFF', border: '1px solid var(--border)', borderRadius: '4px', padding: '6px 12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <X size={14} /> Reject
                      </button>
                    </div>
                  ) : tx.status === 'approved' ? (
                    <span style={{ color: '#2ecc71', fontSize: '12px', fontWeight: '700' }}>Approved</span>
                  ) : (
                    <span style={{ color: '#FF4500', fontSize: '12px', fontWeight: '700' }}>Rejected</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
