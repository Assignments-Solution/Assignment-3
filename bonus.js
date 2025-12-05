//! ///////////////////////////////////////////////////////////////



function majorityElement(nums) {
  const count = {};
  const n = nums.length;

  for (let num of nums) {
    count[num] = (count[num] || 0) + 1;
    if (count[num] > n / 2) {
      return num;
    }
  }
}

console.log(majorityElement([3, 3, 4])); 
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); 


//! ///////////////////////////////////////////////////////////////
