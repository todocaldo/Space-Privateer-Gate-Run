# Gate Run feature register

Reference builds are Space Privateer v0.6.0 and Gate Run v0.5.1. This register tracks behavior through Gate Run v0.5.7. Keep the expected player behavior and matching checks current when changing a system. Label deliberate removals and explain the design decision in the PR.

## Release checks

Run `node tests/regression.cjs` from the repository root with Node 24. The test executes the script in index.html with a simulated DOM and canvas. Compare index.html with Gate_Run_Sector_Lab_v0.5.7.html byte for byte. No game server or build step is required.

| Area | Status and expected behavior | Regression coverage |
| --- | --- | --- |
| Flight | Retained. Manual momentum, free coasting, moving rocks, brake, boost and aim-only steering. | Simulated station approach and aim. Check thumb reach and multi-touch on phone. |
| Guns | Retained. All starters fire fixed lasers into empty space. First blocker takes damage. 600 u pulse range. | Ray, miss, range, cooldown, cover and rock destruction tests. |
| Combat | Adapted. Missiles and rockets turn in flight. Pirates have shields, recharge, intercept aim, contact damage, memory and skill by sector. | Projectile travel, ammo, impact and regeneration. Playtest evasion and difficulty. |
| Art | Adapted. Socket flashes, tracking turrets, impact arcs, moving tethers and alternate hulls. | Canvas calls and cable persistence tested. Inspect alignment on hardware. |
| Equipment | Sector shops with limited stock, exceptional drops and no rank gate. Suppressors reveal after firing. Capacitors wait outside ion fields. | 1,000 seed shop sweep and buy, sell, fit and reload checks. Manually check combat utilities. |
| Cargo | Adapted. Stay below 55 u/s for 2 s or 1 s with rig. Choose one load or fuel alone. Dock to unload. Log allows jettison. Contracts reserve protected space. | Interrupted salvage, module custody, mass, jettison and protected berth. |
| Credits and fuel | Contracts, gear sales and intact hulks pay credits. Hulks pay 30 credits for scrap or 38 with a salvage rig. Raider wrecks provide fuel and possible gear. Fuel recovery is 7 from hulks and 2 from raider wrecks. | Kill, salvage and contract payouts, fuel recovery, permit progress and station fuel purchase. |
| Rescue | Restored. Three drifting pods, one reserved berth. Each survivor earns one third pay. At least one earns a permit on return. | Single and all three deliveries. |
| Towing | Ported spring and contact physics. Light, heavy and damaged variants. Break beyond 240 u and reconnect. | Spring response, break, save and reload. Test long braking runs manually. |
| Escort | Adapted. Ship follows route around rocks, can defend itself and stops when separated by 750 u. | Hail, link and cable exclusion. Playtest navigation around dense belts. |
| Capture | Adapted. Runner heads for exit, can restart after disable and needs a physical tow home. | Disable and restart tests. Check escape and handoff manually. |
| Defense | Adapted. Two waves at station or mine. | Simulated wave clear and payout. Test balance manually. |
| Hangar | Adapted. Name the starting frigate, change appearance and preset names, compare fittings and buy run-specific scanner, workshop or hold. | Station handlers, previews, preset swap and hold carryover. Check naming prompts on mobile. |
| Sectors | Hidden exit separate from arrival, two permits and no hostiles to cross. The final three sector pirates converge on the exit and pick up nearby targets sooner. Defense waves and an active capture target keep their own behavior. Finite contracts and fuel. Flagships every third sector. | Nine transitions, backtracking, depleted stock, final rally movement, targeting and fog of war. |
| Training | New docking prompts and isolated practice for each contract. | Enter every lesson, save and return with active run unchanged. |
| Persistence | Local autosave, v0.5.7 JSON export, v0.5.6 and v0.5.7 import, flight journal and diagnostic download. | JSON round trip, older export and invalid file rejection. Check native file picker, orientation, screen wake and hosted update manually. |

## Deliberate differences and limits

- Station docking replaces extraction. Cargo unloads automatically. Weapon drops from wrecks travel as cargo. Contract bonuses go directly to inventory.
- The starting purchase is represented by selecting a package on a common frigate. Hull appearance is cosmetic. There is no fleet purchase economy, scripted career or permanent pilot rank.
- The campaign uses sector blockades and limited resources. No sector countdown. Flight and combat run locally. Hosted update checks use the same origin.
- Current contracts in pre-v0.5.6 autosaves keep their original setup until completion. Accept a fresh job to see variants. New statistics start at migration. Previously collected scrap keeps its price.
- The test harness does not measure frame rate, visual overlap, physical controls or play balance. Before merging, use a landscape phone to dock, tow through a belt, test each weapon family and resume after backgrounding.

