// Dummy data for Peak Performance PT — reflects a solo Brisbane studio running
// its first 12 weeks of a lead-gen funnel (Kickstart Guide -> Discovery Call -> 12-week program sale).

export const business = {
  clientName: 'Sarah Mitchell',
  businessName: 'Peak Performance PT',
  location: 'Brisbane, QLD',
  offerName: '12-Week Body Transformation',
  offerPrice: 3000,
  leadMagnet: '5-Day Kickstart Guide',
};

export const targets = {
  weeklyLeads: 5,
  monthlyLeads: 20,
  weeklyCallsBooked: 3,
  monthlyCallsBooked: 12,
  showUpRate: 0.8, // booked call -> showed
  closeRate: 0.3, // showed call -> sale
};

// 12 weeks of funnel data, oldest first. Numbers ramp up as the new
// lead-gen system (landing page + email nurture) beds in.
export const weeklyData = [
  { week: 'Wk 1',  weekOf: 'May 11', leads: 3, callsBooked: 1, callsShowed: 1, sales: 0 },
  { week: 'Wk 2',  weekOf: 'May 18', leads: 4, callsBooked: 2, callsShowed: 1, sales: 1 },
  { week: 'Wk 3',  weekOf: 'May 25', leads: 3, callsBooked: 1, callsShowed: 1, sales: 0 },
  { week: 'Wk 4',  weekOf: 'Jun 1',  leads: 5, callsBooked: 2, callsShowed: 2, sales: 1 },
  { week: 'Wk 5',  weekOf: 'Jun 8',  leads: 6, callsBooked: 3, callsShowed: 2, sales: 1 },
  { week: 'Wk 6',  weekOf: 'Jun 15', leads: 4, callsBooked: 2, callsShowed: 2, sales: 0 },
  { week: 'Wk 7',  weekOf: 'Jun 22', leads: 7, callsBooked: 4, callsShowed: 3, sales: 1 },
  { week: 'Wk 8',  weekOf: 'Jun 29', leads: 6, callsBooked: 3, callsShowed: 3, sales: 2 },
  { week: 'Wk 9',  weekOf: 'Jul 6',  leads: 8, callsBooked: 4, callsShowed: 3, sales: 1 },
  { week: 'Wk 10', weekOf: 'Jul 13', leads: 5, callsBooked: 2, callsShowed: 2, sales: 1 },
  { week: 'Wk 11', weekOf: 'Jul 20', leads: 7, callsBooked: 3, callsShowed: 3, sales: 2 },
  { week: 'Wk 12', weekOf: 'Jul 27', leads: 6, callsBooked: 3, callsShowed: 2, sales: 1 },
  { week: 'Wk 13', weekOf: 'Aug 3',  leads: 4, callsBooked: 2, callsShowed: 1, sales: 1 },
];

// Most recent complete week vs the current in-progress week.
export const currentWeekIndex = weeklyData.length - 1;

function sum(arr, key) {
  return arr.reduce((total, row) => total + row[key], 0);
}

export function getSummary() {
  const current = weeklyData[currentWeekIndex];
  const last4Weeks = weeklyData.slice(-4); // ~this month
  const allTime = weeklyData;

  const totals = {
    week: {
      leads: current.leads,
      callsBooked: current.callsBooked,
      callsShowed: current.callsShowed,
      sales: current.sales,
    },
    month: {
      leads: sum(last4Weeks, 'leads'),
      callsBooked: sum(last4Weeks, 'callsBooked'),
      callsShowed: sum(last4Weeks, 'callsShowed'),
      sales: sum(last4Weeks, 'sales'),
    },
    allTime: {
      leads: sum(allTime, 'leads'),
      callsBooked: sum(allTime, 'callsBooked'),
      callsShowed: sum(allTime, 'callsShowed'),
      sales: sum(allTime, 'sales'),
    },
  };

  const revenue = {
    month: totals.month.sales * business.offerPrice,
    allTime: totals.allTime.sales * business.offerPrice,
  };

  const conversion = {
    leadToBooked: totals.allTime.leads ? totals.allTime.callsBooked / totals.allTime.leads : 0,
    bookedToShowed: totals.allTime.callsBooked ? totals.allTime.callsShowed / totals.allTime.callsBooked : 0,
    showedToSale: totals.allTime.callsShowed ? totals.allTime.sales / totals.allTime.callsShowed : 0,
    leadToSale: totals.allTime.leads ? totals.allTime.sales / totals.allTime.leads : 0,
  };

  return { current, totals, revenue, conversion };
}

// green / amber / red against a target ratio
export function healthStatus(actual, target, { amberFloor = 0.7 } = {}) {
  if (target <= 0) return 'green';
  const ratio = actual / target;
  if (ratio >= 1) return 'green';
  if (ratio >= amberFloor) return 'amber';
  return 'red';
}
