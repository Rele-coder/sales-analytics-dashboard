const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

const csvPath = path.join(__dirname, '..', 'data', 'chocolate-sales.csv');

const csvContent = fs.readFileSync(csvPath, 'utf8');

// Parse the CSV while respecting quoted fields.
const transactions = parse(csvContent, {
  columns: true,
  skip_empty_lines: true,
  trim: true
});

const monthlyTotals = {};

transactions.forEach((transaction) => {
  const date = new Date(
    `${transaction.Date.slice(7, 9)}-${transaction.Date.slice(3, 6)}-${transaction.Date.slice(0, 2)} UTC`
  );

  const month = date.toLocaleString('en-US', {
    month: 'short',
    timeZone: 'UTC'
  });

  const amount = Number(
    transaction.Amount.replace(/[$,]/g, '').trim()
  );

  const boxesShipped = Number(transaction['Boxes Shipped']);

  if (!monthlyTotals[month]) {
    monthlyTotals[month] = {
      month,
      sales: 0,
      transactions: 0,
      boxesShipped: 0
    };
  }

  monthlyTotals[month].sales += amount;
  monthlyTotals[month].transactions += 1;
  monthlyTotals[month].boxesShipped += boxesShipped;
});

const results = Object.values(monthlyTotals);

console.log('Total transactions:', transactions.length);
console.log('\nMonthly sales summary:');
console.table(results);
// Sort months into calendar order.
const monthOrder = [
  'Jan', 'Feb', 'Mar', 'Apr',
  'May', 'Jun', 'Jul', 'Aug',
  'Sep', 'Oct', 'Nov', 'Dec'
];

results.sort(
  (a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month)
);

// Save the processed data as JSON.
const outputPath = path.join(__dirname, '..', 'lib', 'sales-data.json');

fs.writeFileSync(
  outputPath,
  JSON.stringify(results, null, 2)
);

console.log('\nProcessed data saved to:', outputPath);