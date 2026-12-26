# Compare the same weekdays

When a counter misses a day, its observed-day average may shift because the mix of weekdays changed. This optional AI-assisted comparison matches Monday with Monday, Tuesday with Tuesday, and so on, then compares the sums only where both weeks reported. All counts and counter names are fictional.

```sh
node compare_weeks.js
node --test
```

The script prints JSON for all nine adjacent week pairs. Each result lists the number of matched days, the two paired totals, and percentage change against the earlier paired total. A reported zero stays in the pair. If no weekdays match, both sums and the percentage are `null`. If the earlier paired total is zero, the percentage is also `null` even though days matched.

For North route, the second week lacks a Wednesday. On the six weekdays that both weeks reported, the first week counted 1,350 trips and the second counted 1,235, a decline of about 8.5%. For West route, no weekdays match across either pair around its missing second week.

This controls only for which weekdays are represented. It does not adjust for holidays, weather or systematic sensor outages, and it is not a full-week estimate or a finding about real Berlin traffic. The existing dashboard is unchanged.
