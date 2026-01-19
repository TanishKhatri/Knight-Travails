const BOARD_SIZE = 8

let visited = [[5,2], [6,3], [3,2]];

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

function posIncludes(arr1, arr2) {
  return arr1.some((pos) => {
    return pos[0] === arr2[0] && pos[1] === arr2[1];
  });
}

function knightMoves(init, final) {

}