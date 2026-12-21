/** Shared pure allocator; caller owns reservation and concurrency. */
export function createNavigationIdAllocator(issued) {
  let max = issued.filter(id => /^[0-9a-f]{12}$/.test(id)).reduce((n,id)=>Math.max(n,Number.parseInt(id,16)),0);
  return () => {
    if (max >= 0xffffffffffff) throw new Error('Navegación: espacio hexadecimal de IDs agotado.');
    return (++max).toString(16).padStart(12,'0');
  };
}
