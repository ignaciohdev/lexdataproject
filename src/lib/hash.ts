/** Huella SHA-256 real (Web Crypto) en hexadecimal, 64 caracteres. */
export async function sha256Hex(seed: string): Promise<string> {
	const data = new TextEncoder().encode(seed);
	const digest = await crypto.subtle.digest('SHA-256', data);
	return Array.from(new Uint8Array(digest))
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');
}

/** Folio de 6 dígitos derivado de la huella. */
export function folioFromHash(hash: string): number {
	return (parseInt(hash.slice(0, 8), 16) % 900000) + 100000;
}
