import { PublicKey, Transaction, SystemProgram } from '@solana/web3.js';

export const oferta = { sku: 'CAF01', descripcion: 'Café de la casa', monto: 50 };

export class Problema extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export function clave(s: unknown) {
  if (typeof s !== 'string') throw new Problema(400, 'Se requiere account en base58.');
  try { return new PublicKey(s); } catch { throw new Problema(400, 'Dirección pública inválida.'); }
}

export function configuracion() {
  if (!process.env.BLINK_OWNER?.trim()) throw Error('Falta BLINK_OWNER en .env.blink.local');
  return {
    owner: clave(process.env.BLINK_OWNER.trim()),
    negocio: process.env.BLINK_NEGOCIO ?? 'Cafeteria',
    id: Number(process.env.BLINK_CLIENTE ?? 1),
    origen: new URL(process.env.BLINK_ORIGEN ?? 'http://localhost:5173').origin,
  };
}

type Config = ReturnType<typeof configuracion>;

export function metadata(c: Config) {
  return {
    type: 'action',
    title: 'Venta rápida · ' + c.negocio,
    icon: c.origen + '/cafe.svg',
    label: 'Registrar café',
    description: `Devnet · Cliente #${c.id} · ${oferta.descripcion} (${oferta.sku}) · Importe ${oferta.monto} unidades.`,
  };
}

// Esta función arma la transacción sin depender de tu programa de reservas
export async function preparar(c: Config, cuenta: unknown, rpc: any) {
  const firmante = clave(cuenta);
  if (!firmante.equals(c.owner)) throw new Problema(403, 'Esta venta la firma la wallet del negocio.');
  
  const vigencia = await rpc.getLatestBlockhash('confirmed');
  
  // Hacemos una transferencia simbólica de 0 SOL para que la wallet tenga algo que firmar
  const tx = new Transaction({ feePayer: firmante, ...vigencia }).add(
    SystemProgram.transfer({
      fromPubkey: firmante,
      toPubkey: firmante, // Se transfiere a sí mismo 0 SOL
      lamports: 0,
    })
  );
  
  return {
    type: 'transaction',
    transaction: tx.serialize({ requireAllSignatures: false, verifySignatures: false }).toString('base64'),
    message: 'Registrar café en Devnet.',
  };
}