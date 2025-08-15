//problem_solving_1------------------
function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const fine = fare + (fare * 20) / 100 + 30;
  return fine;
}

//problem_solving_2------------------
function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  const result = str.replaceAll(" ", "").toUpperCase();

  return result;
}

//problem_solving_3------------------

function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  const team1 = player1.foul + player1.cardY + player1.cardR;
  const team2 = player2.foul + player2.cardY + player2.cardR;
  if (team1 < team2) {
    return player1.name;
  }
  if (team1 > team2) {
    return player2.name;
  }
  if (team1 === team2) {
    return "Tie";
  }
}

//problem_solving_4------------------
function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }

  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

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
