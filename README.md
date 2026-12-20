# Berlin cycling counts demo

An offline dashboard for comparing weekly bicycle counts while checking whether the counters actually reported. All 84 station-day slots are fictional. The three counter labels do not identify real sites, and the project uses no official Berlin data. AI-assisted development.

## Run it

Clone or download the repository, then open `index.html` in a browser. All assets are local; no backend or package install is needed. Use the counter selector to switch between the three examples.

![Dashboard preview: North route, with a partial second week](dashboard-preview.png)

## What the metrics mean

- A reported zero counts as a real observation. A missing day (`null`) does not count toward coverage or the daily-mean denominator.
- A week with zero reported days has no total or average. A partial total is **not** an estimate for the full week.
- North route has one missing day and one reported zero in its second week. It shows 1,235 trips across 6 reporting days, or 205.8 trips per reporting day. West route has no readings for the whole second week.

The chart compares observed-day averages. Partial coverage can bias those averages, so it flags incomplete weeks and shows the denominator beside the counts. This demo does not impute missing days or measure Berlin cycling demand.

## Check the calculations

Run `node --test` with Node.js 20 or newer. The tests cover known zero, fully missing weeks, partial coverage and invalid input.
