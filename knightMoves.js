function createNode(position, path) {
  return {
    position,
    path,
  };
}

function knightMoves(start, end) {

  const KNIGHT_MOVES = [
    [1, 2], [1, -2],
    [-1, 2], [-1, -2],
    [2, 1], [2, -1],
    [-2, 1], [-2, -1],
  ];

  function isWithinBoard(pos) {
    const [x, y] = pos;
    return x >= 0 && x < 8 && y >= 0 && y < 8;
  }

  const queue = [createNode(start, [start])];

  const visited = new Set();
  visited.add(start.toString());
  while (queue.length > 0) {
    const currentNode = queue.shift();
    const { position, path } = currentNode;

    if (position[0] === end[0] && position[1] === end[1]) {
      console.log(`=> You made it in ${path.length - 1} moves! Here's your path:`);
      path.forEach(p => console.log(`  [${p.join(',')}]`));
      return path;
    }

    for (const move of KNIGHT_MOVES) {
      const newPosition = [position[0] + move[0], position[1] + move[1]];

      if (isWithinBoard(newPosition) && !visited.has(newPosition.toString())) {
        visited.add(newPosition.toString());
        const newPath = [...path, newPosition];
        queue.push(createNode(newPosition, newPath));
      }
    }
  }
  return null;
}

export { knightMoves }