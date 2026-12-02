export const day2 = (data: string[], part: string) => {
  let parsedData = data.map((line) => line.split(""));
  enum wayPoints {
    r = 0,
    o = 1,
    y = 2,
    g = 3,
    b = 4,
    v = 5,
  }

  let currentWayPoint: wayPoints = wayPoints.r;

    let starOne = 0;
    let starTwo = 0;


  parsedData[0].forEach((letter) => {
    console.log(letter);
    console.log(currentWayPoint);
    console.log(starOne);
    let nextWayPoint = wayPoints[letter as keyof typeof wayPoints]
    starOne += nextWayPoint <= currentWayPoint ? nextWayPoint - currentWayPoint + 6 : nextWayPoint - currentWayPoint;
    currentWayPoint = nextWayPoint;
  });



  if (part === "1") {
    return starOne;
  }
  return starTwo;
};
