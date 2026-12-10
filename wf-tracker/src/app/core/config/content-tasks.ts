import { contentTaskAvailable } from './content-availability';
import type { Task, TaskSection } from '../services/task-checklist.service';

const DAILY_WORLD_TASKS: Task[] = [
  {
    "id": "daily_world_syndicate_fornax",
    "label": "Fornax Alliance",
    "location": "Fonties / Garvon, Fornax",
    "prereq": "Tau",
    "description": "Complete Fornax Bounties or turn in Alliance cards for Standing."
  },
  {
    "id": "daily_world_syndicate_glaive",
    "label": "Cleaving Glaive",
    "location": "World-Seeder Oasis, Perita",
    "prereq": "Tau; Olivine completed",
    "description": "Deliver Rare Specimens to Catulast for Standing."
  }
];

const WEEKLY_TASKS: Task[] = [
  {
    "id": "weekly_cryobells",
    "label": "Claim Cryobells",
    "location": "Melica, Yuvan Peak",
    "prereq": "Angels of the Zariman + Whispers in the Walls; Elite Deep or Elite Temporal Archimedea unlocked",
    "description": "Claim 3 Cryobells each week; inventory cap 6."
  },
  {
    "id": "weekly_icebind",
    "label": "The Icebind",
    "location": "Yuvan Peak",
    "prereq": "Cryobell; Elite Deep or Elite Temporal Archimedea unlocked",
    "description": "Complete Icebind runs for Riven Splicers. The first clear grants the Cryobell Sumdali."
  },
  {
    "id": "weekly_hex_dates",
    "label": "The Hex — Captura Dates",
    "location": "Inbox",
    "prereq": "Loved (KIM Rank 7) with a Hex Protoframe",
    "description": "Claim the next date scene: five scenes per Hex member, sent at seven-day intervals."
  }
];

const WEEKLY_VENDOR_TASKS: Task[] = [
  {
    "id": "weekly_catulast_aya",
    "label": "Catulast — Aya",
    "location": "World-Seeder Oasis, Perita",
    "prereq": "Tau",
    "description": "Exchange Distilled Lashali for the three weekly Aya bundles: 5, 10 and 15 Aya."
  },
  {
    "id": "weekly_melica",
    "label": "Melica",
    "location": "Yuvan Peak / Chrysalith",
    "prereq": "Angels of the Zariman",
    "description": "Browse Classroom Supplies and the limited weekly Kuva offering."
  },
  {
    "id": "weekly_flare",
    "label": "Flare — Kuva",
    "location": "Höllvania Central Mall",
    "prereq": "The Hex",
    "description": "14,000 Kuva for 100 Beating Heartstrings; 3 purchases per week."
  },
  {
    "id": "weekly_husks",
    "label": "Isleweaver Husks — Kuva",
    "location": "Duviri",
    "prereq": "The Duviri Paradox",
    "description": "14,000 Kuva for 25 Scuttler Husks; 3 purchases per week."
  },
  {
    "id": "weekly_hunhow",
    "label": "Hunhow — Kuva",
    "location": "Pontis Tower",
    "prereq": "Jade Shadows: Constellations",
    "description": "17,000 Kuva for 35 Crimson and 35 Emerald Talents; 3 purchases per week."
  }
];

const OTHER_TASKS: Task[] = [
  {
    "id": "other_tau_vendors",
    "label": "Tau Vendors",
    "location": "Fornax / World-Seeder Oasis",
    "prereq": "Tau; Rising Tide and Reliquary Drive installed",
    "description": "Browse Fornax and Perita vendors. Natahgasa unlocks at Fornax Alliance Rank 5 and no longer accepts Moonflesh."
  },
  {
    "id": "other_tau_informer",
    "label": "The Fornax Informer",
    "location": "Fonties, Fornax",
    "prereq": "Tau; Fornax Alliance Rank 3 (Headliner)",
    "description": "Solve the three permanent cases. An incorrect accusation locks retries until the next daily reset."
  },
  {
    "id": "other_tau_ante",
    "label": "The Fornax Ante",
    "location": "Fonties, Fornax",
    "prereq": "Tau",
    "description": "Complete five challenges in each hub and unlock its final upgrade. Lastbloom Ante 5 requires manually absorbing 20 Eidolon Rainseeds."
  },
  {
    "id": "other_fables_story",
    "label": "Fables & Frontiers: Running Late",
    "location": "KIM / Amir",
    "prereq": "The Hex + The Hex Finale; The Hex Rank 5; Amir Close (Chemistry Rank 5)",
    "description": "Finish the permanent KIM story and browse Amir’s rewards. It remains available after its Nightwave season."
  },
  {
    "id": "other_prime_legends",
    "label": "Prime Legends",
    "location": "Catulast / Varzia",
    "prereq": "Tau for Perita farming",
    "description": "Ten older Prime sets are permanently available. Earn their relics on Perita or buy them with Catulast Standing; accessories remain Regal Aya purchases."
  },
  {
    "id": "other_kullervo_code",
    "label": "KULLERVO-PRIME Rewards",
    "location": "Official code redemption",
    "description": "Redeem through 31 December 2026 for Brothers In Arms Prime Display and Kullervo’s Hold Scene."
  },
  {
    "id": "other_conquera_claim",
    "label": "Conquera 2026 Rewards",
    "location": "Inbox / in-game Market",
    "description": "Claim unlocked PMCFQ rewards before the year-end login window closes; previous Conquera offerings return for 1 Credit through year-end."
  },
  {
    "id": "other_tennobaum_claim",
    "label": "Tennobaum 2026 Rewards",
    "location": "Inbox",
    "description": "Community milestone rewards are scheduled for 6 January 2027. Claim them once delivered; collection entries do not mark themselves owned."
  }
];

/** Append confirmed content without changing existing task IDs or saved completion. */
export function addContentTasks(sections: TaskSection[]): void {
  const daily = sections.find(s => s.id === 'daily');
  daily?.tasks.find(t => t.id === 'daily_world_syndicates')?.subtasks?.push(...DAILY_WORLD_TASKS);
  const weekly = sections.find(s => s.id === 'weekly');
  weekly?.tasks.push(...WEEKLY_TASKS);
  weekly?.tasks.find(t => t.id === 'weekly_vendors')?.subtasks?.push(...WEEKLY_VENDOR_TASKS);
  sections.find(s => s.id === 'other')?.tasks.push(...OTHER_TASKS.filter(task => contentTaskAvailable(task.id)));
}
