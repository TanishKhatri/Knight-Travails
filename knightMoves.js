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
  let visited = [init];
  let parentGraph = [];
  let output = "";
  Q.push(init);
  if (posEquals(init, final)) {
    output = `You are already here:\n[${init}]`;
    return output;
  }

  outerloop: while (Q.length !== 0) {
    let curr = Q.shift();
    let pM = possibleMoves(curr, visited);
    for (let move of pM) {
      parentGraph.push([curr, move]);
      visited.push(move);
      if (posEquals(move, final)) {
        break outerloop;
      }
    }
    Q.push(...pM);
  }

  let shortestPath = shortestPathFromParentGraph(parentGraph);
  output += `You made it in ${shortestPath.length - 1} moves! Here's your path:\n`
  for (let pos of shortestPath) {
    output += `[${pos}]\n`;
  }
  return output;
}
console.log(knightMoves([0,0],[4,4]));

function shortestPathFromParentGraph(graph) {
  let path = [];
  let traversal = graph[graph.length - 1];
  path.push(traversal[1]);
  for (let i = graph.length - 1; i >= 0; i--) {
    let parent = traversal[0];
    if (graph[i][1] === parent) {
      traversal = graph[i];
      path.push(traversal[1]);
    }
  }
  path.push(traversal[0]);
  return path.reverse();
}