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
};
