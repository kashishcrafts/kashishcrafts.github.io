// The 100 trees from models/random_forest.pkl. A leaf has feature -1 and holds its share of fraud.
export function walk([feature, value, left, right], row) {
  const path = [];
  let node = 0;
  while (feature[node] !== -1) {
    const goesLeft = Math.fround(row[feature[node]]) <= value[node];
    path.push([feature[node], goesLeft, value[node]]);
    node = goesLeft ? left[node] : right[node];
  }
  return { share: value[node], path };
}

export function vote(model, row) {
  const trees = model.trees.map((tree) => walk(tree, row));
  return { trees, probability: trees.reduce((sum, tree) => sum + tree.share, 0) / trees.length };
}
