function minCostWithDownAndRightMove(cost) {
  let numCols = cost[0].length;
  let numRows = cost.length;

  let dp = [0];

  dp[0] = cost[0][0];

  for (let i = 1; i < numCols; i++) {
    dp[i] = dp[i - 1] + cost[0][i];
  }

  for (let i = 1; i < numRows; i++) {
    // let prev = dp[0];
    dp[0] += cost[i][0];

    for (let j = 1; j < numCols; j++) {
      //   const temp = dp[j];
      dp[j] = cost[i][j] + Math.min(dp[j], dp[j - 1]);
      //   prev = temp;
    }
  }
  return dp[numCols - 1];
}

module.exports = minCostWithDownAndRightMove;
