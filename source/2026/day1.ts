
export const day1 = (data: string[], part: string) => {

let parsedData = data.map(line => parseInt(line))
                    .reduce((acc, curr) => {
                        acc[curr] = (acc[curr] || 0) + 1;
                        return acc;
            }, {} as Record<number, number>)
            
            let orderedData = Object.entries(parsedData).sort((a, b) => b[1] - a[1]);
                let orderedDescData = Object.entries(parsedData).sort((a, b) => a[1] - b[1]);

            let starOne = parseInt(orderedData[0][0]) * parseInt(orderedData[1][0])* parseInt(orderedData[2][0]);
            let starTwo = parseInt(orderedDescData[0][0]) * parseInt(orderedDescData[1][0]) * parseInt(orderedDescData[2][0]);

            if(part === "1"){
                return starOne;
            }
                return starTwo;
        }