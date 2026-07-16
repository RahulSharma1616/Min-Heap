// min cost using diagonal, right and bottom move
function minCost(cost) {
  const dp = [];

  if (!cost.length || !cost[0].length) {
    throw new Error("empty array passed");
  }

  let numRows = cost.length;
  let numColumns = cost[0].length;

  if (numColumns === 1) {
    return cost.reduce((prev, row) => {
      return prev + row[0];
    }, 0);
  }

  if (numRows === 1) {
    return cost[0].reduce((prev, curr) => {
      return prev + curr;
    }, 0);
  }

  //initialize the first cell in dp
  dp[0] = cost[0][0];

  // fill the first dp row with min cost horizontally
  for (let i = 1; i < numColumns; i++) {
    dp[i] = dp[i - 1] + cost[0][i];
  }

  for (let i = 1; i < numRows; i++) {
    // store the original dp[0]
    let prev = dp[0];
    //update dp[0] for right step
    dp[0] = dp[0] + cost[i][0];

    for (let j = 1; j < numColumns; j++) {
      const temp = dp[j];
      // update dp[j] for min of diagonal, top, left step
      dp[j] = cost[i][j] + Math.min(prev, dp[j], dp[j - 1]);
      prev = temp;
    }
  }

  return dp[numColumns - 1];
}

module.exports = minCost;
