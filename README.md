# Solana Actions y Blinks (Venta Rápida)

Este proyecto implementa una **Solana Action** y su **Blink** para registrar una venta de forma rápida. En lugar de llenar un formulario, el usuario abre una URL, ve una tarjeta con los detalles de la venta y firma la transacción con un solo clic desde su wallet [@WayLearnLatam]().

## 🚀 ¿Qué hace el proyecto?
1. **API (Servidor):** Un servidor en Node.js expone el endpoint `/api/actions/venta-rapida`. Cuando recibe una petición GET, devuelve los metadatos de la tarjeta (título, icono, descripción). Cuando recibe un POST con la dirección del usuario, devuelve una transacción lista para firmar.
2. **Cliente (Blink):** Una página en React (`/venta-rapida`) interpreta la respuesta de la API, dibuja la tarjeta y abre la wallet (Solflare) para que el usuario firme la transacción.
3. **Blockchain:** La transacción se envía a Devnet y se confirma. El usuario puede ver el resultado en Solana Explorer.

## ⚙️ Tecnologías
- Node.js (servidor HTTP).
- React + Vite (frontend).
- Solana Web3.js.
- Wallet: Solflare (Devnet).

## 🔗 Evidencia de Funcionamiento (Devnet)
- **Transacción exitosa:** [Ver en Solana Explorer](https://explorer.solana.com/tx/4VfhBsnKWbvffzFpB6wYFBXXVB9sFXDu7qiF49DgXGBDYz6gga4ijYEy2SLBr5JTNiyAeoU8ockzKUT61mtAixVP?cluster=devnet)

## ✅ Pruebas realizadas
1. **Carga de la tarjeta (GET):** Se abrió la URL `/venta-rapida` y se mostró la tarjeta con los datos del café, sin necesidad de conectar la wallet.
2. **Firma y ejecución (POST):** Se conectó la wallet del negocio, se pulsó el botón y se firmó la transacción en Solflare. La transacción se confirmó exitosamente en Devnet.

## 💡 Notas
- Este proyecto incluye un servidor Node.js para la API de la Action (puerto 8787) y el frontend en Vite (puerto 5173).
- Para ejecutarlo, se necesitan dos terminales: una para el servidor (`npm run blink:api`) y otra para el frontend (`npm run dev`).
- Las transacciones se realizan en Devnet y no implican fondos reales.
