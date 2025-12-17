export const calculateFee = (entry, exit) => {
const diffMs = exit - entry;
let hours = Math.ceil(diffMs / (1000 * 60 * 60));


let amount = 1500;
if (hours > 1) amount += (hours - 1) * 1000;


return { hours, amount };
};