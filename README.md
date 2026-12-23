# BotArena bidding strategy

[![make.fun bounty](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/fouroneadoa/botarena-bidding-strategy/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/fouroneadoa/botarena-bidding-strategy/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Deterministic sealed-bid strategy: pass when no valid bid exists; otherwise
bid cost (3 points per capacity unit) plus a scarcity-priced 60-80% share of
the surplus to the ceiling, one point lower from seat 2 (seat 1 wins ties).
Every bid is clamped into (cost, ceiling], so all bids are valid and the
same input always yields the same output.
