enum WayPoints {
  r = 0,
  o = 1,
  y = 2,
  g = 3,
  b = 4,
  v = 5,
}
function distancesOfPattern(pattern: string[]): number {
  let currentWayPoint: WayPoints = WayPoints.r;
  let counter = 0;
  pattern.forEach((letter) => {
    let nextWayPoint = WayPoints[letter as keyof typeof WayPoints];
    counter +=
      nextWayPoint <= currentWayPoint
        ? nextWayPoint - currentWayPoint + 6
        : nextWayPoint - currentWayPoint;
    currentWayPoint = nextWayPoint;
  });
  return counter;
}

export const day2 = (data: string[], part: string) => {
  let parsedData = data.map((line) => line.split(""));

  let starTwo = 0;

  if (part === "1") {
    return distancesOfPattern(parsedData[0]);
  }

  let groupedData = parsedData[0].reduce(
    (acc, letter) => {
      let nextWayPoint = WayPoints[letter as keyof typeof WayPoints];

      acc[nextWayPoint] = (acc[nextWayPoint] || 0) + 1;

      return acc;
    },
    {} as Record<WayPoints, number>,
  );

  let orderedPattern = [
    ...Array(groupedData[WayPoints.r] || 0).fill("r"),
    ...Array(groupedData[WayPoints.v] || 0).fill("v"),
    ...Array(groupedData[WayPoints.b] || 0).fill("b"),
    ...Array(groupedData[WayPoints.g] || 0).fill("g"),
    ...Array(groupedData[WayPoints.y] || 0).fill("y"),
    ...Array(groupedData[WayPoints.o] || 0).fill("o"),
  ];
  console.log(orderedPattern);
  return distancesOfPattern(orderedPattern);
};
