/**
 * Mutants & Masterminds 3rd Edition SRD Quick Reference Data
 * Verified against the local Open Game License (OGL 1.0a) MM3e SRD.
 * Uses {imperial|metric} inline unit tokens for live unit switching.
 */

const SECTION_GROUPS = [
    { id: "actions", label: "Action Economy" },
    { id: "combat", label: "Combat & Conditions" },
    { id: "heroic", label: "Heroic Resources" },
    { id: "world", label: "World & Measures" }
];

const SECTIONS_DATA = [
    {
        id: "movement",
        group: "actions",
        layout: "action-list",
        title: "Move Actions",
        limit: "1 / turn (or 2 if trading Standard)",
        subtitle: "Move your speed rank as a move action in an available movement mode, or perform physical positioning and object handling.",
        items: [
            {
                title: "Move",
                type: "Move",
                mechanicTag: "Speed 0 = {30 ft|9 m}",
                subtitle: "Move up to your speed rank in an available movement mode",
                reference: "SRD: Action & Adventure (Move Action)",
                bullets: [
                    "As a move action, move up to your speed rank in any available movement mode. Normal human ground speed is Rank 0 ({30 feet|9 meters} per 6-second round).",
                    "You can exchange your standard action for a second move action, moving your speed rank distance each time.",
                    "You cannot split movement before and after a standard action unless you have the Move-by Action advantage.",
                    "As a free action, make a DC 15 Athletics check to run faster: one or more degrees of success increases your ground speed rank by +1 for one round."
                ]
            },
            {
                title: "Acrobatics (Balance & Tumble)",
                type: "Move or Free",
                mechanicTag: "Balance DC 5-20 / Tumble DC 5",
                subtitle: "Cross narrow surfaces at ground speed -1 rank, or lessen falling damage",
                requirement: "Trained only. You are Vulnerable while balancing unless you accept a +5 increase to the Acrobatics DC.",
                reference: "SRD: Skills (Acrobatics)",
                bullets: [
                    "Move along a precarious surface at ground speed -1 rank with an Acrobatics check: DC 5 for a wide ledge ({1-3 ft|0.3-1 m}), DC 10 for a narrow ledge ({under 1 ft|under 30 cm}), DC 15 for a balance beam, DC 20 for a tightrope.",
                    "One degree of failure means you spend your move action maintaining balance without moving. Two or more degrees of failure means you lose balance and fall.",
                    "If you fail a resistance check while balancing, make an immediate Acrobatics check against the original DC to avoid falling.",
                    "Tumbling: Make a DC 5 Acrobatics check to reduce falling damage by 1 rank per degree of success. A fall reduced to Rank 0 inflicts no damage and lets you roll to your feet as a free action."
                ]
            },
            {
                title: "Crawl",
                type: "Move",
                mechanicTag: "Ground Speed -1 rank",
                subtitle: "Move while prone at half normal ground speed",
                requirement: "Character must be Prone. Movement (Slither) lets you crawl at normal ground speed.",
                reference: "SRD: Action & Adventure (Crawl Action)",
                bullets: [
                    "While prone, you can only move by crawling at your normal ground speed rank -1 ({15 feet|4.5 meters} for Speed 0).",
                    "Characters with the Slither effect of the Movement power crawl at their normal ground speed.",
                    "Standing up from prone requires a separate Move action (or a Free action with Instant Up or DC 20 Acrobatics)."
                ]
            },
            {
                title: "Escape",
                type: "Move",
                mechanicTag: "Athletics or Acrobatics vs. 10 + Rank",
                subtitle: "Break free from a grab or physical hold",
                requirement: "Target must currently be grabbed, Restrained, or Bound.",
                reference: "SRD: Action & Adventure (Escape Action) & Gadgets & Gear",
                bullets: [
                    "To escape a grab, make an Athletics or Acrobatics check against the routine check result (10 + rank) of your opponent's Strength or grab effect.",
                    "Success immediately ends the grab and lets you move away from your opponent up to your normal ground speed -1 rank.",
                    "If the check fails, you remain grabbed.",
                    "Escaping mundane handcuffs or plastic restraints outside a grab uses Sleight of Hand (DC 20), or Technology (DC 20) to pick steel handcuff locks."
                ]
            },
            {
                title: "Handle Object / Draw Weapon",
                type: "Move",
                mechanicTag: "Draw, stow, pick up, stand",
                subtitle: "Draw or stow gear, pick up an item, or open a door",
                reference: "SRD: Action & Adventure (Action Types)",
                bullets: [
                    "Move actions include drawing or stowing a weapon or other object, picking up an unattended object, or similar brief interactions.",
                    "Minor actions such as dropping a held item, dropping prone, or speaking a sentence or two are Free actions.",
                    "Complex tasks like picking a lock, setting a detonator, or operating an unfamiliar device require a Standard action or longer with an appropriate Technology or Sleight of Hand check."
                ]
            },
            {
                title: "Stand Up",
                type: "Move",
                mechanicTag: "Move (Free: DC 20 Acrobatics)",
                subtitle: "Rise from a prone position",
                requirement: "Character must be Prone.",
                reference: "SRD: Action & Adventure (Stand Action)",
                bullets: [
                    "Standing up from a prone position requires a Move action.",
                    "You can stand as a Free action by succeeding on a DC 20 Acrobatics check (failure means you remain prone).",
                    "Characters with the Instant Up advantage can stand from prone as a Free action with no skill check."
                ]
            },
            {
                title: "Command",
                type: "Move",
                mechanicTag: "1 group or minion / Move",
                subtitle: "Issue a command to a minion or thrall under your control",
                requirement: "Target must be a minion or thrall under your control.",
                reference: "SRD: Action & Adventure (Command Action)",
                bullets: [
                    "Issuing a command to a character under your control (a minion or thrall) requires a Move action.",
                    "Issuing different commands to different characters or separate groups requires a separate Move action for each.",
                    "You can issue up to two commands in one round by trading your Standard action for a second Move action."
                ]
            }
        ]
    },
    {
        id: "standard",
        group: "actions",
        layout: "action-list",
        title: "Standard Actions",
        limit: "1 / turn",
        subtitle: "Main combat attacks, tactical setups, defensive stances, and active power or skill uses.",
        items: [
            {
                title: "Attack (Close)",
                type: "Standard",
                mechanicTag: "d20 + Close vs. 10 + Parry",
                subtitle: "Close attack check against target Parry DC",
                reference: "SRD: Action & Adventure (Attacks) & The Basics",
                bullets: [
                    "Roll d20 + Close attack bonus against the target's Parry Defense Class (10 + Parry rank).",
                    "Natural 20 always hits and scores a threat; it is a Critical Hit if the total check equals or exceeds the target's Defense Class. Natural 1 always misses.",
                    "Unarmed close damage equals Strength rank. Strength-based melee weapons add Strength to weapon Damage (limited by series Power Level; mundane weapons break if exerted Strength exceeds weapon Toughness)."
                ]
            },
            {
                title: "Attack (Ranged)",
                type: "Standard",
                mechanicTag: "d20 + Ranged vs. 10 + Dodge",
                subtitle: "Ranged attack check against target Dodge DC across range bands",
                reference: "SRD: Action & Adventure (Range & Attacks)",
                bullets: [
                    "Roll d20 + Ranged attack bonus against the target's Dodge Defense Class (10 + Dodge rank).",
                    "Range bands: Short (up to Rank x {25 feet|7.5 meters}, no penalty), Medium (up to Rank x {50 feet|15 meters}, -2 circumstance), Long (up to Rank x {100 feet|30 meters}, -5 circumstance). Targets beyond Long range cannot be attacked.",
                    "No special penalty applies simply for shooting into close combat, though cover from intervening characters may apply.",
                    "The Precise Attack advantage ignores attack check penalties for either cover or concealment (per rank), except total cover."
                ]
            },
            {
                title: "Aid",
                type: "Standard",
                mechanicTag: "Attack vs. DC 10 -> +2 / +5",
                subtitle: "Grant an engaged ally a +2 or +5 circumstance bonus",
                requirement: "You must be in position to attack the opponent your ally is engaged in melee with.",
                reference: "SRD: Action & Adventure (Aid Action)",
                bullets: [
                    "Make an attack check against DC 10 as a Standard action. You do not hit or affect the opponent directly.",
                    "Success grants your ally a +2 circumstance bonus on an attack check against that opponent OR +2 to Defense against that opponent (your choice) until the end of your ally's next turn.",
                    "Three or more degrees of success (result 20+) grant a +5 circumstance bonus instead.",
                    "Unlike standard team checks, failing an Aid check does not penalize your ally."
                ]
            },
            {
                title: "Aim",
                type: "Standard",
                mechanicTag: "+5 close / +2 distant",
                subtitle: "Line up an attack for a circumstance bonus on your next action",
                requirement: "You are Vulnerable while aiming. Maintaining aim requires a Free action, and your immediate next action must be the attack.",
                reference: "SRD: Action & Adventure (Aim Action)",
                bullets: [
                    "Spend a Standard action to line up an attack. You are Vulnerable (active defenses halved) while aiming.",
                    "Grants a +5 circumstance bonus on your attack check for a close attack or a ranged attack at close range.",
                    "Grants a +2 circumstance bonus on your attack check for a ranged attack from greater distance.",
                    "Maintaining aim before attacking requires a Free action; taking any action other than the attack spoils your aim and loses the bonus."
                ]
            },
            {
                title: "Charge",
                type: "Standard",
                mechanicTag: "Move Speed + Close Attack (-2)",
                subtitle: "Rush in a straight line and make a close attack at -2",
                requirement: "Must move in a relatively straight line toward the target using an available movement mode.",
                reference: "SRD: Action & Adventure (Charge Action)",
                bullets: [
                    "Move up to your speed rank in a relatively straight line toward your target, then perform a close attack at the end of the movement with a -2 circumstance penalty.",
                    "You can combine a Charge with a Move action on the same turn to move up to twice your speed rank before attacking.",
                    "To convert movement speed into damage, declare a Slam Attack maneuver as part of the Charge."
                ]
            },
            {
                title: "Defend",
                type: "Standard",
                mechanicTag: "Opposed Defense (min roll 11)",
                subtitle: "Roll active defenses actively with a minimum die result of 11",
                reference: "SRD: Action & Adventure (Defend Action)",
                bullets: [
                    "Instead of attacking, make an opposed check of your appropriate active defense (Dodge or Parry) against every attack made on you until the start of your next turn.",
                    "Add 10 to any die roll of 10 or less on these checks (ensuring a minimum die result of 11, identical to spending a Victory Point).",
                    "The attacker must equal or exceed your opposed check result in order to hit you.",
                    "The Improved Defense advantage grants an additional +2 circumstance bonus to active defense checks when taking the Defend action."
                ]
            },
            {
                title: "Disarm",
                type: "Standard",
                mechanicTag: "Attack -2 (-5 Ranged) -> Opposed Str",
                subtitle: "Knock a held weapon or device out of an opponent's grasp",
                requirement: "Target must be holding an item. Improved Disarm removes the attack penalty and prevents counter-disarms.",
                reference: "SRD: Action & Adventure (Disarm Action)",
                bullets: [
                    "Make an attack check against the defender at a -2 penalty (-5 penalty for a ranged disarm).",
                    "If the attack hits, make an opposed check of your attack's Damage rank against the defender's Strength rank.",
                    "If you win, the defender drops the held item. If you disarmed unarmed, you can grab the dropped item as a Free action.",
                    "If you attempt a disarm with a melee weapon and lose the opposed check, the defender immediately gets a Reaction attempt to disarm you (another Damage vs. Strength check)."
                ]
            },
            {
                title: "Grab",
                type: "Standard",
                mechanicTag: "Close Hit -> Resist Str or Dodge",
                subtitle: "Restrain or bind an opponent in melee",
                requirement: "Requires at least one free limb unless you have Improved Grab (which also avoids the Vulnerable condition while grabbing).",
                reference: "SRD: Action & Adventure (Grab Action) & Advantages",
                bullets: [
                    "Make a close attack check against the target. On a hit, the target makes a resistance check using the better of Strength or Dodge against your Strength (or grab effect rank).",
                    "One degree of success leaves the target Restrained (hindered and vulnerable, or immobile if held by you). Two or more degrees leave the target Bound (defenseless, immobile, and impaired).",
                    "You are Hindered and Vulnerable while holding an opponent. Maintaining a grab is a Free action each turn, leaving your Standard action free to inflict Strength damage or attempt another Grab to improve the hold (degrees are cumulative, but losing lets the target escape).",
                    "To drag a restrained or bound target when moving, the target gets a Strength resistance check against your Strength; if it succeeds, you are immobilized that turn unless you release the hold."
                ]
            },
            {
                title: "Ready",
                type: "Standard",
                mechanicTag: "Prepare 1 action + trigger",
                subtitle: "Prepare a standard, move, or free action to trigger as a reaction",
                reference: "SRD: Action & Adventure (Ready Action)",
                bullets: [
                    "Specify a single standard, move, or free action and the exact trigger circumstances. You can still take your Move action normally.",
                    "When the stated condition occurs before your next turn, execute the readied action as a Reaction. Your initiative shifts permanently to that point in the order.",
                    "If the trigger does not occur before your next turn starts, the readied action is lost."
                ]
            },
            {
                title: "Recover",
                type: "Standard (Full Turn)",
                mechanicTag: "1 / conflict (+2 Defense)",
                subtitle: "Spend your entire turn to remove worst damage/fatigue or retry a save",
                requirement: "Takes your entire turn (cannot also take a Move action). Usable only once per conflict.",
                reference: "SRD: Action & Adventure (Recover Action)",
                bullets: [
                    "Remove your highest level of damage or fatigue, OR make an immediate resistance check against an ongoing effect (in addition to your normal end-of-turn check).",
                    "You gain a +2 bonus to your active defenses (Dodge and Parry) until the start of your next turn.",
                    "Usable only once per conflict. Further recovery requires rest, Healing/Regeneration, or outside aid."
                ]
            },
            {
                title: "Smash",
                type: "Standard",
                mechanicTag: "Held object: -5 Attack",
                subtitle: "Attack an object held or worn by another character",
                requirement: "Improved Smash removes the -5 circumstance penalty when attacking held objects.",
                reference: "SRD: Action & Adventure (Smash Action & Damaging Objects)",
                bullets: [
                    "Make an attack check against the defense of the character holding or wearing the object, at a -5 circumstance penalty if attacking a held object.",
                    "If the attack hits, inflict Damage on the object rather than the character (see Damaging Objects under Damage & Toughness).",
                    "Unattended inanimate objects are Defenseless (base DC 10) and subject to routine checks or automatic critical hits on a normal roll."
                ]
            },
            {
                title: "Trip",
                type: "Standard",
                mechanicTag: "Close -2 -> Acro/Ath vs. Acro/Ath",
                subtitle: "Knock an opponent prone with an opposed Acrobatics or Athletics check",
                requirement: "Improved Trip removes the -2 attack penalty and prevents counter-trips.",
                reference: "SRD: Action & Adventure (Trip Action)",
                bullets: [
                    "Make a close attack check against the opponent's Parry with a -2 circumstance penalty.",
                    "If the attack hits, make an opposed check of your Acrobatics or Athletics against the opponent's Acrobatics or Athletics (each uses their higher bonus).",
                    "If you win, the defender is knocked Prone in an adjacent space of your choice.",
                    "If you lose, the defender immediately gets an opposed check to trip you in return."
                ]
            }
        ]
    },
    {
        id: "free",
        group: "actions",
        layout: "action-list",
        title: "Free Actions",
        limit: "As many as GM allows",
        subtitle: "Negligible-time actions performed freely during your turn alongside other actions.",
        items: [
            {
                title: "Drop an Item",
                type: "Free",
                mechanicTag: "Release held gear",
                subtitle: "Drop a held object or weapon on your turn",
                reference: "SRD: Action & Adventure (Drop An Item)",
                bullets: [
                    "Dropping a held object requires no significant time and counts as a Free action.",
                    "Dropping or throwing an object with the intent to hit a target or deal damage is a Standard attack action."
                ]
            },
            {
                title: "Drop Prone",
                type: "Free",
                mechanicTag: "Drop flat (+5 vs. Ranged)",
                subtitle: "Drop to the ground for cover against ranged attacks",
                reference: "SRD: Action & Adventure (Drop Prone) & Conditions",
                bullets: [
                    "Dropping to a prone position is a Free action.",
                    "While prone, ranged attackers suffer a -5 penalty against you (effective total cover against ranged), but close attackers gain +5 to hit you, your close attacks suffer -5, and you are Hindered.",
                    "Getting back up requires a Move action (or a Free action with Instant Up or DC 20 Acrobatics)."
                ]
            },
            {
                title: "Speak",
                type: "Free",
                mechanicTag: "1-2 sentences",
                subtitle: "Speak a brief sentence or two during action rounds",
                reference: "SRD: The Basics & Action & Adventure",
                bullets: [
                    "Speaking a sentence or two during your turn is a Free action.",
                    "Using Interaction skills (Deception, Intimidation, Persuasion) to influence targets in combat normally requires a Standard action."
                ]
            },
            {
                title: "Toggle or Maintain Power",
                type: "Free",
                mechanicTag: "Free on your turn",
                subtitle: "Activate sustained powers, switch array slots, or cease concentration",
                reference: "SRD: The Basics & Powers",
                bullets: [
                    "Activating or maintaining a Sustained effect, or ending concentration on a power, is a Free action.",
                    "Switching between Alternate Effects in an array is a Free action once per turn."
                ]
            }
        ]
    },
    {
        id: "reaction",
        group: "actions",
        layout: "action-list",
        title: "Reactions & No Action",
        limit: "When triggered",
        subtitle: "Responses triggered outside your normal action allotment, plus non-action turn timing rules.",
        items: [
            {
                title: "Reaction Powers & Triggers",
                type: "Reaction",
                mechanicTag: "Triggers off-turn",
                subtitle: "Automatic response to a specified trigger, even on another turn",
                reference: "SRD: Action & Adventure (Action Types) & Modifiers",
                bullets: [
                    "A Reaction happens in response to an external event, even when it is not your turn, and does not reduce your actions on your turn.",
                    "Examples include powers with the Reaction extra, readied actions resolving on their trigger, and defender counter-disarm or counter-trip attempts.",
                    "You can react as often as triggering circumstances dictate, subject to any once-per-round trait limits."
                ]
            },
            {
                title: "Interpose",
                type: "Reaction",
                mechanicTag: "1 / round (auto-hit on you)",
                subtitle: "Intercept an attack hitting an adjacent or reachable ally",
                requirement: "Requires the Interpose advantage. Ally must be within range of your normal movement, and the attack must require an attack check.",
                reference: "SRD: Advantages (Interpose)",
                bullets: [
                    "Once per round, when an ally within range of your normal movement is hit by an attack, place yourself between the attacker and your ally as a Reaction.",
                    "You become the target of the attack instead: the attack hits you rather than your ally, and you suffer its effects normally.",
                    "You cannot use Interpose against Area effects or Perception-range attacks, only attacks that require an attack check."
                ]
            },
            {
                title: "Countering Effects",
                type: "Reaction or Ready",
                mechanicTag: "Opposed d20 + Rank check",
                subtitle: "Negate an incoming or ongoing power with an opposing or matching descriptor",
                requirement: "Requires a Readied standard action, a Reaction-capable power, or spending 1 Victory Point for an Instant Counter.",
                reference: "SRD: Power Effects (Countering Effects) & Victory Points",
                bullets: [
                    "Two effects with opposed descriptors (fire vs. cold, light vs. darkness) or matching descriptors in fields like magic or mental powers can counter each other at GM discretion; Nullify can counter any effect of its chosen descriptor.",
                    "When an opponent uses a power you can counter, use your readied (or Reaction) effect and make an opposed check: d20 + your rank vs. d20 + opponent's rank. If you win, both powers cancel with no effect.",
                    "You can also counter ongoing effects or lingering results (such as ignited flames) as a normal action using an opposed rank check.",
                    "Spending 1 Victory Point lets you attempt to counter an effect used against you as an immediate Reaction without readying."
                ]
            },
            {
                title: "Delay",
                type: "No Action",
                mechanicTag: "Shift initiative later",
                subtitle: "Postpone your entire turn until later in the round",
                requirement: "You cannot delay if you have already taken an action on your turn or are unable to act.",
                reference: "SRD: Action & Adventure (Delay No Action)",
                bullets: [
                    "Delay your entire turn and act at any point after another character has acted. Your initiative moves permanently to that new slot.",
                    "If you do not act before your original initiative arrives on the next round, your delayed turn is lost and your initiative remains unchanged.",
                    "Beneficial effects lasting until the end of your turn end immediately when you delay; harmful effects and resistance checks wait until after you actually take your turn."
                ]
            }
        ]
    },
    {
        id: "maneuvers",
        group: "combat",
        layout: "maneuver-table",
        title: "Combat Maneuvers",
        limit: "Declared before rolling",
        subtitle: "Optional combat trade-offs and tactical maneuvers. Trade-off maneuvers adjust modifiers up to +/-2 by default, or +/-5 with the matching Advantage.",
        items: [
            {
                title: "Accurate Attack",
                type: "Trade-off",
                mechanicTag: "-2 Effect -> +2 Attack",
                upgrade: "+/-5 with Accurate Attack advantage",
                subtitle: "Trade effect modifier for attack bonus until start of next turn",
                reference: "SRD: Action & Adventure (Accurate Attack)",
                bullets: [
                    "Take a penalty of up to -2 on your attack's effect modifier to add the same number (up to +2) to your attack bonus.",
                    "Effect modifier cannot be reduced below +0, and attack bonus cannot more than double.",
                    "Declared before making the attack check; lasts until the start of your next turn.",
                    "With the Accurate Attack advantage, you can trade up to -5 effect for +5 attack."
                ]
            },
            {
                title: "All-Out Attack",
                type: "Trade-off",
                mechanicTag: "-2 Defenses -> +2 Attack",
                upgrade: "+/-5 with All-Out Attack advantage",
                subtitle: "Trade Dodge and Parry for attack bonus until start of next turn",
                reference: "SRD: Action & Adventure (All-Out Attack)",
                bullets: [
                    "Take a penalty of up to -2 on your active defenses (Dodge and Parry) to add the same number (up to +2) to your attack bonus.",
                    "Defense bonuses cannot be reduced below +0, and attack bonus cannot more than double.",
                    "Declared before rolling; lasts until the start of your next turn.",
                    "With the All-Out Attack advantage, you can trade up to -5 active defenses for +5 attack."
                ]
            },
            {
                title: "Defensive Attack",
                type: "Trade-off",
                mechanicTag: "-2 Attack -> +2 Defenses",
                upgrade: "+/-5 with Defensive Attack advantage",
                subtitle: "Trade attack bonus for Dodge and Parry until start of next turn",
                reference: "SRD: Action & Adventure (Defensive Attack)",
                bullets: [
                    "Take a penalty of up to -2 on your attack bonus to add the same number (up to +2) to your active defenses (Dodge and Parry).",
                    "Attack bonus cannot be reduced below +0, and defense bonuses cannot more than double. Lasts until the start of your next turn.",
                    "Does not apply to effects requiring no attack check or allowing no resistance check.",
                    "With the Defensive Attack advantage, you can trade up to -5 attack for +5 active defenses."
                ]
            },
            {
                title: "Power Attack",
                type: "Trade-off",
                mechanicTag: "-2 Attack -> +2 Effect",
                upgrade: "+/-5 with Power Attack advantage",
                subtitle: "Trade attack bonus for effect bonus until start of next turn",
                reference: "SRD: Action & Adventure (Power Attack)",
                bullets: [
                    "Take a penalty of up to -2 on your attack bonus to add the same number (up to +2) to your attack's effect bonus.",
                    "Attack bonus cannot be reduced below +0, and effect bonus cannot more than double. Lasts until the start of your next turn.",
                    "Does not apply to effects requiring no attack check or allowing no resistance check.",
                    "With the Power Attack advantage, you can trade up to -5 attack for +5 effect."
                ]
            },
            {
                title: "Demoralize",
                type: "Standard (Skill)",
                mechanicTag: "Intimidation vs. Insight/Will",
                upgrade: "1+ deg: Impaired / 4+ deg: Disabled",
                subtitle: "Intimidate a foe into Impaired (-2) or Disabled (-5) until end of next round",
                reference: "SRD: Action & Adventure (Demoralize) & Skills (Intimidation)",
                bullets: [
                    "Make an Intimidation check as a Standard action opposed by the better of your target's Insight or Will defense.",
                    "Success makes the target Impaired (-2 circumstance penalty on checks) until the end of your next round.",
                    "Four or more degrees of success make the target Disabled (-5 circumstance penalty on checks) until the end of your next round.",
                    "You can intimidate a group of minions who can see and hear you with a single check against one GM resistance roll for the group."
                ]
            },
            {
                title: "Feint",
                type: "Standard (Skill)",
                mechanicTag: "Deception vs. Deception/Insight",
                upgrade: "Agile Feint (Acrobatics) / Startle (Intimidation)",
                subtitle: "Make target Vulnerable against your next attack until end of next round",
                reference: "SRD: Action & Adventure (Feint) & Advantages",
                bullets: [
                    "Make a Deception check as a Standard action opposed by the better of your target's Deception or Insight.",
                    "Success renders the target Vulnerable (active defenses halved) against your next attack until the end of your next round.",
                    "The Agile Feint advantage lets you feint using Acrobatics instead of Deception.",
                    "The Startle advantage lets you feint using Intimidation instead of Deception (target resists with Insight or Will)."
                ]
            },
            {
                title: "Finishing Attack",
                type: "Close vs. Defenseless",
                mechanicTag: "Routine hit OR Crit at DC 10",
                upgrade: "3+ deg Damage fail (lethal) = Dead",
                subtitle: "Routine hit or automatic critical hit against a Defenseless foe",
                requirement: "Target must be Defenseless at close range.",
                reference: "SRD: Action & Adventure (Finishing Attack)",
                bullets: [
                    "Attacking a defenseless target at close range may be made as a routine check (automatic hit when total meets DC 10).",
                    "If you roll normally against DC 10 instead, any hit is automatically a Critical Hit (+5 circumstance bonus to effect resistance DC).",
                    "If you hit with a damaging attack with intent to kill and the target fails Toughness by three or more degrees, the target dies immediately."
                ]
            },
            {
                title: "Slam Attack",
                type: "Part of Charge",
                mechanicTag: "Dmg = Speed or Dmg + 1",
                upgrade: "+1 extra if moved full speed before Charge",
                subtitle: "Convert charge velocity into impact damage with half-rank recoil",
                requirement: "Must be performed as part of a Charge action.",
                reference: "SRD: Action & Adventure (Slam Attack)",
                bullets: [
                    "Damage rank equals your movement speed rank, or your normal damage rank with a +1 circumstance bonus, whichever is higher (GM may cap base slam damage at series PL).",
                    "If you moved your full speed before charging (using a Move action to build momentum), gain an additional +1 circumstance bonus to damage.",
                    "Impact recoil: Make a Toughness check against half the slam attack's damage rank (rounded down).",
                    "Immunity to your own slam recoil costs 2 ranks; Immunity to all slam damage costs 5 ranks."
                ]
            },
            {
                title: "Surprise Attack",
                type: "Situational",
                mechanicTag: "Target is Vulnerable",
                upgrade: "Surprise round / Stealth / Indirect",
                subtitle: "Catch an unaware target off-guard so their active defenses are halved",
                requirement: "Target must be caught off-guard (surprise round, stealth, concealment, or unexpected Indirect angle).",
                reference: "SRD: Action & Adventure (Surprise Attack)",
                bullets: [
                    "When an attack catches a target by surprise, the target is Vulnerable (active defenses halved, round up) against your attacks.",
                    "Occurs during a surprise round, from stealth or concealment, or via unexpected attack vectors like the Indirect modifier at GM discretion."
                ]
            },
            {
                title: "Team Attack",
                type: "Coordinated",
                mechanicTag: "Delay to slowest -> +2 / +5 Rank",
                upgrade: "1+ deg (+2) / 3+ deg (+5) to highest rank",
                subtitle: "Combine multiple compatible attacks to boost primary effect rank",
                requirement: "All attacks must share the same effect and resistance, be within 5 ranks of each other, and delay to the slowest attacker.",
                reference: "SRD: Action & Adventure (Team Attack)",
                bullets: [
                    "All participating attackers delay to the slowest attacker's initiative count. Each makes an attack check (effects with no attack check count as 1 degree of success if not the primary attack).",
                    "Take the highest effect rank among hits as the primary attack, then sum the degrees of success from the other hits.",
                    "1 or 2 combined degrees from other hits add +2 circumstance bonus to the primary effect rank; 3 or more combined degrees add +5 circumstance bonus.",
                    "Missed attacks have no effect and do not penalize the team attack."
                ]
            }
        ]
    },
    {
        id: "tactics",
        group: "combat",
        layout: "modifier-list",
        title: "Tactical Modifiers",
        limit: "Situational rules",
        subtitle: "Core +/-2 and +/-5 circumstance rules, cover, concealment, range bands, and minion handling.",
        items: [
            {
                title: "Circumstance Modifiers (+/-2, +/-5)",
                type: "Core Rule",
                mechanicTag: "+/-2 Minor / +/-5 Major",
                subtitle: "Universal modifier scale for favorable or unfavorable conditions",
                reference: "SRD: The Basics & Action & Adventure",
                bullets: [
                    "Minor advantage or disadvantage applies a +2 or -2 circumstance modifier to the check.",
                    "Major advantage or disadvantage applies a +5 or -5 circumstance modifier to the check.",
                    "Attempting a tool-requiring skill without tools imposes -5 (reduced to -2 with makeshift tools)."
                ]
            },
            {
                title: "Cover (Partial & Total)",
                type: "Modifier",
                mechanicTag: "-2 / -5 Attack; +2 / +5 Area Dodge",
                subtitle: "Physical obstructions blocking incoming attacks and area effects",
                reference: "SRD: Action & Adventure (Cover)",
                bullets: [
                    "Partial Cover (roughly half behind a low wall, pillar, or corner): -2 circumstance penalty to incoming attack checks, and +2 circumstance bonus to Dodge checks against Area effects from the far side.",
                    "Total Cover (three-quarters or more behind a narrow window or wall): -5 circumstance penalty to incoming attack checks, and +5 circumstance bonus to Dodge checks against Area effects.",
                    "Targets completely behind a solid obstruction cannot be targeted directly (though attackers may attack the cover itself)."
                ]
            },
            {
                title: "Concealment (Partial & Total)",
                type: "Modifier",
                mechanicTag: "-2 Partial / -5 Total Attack",
                subtitle: "Visual or sensory obscuration from darkness, smoke, fog, or invisibility",
                reference: "SRD: Action & Adventure (Concealment)",
                bullets: [
                    "Partial Concealment (dim lighting, light fog, foliage, heavy rain): -2 circumstance penalty to attack checks.",
                    "Total Concealment (total darkness, heavy smoke, invisibility): -5 circumstance penalty to attack checks, assuming the attacker knows or guesses the right area to target.",
                    "Characters with appropriate Senses (such as Counters Concealment) ignore concealment penalties."
                ]
            },
            {
                title: "Range Bands & Perception",
                type: "Modifier",
                mechanicTag: "Short 0 / Med -2 / Long -5",
                subtitle: "Distance penalties for ranged attacks and auto-hit Perception rules",
                reference: "SRD: Action & Adventure (Range & Perception/Area)",
                bullets: [
                    "Close: Target must be within physical reach (touch or melee weapon).",
                    "Ranged: Short (up to Rank x {25 feet|7.5 meters}, no penalty), Medium (up to Rank x {50 feet|15 meters}, -2 penalty), Long (up to Rank x {100 feet|30 meters}, -5 penalty). Targets beyond Long range are out of range.",
                    "Perception & Area Effects: Require no attack check and hit automatically if accurately perceived (or within the area). They cannot score critical hits or misses and cannot use attack maneuvers."
                ]
            },
            {
                title: "Minion Rules",
                type: "Special Rule",
                mechanicTag: "Routine hits / Worst degree on fail",
                subtitle: "Streamlined combat rules for minor NPC foes",
                requirement: "Target must be designated as a Minion by the GM.",
                reference: "SRD: Action & Adventure (Minions) & Advantages (Takedown)",
                bullets: [
                    "Non-minions can make attack checks against minions as routine checks (automatic roll of 10 + attack bonus).",
                    "Minions cannot score critical hits against non-minions.",
                    "If a minion fails any resistance check, it immediately suffers the worst degree of the effect (for example, failing a Toughness check makes a minion Incapacitated).",
                    "Takedown (Rank 1) grants a free immediate extra attack against an adjacent minion in range after incapacitating one (Rank 2 extends this to any minion within movement distance + attack range)."
                ]
            }
        ]
    },
    {
        id: "basic-conditions",
        group: "combat",
        layout: "condition-index",
        title: "Basic Conditions",
        limit: "16 single-modifier conditions",
        subtitle: "Fundamental single-modifier conditions used by powers, damage, and hazards. Stronger conditions supersede lesser ones as noted.",
        items: [
            {
                title: "Compelled",
                type: "Basic",
                mechanicTag: "1 action chosen by controller",
                subtitle: "Limited to free actions and 1 standard action chosen by controller",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Directed by an outside force while struggling against it: limited to free actions and a single standard action per turn (which may be traded for a move or free action), chosen by the controlling character.",
                    "Controlled supersedes compelled."
                ]
            },
            {
                title: "Controlled",
                type: "Basic",
                mechanicTag: "Controller dictates all actions",
                subtitle: "No free will; all actions each turn dictated by controller",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "A controlled character has no free will; their actions each turn are completely dictated by another, controlling character.",
                    "Controlled supersedes compelled."
                ]
            },
            {
                title: "Dazed",
                type: "Basic",
                mechanicTag: "1 standard action + free actions",
                subtitle: "Limited to free actions and a single standard action per turn",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Limited to free actions and a single standard action per turn (which can be used to perform a move action instead).",
                    "Stunned supersedes dazed."
                ]
            },
            {
                title: "Debilitated",
                type: "Basic",
                mechanicTag: "Ability lowered below -5",
                subtitle: "One or more abilities reduced below -5, imposing severe collapse or loss",
                reference: "SRD: Conditions & Abilities (Debilitated Abilities)",
                bullets: [
                    "Debilitated Strength, Agility, or Dexterity: Character collapses (defenseless, immobilized, and stunned, though still conscious and aware).",
                    "Debilitated Stamina: Character is Dying and suffers a -5 modifier on Fortitude checks to avoid death.",
                    "Debilitated Fighting: Character is dazed and defenseless, and cannot make close attacks.",
                    "Debilitated Intellect, Awareness, or Presence: Character is Unaware until restored to at least -5 rank in the ability.",
                    "Debilitated supersedes disabled and weakened for the same trait. Ability ranks cannot drop below debilitated."
                ]
            },
            {
                title: "Defenseless",
                type: "Basic",
                mechanicTag: "Active defenses = 0",
                subtitle: "Active defense bonuses = 0; routine hits or auto-criticals on normal rolls",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Active defense bonuses (Dodge and Parry) are reduced to 0 (Defense Class = 10).",
                    "Attackers can make attacks against defenseless opponents as routine checks, or roll normally where any hit is treated as a Critical Hit (+5 to resistance DC).",
                    "Defenseless supersedes vulnerable."
                ]
            },
            {
                title: "Disabled",
                type: "Basic",
                mechanicTag: "-5 circumstance on checks",
                subtitle: "-5 circumstance penalty on affected checks",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Character suffers a -5 circumstance penalty on checks (or on specific named checks, such as Attack Disabled or Perception Disabled).",
                    "Disabled supersedes impaired; Debilitated supersedes disabled for the same trait."
                ]
            },
            {
                title: "Fatigued",
                type: "Basic",
                mechanicTag: "Hindered (1 hr rest recovers)",
                subtitle: "Hindered (half speed); recovers after 1 hour of rest",
                reference: "SRD: Conditions (Basic Conditions) & The Basics",
                bullets: [
                    "Fatigued characters are Hindered (movement speed halved, -1 speed rank).",
                    "Recovers after an hour of rest (or immediately by spending 1 Victory Point).",
                    "Using Extra Effort while fatigued advances the condition to Exhausted."
                ]
            },
            {
                title: "Hindered",
                type: "Basic",
                mechanicTag: "Half speed (-1 speed rank)",
                subtitle: "Movement speed halved (-1 speed rank)",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Moves at half normal speed (-1 speed rank).",
                    "Can still take standard, move, and free actions unless prevented by another condition.",
                    "Immobile supersedes hindered."
                ]
            },
            {
                title: "Immobile",
                type: "Basic",
                mechanicTag: "Cannot move from spot",
                subtitle: "No movement speed; cannot move from occupied spot",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Has no movement speed and cannot move from the spot occupied.",
                    "Remains capable of taking actions unless prohibited by another condition.",
                    "Immobile supersedes hindered."
                ]
            },
            {
                title: "Impaired",
                type: "Basic",
                mechanicTag: "-2 circumstance on checks",
                subtitle: "-2 circumstance penalty on affected checks",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Character suffers a -2 circumstance penalty on checks (or on specific named checks, such as Fighting Impaired or Perception Impaired).",
                    "Disabled supersedes impaired for the same trait."
                ]
            },
            {
                title: "Normal",
                type: "Basic",
                mechanicTag: "No adverse modifiers",
                subtitle: "Unharmed and unaffected by other conditions",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "The character is unharmed and unaffected by adverse conditions, acting normally."
                ]
            },
            {
                title: "Stunned",
                type: "Basic",
                mechanicTag: "No actions (even free)",
                subtitle: "Cannot take any actions, including free actions",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Stunned characters cannot take any actions at all, including free actions.",
                    "Can still defend normally unless also Defenseless or Vulnerable.",
                    "Stunned supersedes dazed."
                ]
            },
            {
                title: "Transformed",
                type: "Basic",
                mechanicTag: "Altered traits / form",
                subtitle: "Appearance, traits, or powers altered without increasing Character Point total",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Some or all traits are altered by an outside agency, from appearance changes to completely swapped trait ranks.",
                    "Primary limit: total Character Points cannot increase during the transformation, though they may decrease (such as turning into a mouse or frog)."
                ]
            },
            {
                title: "Unaware",
                type: "Basic",
                mechanicTag: "No Perception / Interaction",
                subtitle: "Cannot perceive surroundings or make Perception/interaction checks",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Completely unaware of surroundings, unable to make interaction or Perception checks or act on them.",
                    "If restricted to a single sense (such as visually unaware), applies only to that sense. Subjects have total concealment from all unaware senses."
                ]
            },
            {
                title: "Vulnerable",
                type: "Basic",
                mechanicTag: "Active defenses halved",
                subtitle: "Active defenses (Dodge and Parry) are halved, rounded up",
                reference: "SRD: Conditions (Basic Conditions)",
                bullets: [
                    "Halves active defense ranks (Dodge and Parry, round fractions up).",
                    "Toughness, Fortitude, and Will are unaffected.",
                    "Defenseless supersedes vulnerable."
                ]
            },
            {
                title: "Weakened",
                type: "Basic",
                mechanicTag: "Temporary trait point loss",
                subtitle: "Temporarily lost character points in a trait",
                reference: "SRD: Conditions & Power Effects (Weaken)",
                bullets: [
                    "Character has temporarily lost character points in a targeted trait due to a Weaken effect.",
                    "Lost points normally recover at 1 point per round at the end of each turn.",
                    "Debilitated supersedes weakened if the ability drops below -5."
                ]
            }
        ]
    },
    {
        id: "combined-conditions",
        group: "combat",
        layout: "condition-index",
        title: "Combined Conditions",
        limit: "13 bundled conditions",
        subtitle: "Shorthand bundles of basic conditions. Individual components can be removed or superseded separately without clearing the rest.",
        items: [
            {
                title: "Asleep",
                type: "Combined",
                components: ["Defenseless", "Stunned", "Unaware"],
                mechanicTag: "Defenseless + Stunned + Unaware",
                subtitle: "Defenseless, Stunned, and Unaware; wakes on noise or shake",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "While asleep, a character is Defenseless, Stunned, and Unaware.",
                    "A hearing Perception check with three or more degrees of success wakes the character and removes all three conditions.",
                    "Any sudden movement (such as being shaken) or any effect allowing a resistance check wakes the character."
                ]
            },
            {
                title: "Blind",
                type: "Combined",
                components: ["Hindered", "Unaware", "Vulnerable"],
                mechanicTag: "Hindered + Visually Unaware + Vulnerable",
                subtitle: "Cannot see; Hindered, Visually Unaware, and Vulnerable",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "Everything has total visual concealment from the character.",
                    "Character is Hindered, Visually Unaware, and Vulnerable, and may be Impaired or Disabled for activities relying on sight."
                ]
            },
            {
                title: "Bound",
                type: "Combined",
                components: ["Defenseless", "Immobile", "Impaired"],
                mechanicTag: "Defenseless + Immobile + Impaired",
                subtitle: "Defenseless, Immobile, and Impaired",
                requirement: "Typically caused by 2+ degrees of success on a Grab or physical restraints.",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "A bound character is Defenseless (active defenses 0), Immobile (cannot move), and Impaired (-2 on checks).",
                    "Escaping requires an Escape Move action (Athletics or Acrobatics vs. grabber routine check, or Sleight of Hand DC 20 for cuffs)."
                ]
            },
            {
                title: "Deaf",
                type: "Combined",
                components: ["Unaware"],
                mechanicTag: "Auditory Unaware",
                subtitle: "Cannot hear; everything has total auditory concealment",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "Character is Auditory Unaware; everything has total auditory concealment, enabling surprise attacks from unseen foes.",
                    "Communication is limited to visual gestures, sign language, or lip-reading."
                ]
            },
            {
                title: "Dying",
                type: "Combined",
                components: ["Defenseless", "Stunned", "Unaware"],
                mechanicTag: "Fort DC 15/rd (3 fail deg = Dead)",
                subtitle: "Incapacitated and near death; Fortitude DC 15 each round",
                requirement: "Occurs when an Incapacitated target fails a Damage check, Stamina is Debilitated, or Suffocation advances.",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "A dying character is Incapacitated (Defenseless, Stunned, and Unaware) and near death.",
                    "Immediately upon gaining Dying, and each round thereafter, make a Fortitude check (DC 15). Success keeps the character dying; two degrees of success stabilizes them (removing Dying).",
                    "Three total degrees of failure (across one or multiple checks) causes death.",
                    "An ally can stabilize a dying character with a Treatment check (DC 15) or a Healing effect."
                ]
            },
            {
                title: "Entranced",
                type: "Combined",
                components: ["Stunned"],
                mechanicTag: "Stunned (breaks on threat)",
                subtitle: "Stunned, paying attention only to the entrancing effect",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "An entranced character is Stunned, taking no actions other than paying attention to the entrancing effect.",
                    "Any obvious threat automatically breaks the trance.",
                    "An ally can shake the character free with an interaction skill check (DC 10 + effect rank)."
                ]
            },
            {
                title: "Exhausted",
                type: "Combined",
                components: ["Impaired", "Hindered"],
                mechanicTag: "Impaired + Hindered",
                subtitle: "Impaired (-2 checks) and Hindered (half speed)",
                reference: "SRD: Conditions (Combined Conditions) & The Basics",
                bullets: [
                    "Character is Impaired (-2 circumstance on checks) and Hindered (half speed).",
                    "Recovers after an hour of rest in comfortable surroundings (a Victory Point converts Exhausted to Fatigued).",
                    "Using Extra Effort while exhausted immediately renders the character Incapacitated."
                ]
            },
            {
                title: "Incapacitated",
                type: "Combined",
                components: ["Defenseless", "Stunned", "Unaware"],
                mechanicTag: "Defenseless + Stunned + Unaware",
                subtitle: "Defenseless, Stunned, and Unaware (generally falls Prone)",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "An incapacitated character is Defenseless, Stunned, and Unaware, and generally falls Prone unless supported.",
                    "If an incapacitated character fails another Damage resistance check, their condition shifts to Dying."
                ]
            },
            {
                title: "Paralyzed",
                type: "Combined",
                components: ["Defenseless", "Immobile", "Stunned"],
                mechanicTag: "Defenseless + Immobile + Physical Stun",
                subtitle: "Frozen in place, but aware and able to take purely mental actions",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "Character is Defenseless, Immobile, and physically Stunned, unable to move physically.",
                    "Remains aware of surroundings and can take purely mental actions involving no physical movement."
                ]
            },
            {
                title: "Prone",
                type: "Combined",
                components: ["Hindered"],
                mechanicTag: "-5 Close Atk / -5 vs. Ranged / +5 vs. Close",
                subtitle: "Lying flat; Hindered, +5 close vs. you, -5 ranged vs. you",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "Lying on the ground: you take a -5 circumstance penalty on close attack checks and are Hindered (crawl at speed -1 rank).",
                    "Opponents gain a +5 circumstance bonus on close attack checks against you, but suffer a -5 penalty on ranged attack checks (effective total cover against ranged).",
                    "Standing up requires a Move action (or Free action with Instant Up or DC 20 Acrobatics)."
                ]
            },
            {
                title: "Restrained",
                type: "Combined",
                components: ["Hindered", "Vulnerable", "Immobile"],
                mechanicTag: "Hindered + Vulnerable (or Immobile)",
                subtitle: "Hindered and Vulnerable (or Immobile if anchored or held)",
                requirement: "Typically caused by 1 degree of success on a Grab or entangling effects.",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "A restrained character is Hindered (half speed) and Vulnerable (active defenses halved).",
                    "If the restraints are anchored to an immobile object or held by another character, the restrained character is Immobile instead of Hindered (though a restraining character can drag them)."
                ]
            },
            {
                title: "Staggered",
                type: "Combined",
                components: ["Dazed", "Hindered"],
                mechanicTag: "Dazed + Hindered",
                subtitle: "Dazed (1 standard action) and Hindered (half speed)",
                reference: "SRD: Conditions (Combined Conditions)",
                bullets: [
                    "A staggered character is Dazed (free actions + 1 standard or move action) and Hindered (half speed).",
                    "If an already staggered character suffers three degrees of failure on a Damage resistance check again, the fourth degree applies (Incapacitated)."
                ]
            },
            {
                title: "Surprised",
                type: "Combined",
                components: ["Stunned", "Vulnerable"],
                mechanicTag: "Stunned + Vulnerable",
                subtitle: "Stunned and Vulnerable during a surprise round",
                reference: "SRD: Conditions (Combined Conditions) & Action & Adventure",
                bullets: [
                    "A surprised character is Stunned (cannot act) and Vulnerable (active defenses halved).",
                    "Applies during the surprise round until the normal round begins."
                ]
            }
        ]
    },
    {
        id: "damage",
        group: "combat",
        layout: "damage-ladder",
        title: "Damage & Toughness",
        limit: "DC = 15 + Damage Rank",
        subtitle: "Resistance-based damage system without hit points. Roll d20 + Toughness against DC 15 + Damage rank.",
        items: [
            {
                title: "Toughness Check",
                ladder: true,
                degree: "Success",
                type: "Resistance",
                mechanicTag: "Total >= 15 + Damage",
                subtitle: "No effect; damage shrugged off",
                reference: "SRD: Action & Adventure (Damage)",
                bullets: [
                    "Roll d20 + Toughness bonus against DC 15 + Damage rank.",
                    "If your result equals or exceeds the DC, the attack inflicts no damage effect."
                ]
            },
            {
                title: "1st Degree Failure",
                ladder: true,
                degree: "Fail by 1-5",
                type: "Damage",
                mechanicTag: "-1 Toughness (cumulative)",
                subtitle: "Cumulative -1 circumstance penalty to further Damage checks",
                reference: "SRD: Action & Adventure (Damage)",
                bullets: [
                    "Failure by 1 to 5 points imposes a cumulative -1 circumstance penalty to all further resistance checks against Damage.",
                    "Example: three separate 1st-degree failures stack to a -3 penalty on subsequent Toughness checks."
                ]
            },
            {
                title: "2nd Degree Failure",
                ladder: true,
                degree: "Fail by 6-10",
                type: "Damage",
                mechanicTag: "Dazed 1 round + -1 Toughness",
                subtitle: "Dazed until end of next turn plus cumulative -1 penalty",
                reference: "SRD: Action & Adventure (Damage)",
                bullets: [
                    "Target is Dazed until the end of their next turn (limited to free actions and 1 standard or move action).",
                    "Target also takes a cumulative -1 circumstance penalty to further Damage checks."
                ]
            },
            {
                title: "3rd Degree Failure",
                ladder: true,
                degree: "Fail by 11-15",
                type: "Damage",
                mechanicTag: "Staggered + -1 Toughness",
                subtitle: "Staggered (Dazed + Hindered) plus -1; repeat causes Incapacitated",
                reference: "SRD: Action & Adventure (Damage)",
                bullets: [
                    "Target is Staggered (Dazed and Hindered) and takes a cumulative -1 circumstance penalty to further Damage checks.",
                    "Staggered persists until removed via rest, Recover, or Healing/Regeneration.",
                    "If a target who is already Staggered suffers three degrees of failure on a Damage check again, apply the 4th degree (Incapacitated)."
                ]
            },
            {
                title: "4th Degree Failure",
                ladder: true,
                degree: "Fail by 16+",
                type: "Damage",
                mechanicTag: "Incapacitated (-> Dying -> Dead)",
                subtitle: "Knocked out; another failed Damage check shifts to Dying, then Dead",
                reference: "SRD: Action & Adventure (Damage)",
                bullets: [
                    "Target is Incapacitated (Defenseless, Stunned, Unaware, generally falling Prone).",
                    "If an Incapacitated target fails a resistance check against Damage, their condition shifts to Dying.",
                    "If a Dying target fails a resistance check against Damage, the target dies immediately."
                ]
            },
            {
                title: "Critical Hit Options",
                type: "Rule",
                mechanicTag: "+5 DC / Rank 0 Added / Alternate",
                subtitle: "Choose Increased Effect, Added Effect (Rank 0), or Alternate Effect",
                requirement: "Threat (natural 20, or Improved Critical range) that ALSO equals or exceeds target Defense Class (natural 20 always hits, even if total is below DC).",
                reference: "SRD: Action & Adventure (Critical Hits)",
                bullets: [
                    "Increased Effect: +5 circumstance bonus to the resistance DC. Against a Minion, bypasses the resistance check and inflicts the worst degree automatically.",
                    "Added Effect: Adds a secondary effect (such as Affliction, Dazzle, or Weaken) at effective Rank 0 (base DC 10, or DC 15 for Damage), resisted separately.",
                    "Alternate Effect: Converts the attack into an Alternate Effect (like a Power Stunt), without suffering fatigue."
                ]
            },
            {
                title: "Damaging Objects",
                type: "Rule",
                mechanicTag: "2 deg Broken / 3+ deg Destroyed",
                subtitle: "Defenseless targets; thickness adds +1 Toughness per doubling",
                requirement: "Inanimate objects lack Stamina and are Defenseless; Dazed and Staggered do not affect them (Constructs take conditions normally).",
                reference: "SRD: Action & Adventure (Damaging Objects)",
                bullets: [
                    "Attackers can use routine checks against unattended objects or roll normally for an automatic Critical Hit (+5 effect DC).",
                    "Two degrees of failure on Toughness: Broken (punctured, disabled). Three or more degrees: Destroyed (shattered).",
                    "Listed Material Toughness assumes ~{1 inch|2.5 cm} thickness: add +1 Toughness per doubling of thickness, or -1 per halving.",
                    "Devices have base Toughness equal to total Character Points in the device divided by 5 (round down, minimum 1)."
                ]
            },
            {
                title: "Recovery from Damage",
                type: "Rule",
                mechanicTag: "1 condition / minute of rest",
                subtitle: "Living targets clear 1 damage condition per minute, worst first",
                reference: "SRD: Action & Adventure (Recovery)",
                bullets: [
                    "Living characters remove one damage condition per minute of rest, starting from the worst condition (Incapacitated, then Staggered, then Dazed, then one -1 Toughness penalty per minute).",
                    "Healing and Regeneration effects accelerate recovery.",
                    "Inanimate objects do not heal naturally and must be repaired with the Technology skill."
                ]
            }
        ]
    },
    {
        id: "victory-points",
        group: "heroic",
        layout: "metacurrency-pair",
        title: "Victory Points",
        limit: "Start with 1 / session",
        subtitle: "Finite narrative reserve earned from Complications and heroic play. Unspent points reset each adventure. Spending a Victory Point is a Reaction taking no time.",
        items: [
            {
                title: "Edit Scene",
                type: "Reaction (GM approval)",
                mechanicTag: "Add or adjust scene detail",
                subtitle: "Introduce a helpful environmental or narrative detail",
                requirement: "Cannot undo events that already happened or erase existing damage or power effects.",
                reference: "SRD: Victory Points (Edit Scene)",
                bullets: [
                    "Add a plausible detail to the scene (such as nearby lab chemicals, an accessible power conduit, or a fire hydrant) with GM approval."
                ]
            },
            {
                title: "Heroic Feat",
                type: "Reaction",
                mechanicTag: "1 rank of Advantage (1 round)",
                subtitle: "Temporarily gain 1 rank of an Advantage until end of next turn",
                requirement: "Must meet all prerequisites; cannot select Fortune advantages (such as Luck).",
                reference: "SRD: Victory Points (Heroic Feat)",
                bullets: [
                    "Gain the benefit of 1 rank of any non-Fortune advantage you do not already possess until the end of your next turn."
                ]
            },
            {
                title: "Improve Roll",
                type: "Reaction",
                mechanicTag: "Reroll (1-10 adds +10)",
                subtitle: "Reroll any die you roll; minimum effective die result is 11",
                requirement: "Must be spent before the GM announces the outcome. Cannot apply to GM or other players' rolls without Luck Control.",
                reference: "SRD: Victory Points (Improve Roll)",
                bullets: [
                    "Reroll any d20 check you make and keep the better of the two rolls.",
                    "If the second die shows 1 through 10, add +10 to the die (guaranteeing a die result between 11 and 20)."
                ]
            },
            {
                title: "Inspiration",
                type: "Reaction",
                mechanicTag: "Hint or clue from GM",
                subtitle: "Receive a significant hint, clue, or tactical deduction from the GM",
                reference: "SRD: Victory Points (Inspiration)",
                bullets: [
                    "Gain a helpful clue to solve a mystery, escape a deathtrap, or uncover a villain's weakness."
                ]
            },
            {
                title: "Instant Counter",
                type: "Reaction",
                mechanicTag: "Counter without Ready",
                subtitle: "Attempt to counter an effect used against you immediately",
                requirement: "Requires an effect capable of countering the incoming power.",
                reference: "SRD: Victory Points (Instant Counter)",
                bullets: [
                    "Spend 1 Victory Point to attempt an immediate Countering Effects opposed check as a Reaction, without needing a Readied action."
                ]
            },
            {
                title: "Recover (Victory Point)",
                type: "Reaction",
                mechanicTag: "Clear Dazed/Fatigued/Stunned",
                subtitle: "Remove Dazed, Fatigued, or Stunned immediately (or Exhausted -> Fatigued)",
                reference: "SRD: Victory Points (Recover) & Extra Effort",
                bullets: [
                    "Immediately remove Dazed, Fatigued, or Stunned without spending an action, or downgrade Exhausted to Fatigued.",
                    "Spending 1 Victory Point at the start of the turn after using Extra Effort prevents suffering Fatigue."
                ]
            }
        ]
    },
    {
        id: "extra-effort",
        group: "heroic",
        layout: "metacurrency-pair",
        title: "Extra Effort",
        limit: "1 / turn (Causes Fatigue)",
        subtitle: "Free action on your turn that bypasses Power Level limits. Causes Fatigued at start of next turn (Fatigued -> Exhausted -> Incapacitated) unless cleared with a Victory Point.",
        items: [
            {
                title: "Action",
                type: "Free (1/turn)",
                mechanicTag: "+1 Standard Action",
                subtitle: "Gain an additional standard action on your turn",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Gain an extra Standard action on your current turn (which can be exchanged for a Move or Free action as normal)."
                ]
            },
            {
                title: "Bonus",
                type: "Free (1/turn)",
                mechanicTag: "+2 / +5 or negate -2 / -5",
                subtitle: "Gain +2 bonus, upgrade +2 to +5, or reduce a -2/-5 penalty",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Perform one check with a +2 circumstance bonus, or improve an existing +2 bonus to a +5 major bonus.",
                    "Can also negate a -2 circumstance penalty completely, or reduce a -5 major penalty to -2."
                ]
            },
            {
                title: "Power",
                type: "Free (1/turn)",
                mechanicTag: "+1 Power Rank (1 round)",
                subtitle: "Increase one power effect by +1 rank until start of next turn",
                requirement: "Cannot be used to increase Permanent power effects.",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Increases one non-permanent power effect by +1 rank until the start of your next turn, bypassing normal PL limits."
                ]
            },
            {
                title: "Power Stunt",
                type: "Free (1/turn)",
                mechanicTag: "Temporary Alternate Effect",
                subtitle: "Gain a temporary Alternate Effect for the scene or duration",
                requirement: "Cannot be based on Permanent effects. Cost cannot exceed base power's Character Point cost.",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Temporarily gain and use an Alternate Effect of an existing non-permanent power until the end of the scene or until its duration expires."
                ]
            },
            {
                title: "Resistance",
                type: "Free (1/turn)",
                mechanicTag: "Immediate extra save",
                subtitle: "Make an immediate additional resistance check against an ongoing effect",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Gain an immediate extra resistance check against an ongoing effect.",
                    "If you are Compelled or Controlled, Fatigue from Extra Effort does not take effect until you are free of the effect."
                ]
            },
            {
                title: "Retry",
                type: "Free (1/turn)",
                mechanicTag: "Bypass retry ban",
                subtitle: "Permit another attempt on an effect that normally forbids retries",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Permits another attempt at an effect that normally disallows retries after a degree of failure; grants no bonus to the check itself."
                ]
            },
            {
                title: "Speed",
                type: "Free (1/turn)",
                mechanicTag: "+1 Speed Rank (1 round)",
                subtitle: "Increase movement speed rank by +1 until start of next turn",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Increases your speed rank by +1 (doubling movement distance) until the start of your next turn."
                ]
            },
            {
                title: "Strength",
                type: "Free (1/turn)",
                mechanicTag: "+1 Strength Rank (1 round)",
                subtitle: "Increase Strength rank by +1 until start of next turn",
                reference: "SRD: The Basics (Extra Effort)",
                bullets: [
                    "Increases your Strength rank by +1 (doubling lifting capacity and adding +1 to Strength damage) until the start of your next turn."
                ]
            }
        ]
    },
    {
        id: "hazards",
        group: "world",
        layout: "hazard-list",
        title: "Hazards & Environment",
        limit: "Environmental rules",
        subtitle: "Natural hazards, temperature exposure, starvation, suffocation, falling, toxins, and material Toughness ranks.",
        items: [
            {
                title: "Heat & Cold",
                type: "Hazard",
                mechanicTag: "Fort DC 10 (+1/prev) -> Fatigue",
                subtitle: "Progressive Fortitude checks at 1 hour, 10 minutes, or 1 minute intervals",
                reference: "SRD: Action & Adventure (Heat And Cold)",
                bullets: [
                    "Checks are made at the end of each exposure interval against Fortitude DC 10 (+1 per previous check): Fatigued -> Exhausted -> Incapacitated -> Dying.",
                    "Truly intense direct heat or cold (blast furnace, liquid nitrogen) inflicts direct Damage like an attack.",
                    "Immunity to Environmental Heat or Cold removes the need for these checks."
                ],
                inlineTable: {
                    caption: "Exposure Check Intervals",
                    headers: ["Severity", "Check Interval", "Examples"],
                    rows: [
                        ["Uncomfortable", "Once per hour", "Hot summer day, cold winter day"],
                        ["Intense", "Once per 10 minutes", "Blazing desert, arctic conditions"],
                        ["Extreme", "Once per minute", "Volcano edge, arctic winter storm"]
                    ]
                }
            },
            {
                title: "Starvation & Thirst",
                type: "Hazard",
                mechanicTag: "Water: 1 day / Food: 3 days",
                subtitle: "Fatigue checks after 1 day without water or 3 days without food",
                reference: "SRD: Action & Adventure (Starvation And Thirst)",
                bullets: [
                    "Without water: After 1 day, make a Fortitude check (DC 10, +1 per previous check) each hour to avoid a level of fatigue.",
                    "Without food: After 3 days, make a Fortitude check (DC 10, +1 per previous check) each day to avoid fatigue.",
                    "A character cannot recover from starvation or thirst fatigue until they receive water or food. Immunity to Starvation negates both."
                ]
            },
            {
                title: "Suffocation",
                type: "Hazard",
                mechanicTag: "10 + 2xSta rds -> Fort DC 10",
                subtitle: "Hold breath, then Fortitude DC 10 (+1 per prior success); 1st fail = Incapacitated",
                reference: "SRD: Action & Adventure (Suffocation)",
                bullets: [
                    "Hold breath for 10 rounds (1 minute) + 2 rounds per Stamina rank.",
                    "After that, make a Fortitude check (DC 10) each round; the DC increases by +1 for each previous success.",
                    "On a failed check, the character becomes Incapacitated immediately. On the following round, the character becomes Dying and cannot stabilize until able to breathe again.",
                    "Immunity to Suffocation removes the need for air."
                ]
            },
            {
                title: "Falling",
                type: "Hazard",
                mechanicTag: "Dmg = 4 + 2xDist Rank (max 16)",
                subtitle: "Damage caps at Rank 16 (Rank 6 / {1,800 ft|550 m}); Acrobatics DC 5 tumbles",
                reference: "SRD: Action & Adventure (Falling) & Skills (Acrobatics)",
                bullets: [
                    "Falling inflicts Damage rank 4 + twice the distance rank fallen, up to a maximum of Damage 16 (at distance Rank 6, {1,800 feet|550 meters}). Falls inflicting Damage 0 or less ({6 feet|1.8 meters} or less) deal no damage. You land Prone.",
                    "Tumbling: An Acrobatics check (DC 5) reduces falling damage by 1 rank per degree of success; if reduced to 0, you take no damage and roll to your feet as a Free action.",
                    "Catching a falling person or object: Requires a Dexterity check (DC 5). Subtract your Strength (or Flight/Move Object rank at GM option) from the falling damage rank; both catcher and target resist any remaining damage."
                ]
            },
            {
                title: "Fire",
                type: "Hazard",
                mechanicTag: "Damage 1 (Torch) to 10+ (Napalm/Powers)",
                subtitle: "Direct fire exposure damage ranks by heat source",
                reference: "SRD: Action & Adventure (Fire)",
                bullets: [
                    "Fire exposure deals Damage based on the heat source rank below, resisted by Toughness (or Immunity to Fire)."
                ],
                inlineTable: {
                    caption: "Sample Fire Ranks",
                    headers: ["Rank", "Fire Example"],
                    rows: [
                        ["1", "Torch"],
                        ["2", "Campfire"],
                        ["4", "Blowtorch"],
                        ["6", "Flamethrower"],
                        ["8", "Burning jet fuel, napalm"],
                        ["10+", "Chemical accelerants and fire powers"]
                    ]
                }
            },
            {
                title: "Poison",
                type: "Hazard",
                mechanicTag: "Fort DC 10 + Rank",
                subtitle: "Affliction, Damage, or Weaken effects resisted by Fortitude",
                reference: "SRD: Action & Adventure (Poison)",
                bullets: [
                    "Poisons inflict Affliction (such as impaired/disabled or dazed/stunned/incapacitated), Fortitude-resisted Damage, Weaken (such as Weaken Stamina, fatal below -5), or Linked combinations.",
                    "Sample ranks: Food poisoning (1), Alcohol (2), Pesticides (3), Chloroform (4), Cobra venom (7), Mustard gas (8), Chlorine gas (11), Cyanide (14), Nerve gas (15).",
                    "A Treatment skill check can grant a bonus on resistance checks against poison; Immunity to Poison blocks all effects."
                ]
            },
            {
                title: "Disease",
                type: "Hazard",
                mechanicTag: "Fort DC 10 + Rank",
                subtitle: "Airborne or contact Affliction / Weaken Stamina resisted by Fortitude",
                reference: "SRD: Action & Adventure (Disease)",
                bullets: [
                    "Exposure requires a Fortitude check against DC 10 + disease rank. Lethal diseases typically link Weaken Stamina (fatal if Stamina drops below -5).",
                    "Sample ranks: Common colds (1-2), Influenza (3-5), Malaria (4), Typhoid (6), Rabies (7), Smallpox (11), Bubonic plague (12-14), Ebola (15), Super-viruses (16+).",
                    "Treatment skill checks aid resistance; Immunity to Disease grants complete protection."
                ]
            },
            {
                title: "Radiation",
                type: "Hazard",
                mechanicTag: "Fort DC 10 + Rank (initial + daily)",
                subtitle: "Weaken Stamina, Fortitude Damage, or narrative Complications",
                reference: "SRD: Action & Adventure (Radiation)",
                bullets: [
                    "Victim makes an initial Fortitude check (DC 10 + radiation rank) and another check each day of exposure. Radiation sickness usually inflicts Weaken Stamina or Fortitude Damage (or temporary power rank loss at GM option).",
                    "Sample ranks: Lingering irradiation (1), Fallout (2-5), Radioactive materials (4), Deep-space stellar radiation (6), Nuclear reactor (7), Nuclear blast (8).",
                    "Exotic radiation often serves as a Complication triggering mutations or latent powers."
                ]
            },
            {
                title: "Vacuum of Space",
                type: "Hazard",
                mechanicTag: "Fort DC 20 bends / DC 15 breath",
                subtitle: "Aeroembolism on round 3, lung-damaging breath hold, and stellar radiation",
                reference: "SRD: Action & Adventure (Vacuum)",
                bullets: [
                    "Aeroembolism (the bends): Starting round 3 in vacuum, make a Fortitude check (DC 20) each round. Failure inflicts Stunned until pressurized; 2+ degrees of failure inflicts Incapacitated.",
                    "Holding breath: Make a Fortitude check (DC 15, +1 per round) every round; even on a success, lose 1 Stamina rank from lung pressure. Failing (or stopping holding breath) causes Incapacitated next round, then Dying the round after (cannot stabilize without air).",
                    "Deep space also exposes unprotected characters to unfiltered stellar radiation (Rank 6+). Survival requires Immunity to Suffocation, Vacuum, and Radiation."
                ]
            },
            {
                title: "Light & Darkness",
                type: "Hazard",
                mechanicTag: "Concealment (-2 / -5)",
                subtitle: "Poor lighting grants Partial or Total Concealment",
                reference: "SRD: Action & Adventure (Light And Darkness)",
                bullets: [
                    "Poorly lit areas provide Partial Concealment (-2 attack penalty); pitch darkness provides Total Concealment (-5 attack penalty).",
                    "Counters Concealment (Darkness) or Darkvision ignores darkness penalties."
                ]
            },
            {
                title: "Material Toughness",
                type: "Reference",
                mechanicTag: "Paper 0 to Super-alloys 20+",
                subtitle: "Base Toughness for ~{1 inch|2.5 cm} thickness (+1 per doubling, -1 per halving)",
                reference: "SRD: Action & Adventure (Damaging Objects)",
                bullets: [
                    "Listed ranks represent roughly {1 inch|2.5 cm} thickness. Apply +1 Toughness per doubling of thickness, or -1 per halving (for example, {1 foot|30 cm} of stone is Toughness 8)."
                ],
                inlineTable: {
                    caption: "Table: Material Toughness (~{1 inch|2.5 cm})",
                    headers: ["Material", "Toughness"],
                    rows: [
                        ["Paper / Soil", "0"],
                        ["Glass / Ice / Rope", "1"],
                        ["Wood", "3"],
                        ["Stone", "5"],
                        ["Iron", "7"],
                        ["Reinforced Concrete", "8"],
                        ["Steel", "9"],
                        ["Titanium", "15"],
                        ["Super-alloys", "20+"]
                    ]
                }
            }
        ]
    },
    {
        id: "equipment",
        group: "world",
        layout: "gear-list",
        title: "Equipment & Gear",
        limit: "1 Character Pt = 5 EP",
        subtitle: "Mundane adventuring gear purchased with Equipment Points (EP), weapon modifiers, repairs, and vehicles/installations.",
        items: [
            {
                title: "Equipment vs. Devices",
                type: "Core Distinction",
                mechanicTag: "1 CP = 5 EP (mundane gear)",
                subtitle: "Mundane real-world gear vs. Removable super-powers",
                reference: "SRD: Gadgets & Gear (Devices & Equipment)",
                bullets: [
                    "Equipment is mundane, real-world gear bought with Equipment Points (1 rank of Equipment advantage = 5 EP). Only adventuring gear needs EP; everyday clothes, phones, or cars are background color.",
                    "Equipment bonuses do not stack with other bonuses (except Strength-based melee/thrown weapons), and Equipment cannot use Extra Effort for Power Stunts (spend a Victory Point instead).",
                    "Ammo, fuel, and batteries are assumed unlimited and maintained between scenes unless the GM declares a Complication. Equipment can be lost, taken, or broken with impunity.",
                    "Devices are powers with the Removable flaw bought with Character Points; if lost or destroyed, they are replaced over time or their points reallocated."
                ]
            },
            {
                title: "Weapon Traits & Modifiers",
                type: "Traits",
                mechanicTag: "Improved Critical / Accurate / Reach",
                subtitle: "Common mechanical modifiers found on weapons and gear",
                reference: "SRD: Gadgets & Gear (Weapons) & Powers (Modifiers)",
                bullets: [
                    "Improved Critical: Expands critical threat range by 1 per rank (e.g., 19-20) at 1 flat point per rank (still only auto-hits on natural 20).",
                    "Accurate: Grants +2 bonus on attack checks per rank (1 flat point per rank, subject to PL caps).",
                    "Reach: Extends close combat reach by {5 feet|1.5 meters} per rank (1 flat point per rank).",
                    "Penetrating: Overcomes Impervious Resistance up to the Penetrating rank (1 flat point per rank).",
                    "Subtle: Rank 1 requires DC 20 Perception to detect (1 flat pt); Rank 2 is undetectable by normal senses (2 flat pts).",
                    "Multiattack: Allows hitting multiple targets in an arc or focusing on one target for +2 (2 degrees) or +5 (3+ degrees) effect (+1 cost per rank)."
                ]
            },
            {
                title: "Strength-Based & Throwing Rules",
                type: "Formula",
                mechanicTag: "Dist Rank = Str - Mass",
                subtitle: "Adding Strength to melee/thrown damage and calculating throw range",
                reference: "SRD: Ranks and Measures & Gadgets & Gear (Weapons)",
                bullets: [
                    "Throwing Distance Rank = Strength Rank - Object Mass Rank. If Strength equals Mass, you can throw the object Distance Rank 0 ({30 feet|9 meters}).",
                    "Strength-based weapons (melee and thrown weapons except very light items like shuriken) add your Strength rank to the weapon's Damage rank, subject to PL limits.",
                    "Mundane melee weapons break when wielded if you exert Strength greater than the weapon's Toughness (typically 4 for wooden weapons, 7-8 for metal weapons)."
                ]
            },
            {
                title: "Damaging, Repairing & Jury-Rigging",
                type: "Maintenance",
                mechanicTag: "Repair: Build DC - 5 / Jury-Rig: -10",
                subtitle: "Damage penalties on gear and Technology skill repair DCs",
                reference: "SRD: Gadgets & Gear & Skills (Technology)",
                bullets: [
                    "Damaged equipment loses 1 Feature or suffers a -1 circumstance penalty on checks involving it each time it is damaged until repaired.",
                    "Repairing: Technology check at Build DC - 5 and Time Rank - 2 (Simple: DC 10 / 30 min; Moderate: DC 15 / 2 hrs; Complex: DC 20 / 8 hrs; Advanced: DC 25 / 1 day). Take -5 to reduce Time Rank by 1.",
                    "Jury-Rigging: Temporary repair as a Standard action at Build DC - 10; fixes a single issue until the end of the scene (cannot be jury-rigged again until fully repaired)."
                ]
            },
            {
                title: "Vehicles & Installations",
                type: "Shared EP",
                mechanicTag: "Team can pool EP for HQ",
                subtitle: "Customizing mobile vehicles and permanent headquarters with EP",
                reference: "SRD: Gadgets & Gear (Vehicles & Installations)",
                bullets: [
                    "Vehicles are purchased with EP based on Size (Medium to Awesome), Strength, Speed, Toughness, Defense, Features, and Powers.",
                    "Installations (headquarters/lairs) are permanent fixed structures priced by Size (1 EP/category from Small), Toughness (1 EP per +2 over base 6), Features (1 EP each), and Powers.",
                    "Teams can share an Installation by pooling Equipment ranks from each member. Both vehicles and installations are subject to series Power Level caps."
                ]
            }
        ]
    },
    {
        id: "ranks",
        group: "world",
        layout: "measurements",
        title: "Ranks & Measures",
        limit: "Rank -5 to 30",
        subtitle: "Universal doubling scale: each +1 rank doubles the measure. Rank 0 = {50 lbs|25 kg} / 6 seconds / {30 feet|9 meters} / {1 cft.|28 L}.",
        subtitles: {
            imperial: "Official MM3e SRD Imperial table (Rank -5 to 30). Each +1 rank doubles the measure; pick the next highest rank for intermediate values.",
            metric: "Approximate metric conversion of the official MM3e SRD Imperial table (Rank -5 to 30). Each +1 rank doubles the measure."
        },
        formulas: [
            { label: "Distance", formula: "Distance Rank = Speed Rank + Time Rank" },
            { label: "Time", formula: "Time Rank = Distance Rank - Speed Rank" },
            { label: "Throwing", formula: "Distance Rank = Strength Rank - Mass Rank" }
        ],
        tables: {
            imperial: [
                { rank: "-5", mass: "1.5 lb.", time: "1/8 second", distance: "6 inches", volume: "1/32 cft." },
                { rank: "-4", mass: "3 lbs.", time: "1/4 second", distance: "1 foot", volume: "1/16 cft." },
                { rank: "-3", mass: "6 lbs.", time: "1/2 second", distance: "3 feet", volume: "1/8 cft." },
                { rank: "-2", mass: "12 lbs.", time: "1 second", distance: "6 feet", volume: "1/4 cft." },
                { rank: "-1", mass: "25 lbs.", time: "3 seconds", distance: "15 feet", volume: "1/2 cft." },
                { rank: "0", mass: "50 lbs.", time: "6 seconds", distance: "30 feet", volume: "1 cft." },
                { rank: "1", mass: "100 lbs.", time: "12 seconds", distance: "60 feet", volume: "2 cft." },
                { rank: "2", mass: "200 lbs.", time: "30 seconds", distance: "120 feet", volume: "4 cft." },
                { rank: "3", mass: "400 lbs.", time: "1 minute", distance: "250 feet", volume: "8 cft." },
                { rank: "4", mass: "800 lbs.", time: "2 minutes", distance: "500 feet", volume: "15 cft." },
                { rank: "5", mass: "1,600 lbs.", time: "4 minutes", distance: "900 feet", volume: "30 cft." },
                { rank: "6", mass: "3,200 lbs.", time: "8 minutes", distance: "1,800 feet", volume: "60 cft." },
                { rank: "7", mass: "3 tons", time: "15 minutes", distance: "1/2 mile", volume: "125 cft." },
                { rank: "8", mass: "6 tons", time: "30 minutes", distance: "1 mile", volume: "250 cft." },
                { rank: "9", mass: "12 tons", time: "1 hour", distance: "2 miles", volume: "500 cft." },
                { rank: "10", mass: "25 tons", time: "2 hours", distance: "4 miles", volume: "1,000 cft." },
                { rank: "11", mass: "50 tons", time: "4 hours", distance: "8 miles", volume: "2,000 cft." },
                { rank: "12", mass: "100 tons", time: "8 hours", distance: "16 miles", volume: "4,000 cft." },
                { rank: "13", mass: "200 tons", time: "16 hours", distance: "30 miles", volume: "8,000 cft." },
                { rank: "14", mass: "400 tons", time: "1 day", distance: "60 miles", volume: "15,000 cft." },
                { rank: "15", mass: "800 tons", time: "2 days", distance: "120 miles", volume: "32,000 cft." },
                { rank: "16", mass: "1,600 tons", time: "4 days", distance: "250 miles", volume: "65,000 cft." },
                { rank: "17", mass: "3.2 ktons", time: "1 week", distance: "500 miles", volume: "125,000 cft." },
                { rank: "18", mass: "6 ktons", time: "2 weeks", distance: "1,000 miles", volume: "250,000 cft." },
                { rank: "19", mass: "12 ktons", time: "1 month", distance: "2,000 miles", volume: "500,000 cft." },
                { rank: "20", mass: "25 ktons", time: "2 months", distance: "4,000 miles", volume: "1 million cft." },
                { rank: "21", mass: "50 ktons", time: "4 months", distance: "8,000 miles", volume: "2 million cft." },
                { rank: "22", mass: "100 ktons", time: "8 months", distance: "16,000 miles", volume: "4 million cft." },
                { rank: "23", mass: "200 ktons", time: "1.5 years", distance: "32,000 miles", volume: "8 million cft." },
                { rank: "24", mass: "400 ktons", time: "3 years", distance: "64,000 miles", volume: "15 million cft." },
                { rank: "25", mass: "800 ktons", time: "6 years", distance: "125,000 miles", volume: "32 million cft." },
                { rank: "26", mass: "1,600 ktons", time: "12 years", distance: "250,000 miles", volume: "65 million cft." },
                { rank: "27", mass: "3,200 ktons", time: "25 years", distance: "500,000 miles", volume: "125 million cft." },
                { rank: "28", mass: "6,400 ktons", time: "50 years", distance: "1 million miles", volume: "250 million cft." },
                { rank: "29", mass: "12,500 ktons", time: "100 years", distance: "2 million miles", volume: "500 million cft." },
                { rank: "30", mass: "25,000 ktons", time: "200 years", distance: "4 million miles", volume: "1 billion cft." }
            ],
            metric: [
                { rank: "-5", mass: "750 g", time: "1/8 second", distance: "15 cm", volume: "0.9 L" },
                { rank: "-4", mass: "1.5 kg", time: "1/4 second", distance: "30 cm", volume: "1.8 L" },
                { rank: "-3", mass: "3 kg", time: "1/2 second", distance: "90 cm", volume: "3.5 L" },
                { rank: "-2", mass: "6 kg", time: "1 second", distance: "1.8 m", volume: "7 L" },
                { rank: "-1", mass: "12 kg", time: "3 seconds", distance: "4.5 m", volume: "14 L" },
                { rank: "0", mass: "25 kg", time: "6 seconds", distance: "9 m", volume: "28 L" },
                { rank: "1", mass: "50 kg", time: "12 seconds", distance: "18 m", volume: "55 L" },
                { rank: "2", mass: "100 kg", time: "30 seconds", distance: "36 m", volume: "110 L" },
                { rank: "3", mass: "200 kg", time: "1 minute", distance: "75 m", volume: "225 L" },
                { rank: "4", mass: "400 kg", time: "2 minutes", distance: "150 m", volume: "425 L" },
                { rank: "5", mass: "800 kg", time: "4 minutes", distance: "275 m", volume: "850 L" },
                { rank: "6", mass: "1.6 tonnes", time: "8 minutes", distance: "550 m", volume: "1.7 m3" },
                { rank: "7", mass: "3 tonnes", time: "15 minutes", distance: "800 m", volume: "3.5 m3" },
                { rank: "8", mass: "6 tonnes", time: "30 minutes", distance: "1.6 km", volume: "7 m3" },
                { rank: "9", mass: "12 tonnes", time: "1 hour", distance: "3.2 km", volume: "14 m3" },
                { rank: "10", mass: "25 tonnes", time: "2 hours", distance: "6.4 km", volume: "28 m3" },
                { rank: "11", mass: "50 tonnes", time: "4 hours", distance: "13 km", volume: "56 m3" },
                { rank: "12", mass: "100 tonnes", time: "8 hours", distance: "25 km", volume: "113 m3" },
                { rank: "13", mass: "200 tonnes", time: "16 hours", distance: "50 km", volume: "226 m3" },
                { rank: "14", mass: "400 tonnes", time: "1 day", distance: "100 km", volume: "425 m3" },
                { rank: "15", mass: "800 tonnes", time: "2 days", distance: "200 km", volume: "900 m3" },
                { rank: "16", mass: "1,600 tonnes", time: "4 days", distance: "400 km", volume: "1,840 m3" },
                { rank: "17", mass: "3.2 ktonnes", time: "1 week", distance: "800 km", volume: "3,540 m3" },
                { rank: "18", mass: "6 ktonnes", time: "2 weeks", distance: "1,600 km", volume: "7,080 m3" },
                { rank: "19", mass: "12 ktonnes", time: "1 month", distance: "3,200 km", volume: "14,150 m3" },
                { rank: "20", mass: "25 ktonnes", time: "2 months", distance: "6,400 km", volume: "28,300 m3" },
                { rank: "21", mass: "50 ktonnes", time: "4 months", distance: "13,000 km", volume: "56,600 m3" },
                { rank: "22", mass: "100 ktonnes", time: "8 months", distance: "26,000 km", volume: "113,000 m3" },
                { rank: "23", mass: "200 ktonnes", time: "1.5 years", distance: "51,000 km", volume: "226,000 m3" },
                { rank: "24", mass: "400 ktonnes", time: "3 years", distance: "103,000 km", volume: "425,000 m3" },
                { rank: "25", mass: "800 ktonnes", time: "6 years", distance: "200,000 km", volume: "900,000 m3" },
                { rank: "26", mass: "1,600 ktonnes", time: "12 years", distance: "400,000 km", volume: "1.8 million m3" },
                { rank: "27", mass: "3,200 ktonnes", time: "25 years", distance: "800,000 km", volume: "3.5 million m3" },
                { rank: "28", mass: "6,400 ktonnes", time: "50 years", distance: "1.6 million km", volume: "7 million m3" },
                { rank: "29", mass: "12,500 ktonnes", time: "100 years", distance: "3.2 million km", volume: "14 million m3" },
                { rank: "30", mass: "25,000 ktonnes", time: "200 years", distance: "6.4 million km", volume: "28 million m3" }
            ]
        }
    }
];
