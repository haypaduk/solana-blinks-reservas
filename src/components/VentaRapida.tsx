import { useEffect, useState } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Transaction } from '@solana/web3.js';

type Ficha = { title: string; description: string; label: string; icon: string };
const ruta = '/api/actions/venta-rapida';

export function VentaRapida() {
  const wallet = useWallet();
  const { connection } = useConnection();
  const [ficha, setFicha] = useState<Ficha>();
  const [mensaje, setMensaje] = useState('');
  const [firma, setFirma] = useState('');
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    fetch(ruta)
      .then((res) => res.json())
      .then((datos) => setFicha(datos))
      .catch(() => setMensaje('Error al cargar la tarjeta.'));
  }, []);

  async function registrar() {
    if (!wallet.publicKey || ocupado || !wallet.signTransaction) return;
    setOcupado(true);
    setMensaje('Preparando la venta…');
    setFirma('');
    try {
      const res = await fetch(ruta, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ account: wallet.publicKey.toBase58() }),
      });
      const datos = await res.json();
      if (!res.ok) throw Error(datos.message || 'El servidor no pudo preparar la venta.');

      const tx = Transaction.from(Buffer.from(datos.transaction, 'base64'));
      
      if (!window.confirm('¿Revisar transacción en Solflare?')) {
        setMensaje('Cancelada antes de pedir la firma.');
        return;
      }

      const recibo = await wallet.sendTransaction(tx, connection, { preflightCommitment: 'confirmed' });
      setFirma(recibo);
      setMensaje('Enviada. Esperando confirmación…');
      await connection.confirmTransaction(recibo, 'confirmed');
      setMensaje('¡Venta confirmada!');
    } catch (error: any) {
      setMensaje(`Error: ${error.message}`);
    } finally {
      setOcupado(false);
    }
  }

  return (
    <main style={{ maxWidth: 600, margin: '5vh auto', padding: 32, backgroundColor: '#1e1e1e', color: '#fff', borderRadius: 8 }}>
      <p>Solana Actions y Blinks · Venta rápida · SOLANA DEVNET</p>
      {ficha && (
        <>
          <img src={ficha.icon} width={56} height={56} alt="Café" />
          <h1>{ficha.title}</h1>
          <p>{ficha.description}</p>
        </>
      )}
      <div style={{ margin: '20px 0' }}><WalletMultiButton /></div>
      <button
        onClick={registrar}
        disabled={!ficha || !wallet.publicKey || ocupado}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        {ficha?.label ?? 'Cargando…'}
      </button>
      <p style={{ marginTop: 20 }}>{mensaje}</p>
      {firma && (
        <p>
          <a href={`https://explorer.solana.com/tx/${firma}?cluster=devnet`} target="_blank" rel="noreferrer" style={{ color: '#14F195' }}>
            Ver transacción en Explorer
          </a>
        </p>
      )}
      <a href="/" style={{ color: '#aaa', display: 'block', marginTop: 20 }}>Volver al registro</a>
    </main>
  );
}