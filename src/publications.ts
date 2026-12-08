export function mixClientPublications<T>(groups: readonly (readonly T[])[], random = Math.random): T[] {
  return groups.flatMap((group) => {
    const shuffled = [...group];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const swap = Math.floor(random() * (index + 1));
      [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
    }

    // Spread each client's pieces across the carousel, even when counts differ.
    return shuffled.map((item, index) => ({
      item,
      position: (index + 0.25 + random() * 0.5) / shuffled.length,
    }));
  }).sort((a, b) => a.position - b.position).map(({ item }) => item);
}
