const BOARD_SIZE = 8

function possibleMoves(pos, visited) {
  let x = pos[0];
  let y = pos[1];

  let allPossible = [
    [x + 1, y + 2],
    [x + 1, y - 2],
    [x + 2, y + 1],
    [x + 2, y - 1],
    [x - 1, y + 2],
    [x - 1, y - 2],
    [x - 2, y + 1],
    [x - 2, y - 1]
  ]

  return allPossible.filter((pos) => {
    return (pos[0] >= 0 && pos[0] < BOARD_SIZE) && (pos[1] >= 0 && pos[1] < BOARD_SIZE) && (!posIncludes(visited, pos));
  })
}

function posEquals(pos1, pos2) {
  return (pos1[0] === pos2[0]) && (pos1[1] === pos2[1]);
}

function posIncludes(arr1, arr2) {
  return arr1.some((pos) => {
    return pos[0] === arr2[0] && pos[1] === arr2[1];
  });
}

function knightMoves(init, final) {
  let Q = [];
  let path = [];
  let visited = [];
  Q.push(init);
  while (Q.length !== 0) {
    let curr = Q.shift();
    path.push(curr);
    if (posEquals(curr, final)) {
      return path;
    }
    visited.push(curr);
    Q.push(...possibleMoves(curr, visited));
  }
}

console.log(knightMoves([0,0], [0,4]));