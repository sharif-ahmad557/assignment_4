//problem_solving_5------------------
function resultReport(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  if (marks.length === 0) {
    return {
      finalScore: 0,
      pass: 0,
      fail: 0,
    };
  }
  let total = 0;
  let passScore = 0;
  let failScore = 0;
  const passmark = 40;
  for (let i = 0; i < marks.length; i++) {
    const mark = marks[i];
    total += mark;
    if (mark >= passmark) {
      passScore++;
    } else {
      failScore++;
    }
  }
  let avarage = Math.round(total / marks.length);

  return {
    finalScore: avarage,
    pass: passScore,
    fail: failScore,
  };
}

console.log(resultReport([]));
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12, 87]));
console.log(resultReport([99]));
console.log(resultReport(100));
