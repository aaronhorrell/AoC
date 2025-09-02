import { access } from "fs";

export const day2 = (data: string[], part: string) => {
  const processedData = data.map((row) =>
    row
      .split("\t")
      .map((number) => parseInt(number))
      .sort((a, b) => b - a)
  );
  console.log(processedData);
  const partOne = processedData.reduce((acc, curr) => {
    const diff = curr[0] - curr[curr.length - 1];
    return acc + diff;
  }, 0);

  if (part == "1") {
    return partOne;
  }

  const partTwo = processedData
    .map((row) => {
      for (let i = 0; i < row.length; i++) {
        for (let j = i + 1; j < row.length; j++) {
          if (row[i] % row[j] == 0) {
            return row[i] / row[j];
          }
          if (row[j] % row[i] == 0) {
            return row[j] / row[i];
          }
        }
      }
      return 0;
    })
    .reduce((acc, cur) => (acc += cur), 0);
  console.log(partTwo);
  return partTwo;
};
