import React, { useState } from 'react';
import { Calculator, Info } from 'lucide-react';

export default function ZakatCalculatorPage() {
  const [cash, setCash] = useState(0);
  const [goldValue, setGoldValue] = useState(0);
  const [silverValue, setSilverValue] = useState(0);
  const [investments, setInvestments] = useState(0);
  const [businessGoods, setBusinessGoods] = useState(0);
  const [liabilities, setLiabilities] = useState(0);
  const [nisabThreshold, setNisabThreshold] = useState(115000); // Configurable local currency Nisab (e.g., BDT silver standard)

  const grossAssets = Number(cash) + Number(goldValue) + Number(silverValue) + Number(investments) + Number(businessGoods);
  const netZakatableWealth = Math.max(0, grossAssets - Number(liabilities));
  const isEligible = netZakatableWealth >= Number(nisabThreshold);
  const zakatDue = isEligible ? netZakatableWealth * 0.025 : 0;

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '820px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Zakat Calculator (যাকাত ক্যালকুলেটর)
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
          Estimate your annual 2.5% (1/40th) Zakat obligation on Zakatable wealth held for one full lunar year (Hawl).
        </p>

        <div className="card" style={{ marginBottom: '1.5rem', backgroundColor: 'var(--color-accent-soft)', display: 'flex', gap: '0.6rem', fontSize: '0.86rem' }}>
          <Info size={18} color="#9A7B1C" style={{ flexShrink: 0 }} />
          <span>
            <strong>Scholarly Note:</strong> Nisab corresponds to 87.48g of gold or 612.36g of silver. Many scholars recommend using the silver Nisab threshold when cash/mixed assets are held so more benefit reaches the eligible recipients. Adjust the Nisab box below to match your local bullion market rate.
          </span>
        </div>

        <div className="grid-2">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h3 style={{ fontSize: '1.05rem' }}>1. Zakatable Assets</h3>
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Cash in Hand & Bank Accounts</label>
              <input type="number" min={0} value={cash} onChange={(e) => setCash(e.target.value)} style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Market Value of Gold</label>
              <input type="number" min={0} value={goldValue} onChange={(e) => setGoldValue(e.target.value)} style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Market Value of Silver</label>
              <input type="number" min={0} value={silverValue} onChange={(e) => setSilverValue(e.target.value)} style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Shares, Savings & Investments</label>
              <input type="number" min={0} value={investments} onChange={(e) => setInvestments(e.target.value)} style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Business Inventory / Trade Goods</label>
              <input type="number" min={0} value={businessGoods} onChange={(e) => setBusinessGoods(e.target.value)} style={{ width: '100%' }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h3 style={{ fontSize: '1.05rem' }}>2. Liabilities & Nisab</h3>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Immediate Due Debts / Liabilities</label>
                <input type="number" min={0} value={liabilities} onChange={(e) => setLiabilities(e.target.value)} style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Applicable Nisab Threshold (Local Currency)</label>
                <input type="number" min={0} value={nisabThreshold} onChange={(e) => setNisabThreshold(e.target.value)} style={{ width: '100%' }} />
              </div>
            </div>

            <div className="card" style={{ background: 'linear-gradient(135deg, #064E3B, #047857)', color: '#FFFFFF' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Calculator size={20} color="#D4AF37" />
                <h3 style={{ fontSize: '1.1rem' }}>Zakat Summary</h3>
              </div>
              <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.35rem' }}>
                Total Gross Assets: <strong>{grossAssets.toLocaleString()}</strong>
              </div>
              <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.75rem' }}>
                Net Zakatable Wealth: <strong>{netZakatableWealth.toLocaleString()}</strong>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '0.75rem' }}>
                <div style={{ fontSize: '0.84rem', color: '#FDE68A' }}>
                  {isEligible ? 'Above Nisab Threshold — Zakat Payable (2.5%):' : 'Below Nisab Threshold — No Zakat Due'}
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {zakatDue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
