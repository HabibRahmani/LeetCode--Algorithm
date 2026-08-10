// Write a function to find the longest common prefix string amongst an array of strings.

// If there is no common prefix, return an empty string "".

// Example 1:

// Input: strs = ["flower","flow","flight"]
// Output: "fl"
// Example 2:

// Input: strs = ["dog","racecar","car"]
// Output: ""
// Explanation: There is no common prefix among the input strings.

/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
  let prefix = "";

  for (let i = 0; i < strs[0].length; i++) {
    let currCharPrefix = "";

    for (let j = 0; j < strs.length; j++) {
      if (j == 0) currCharPrefix = strs[j][i];
      if (currCharPrefix != strs[j][i]) return prefix;
    }

    if (currCharPrefix != "") prefix += currCharPrefix;
  }

  return prefix;
};
