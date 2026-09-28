/**
 * Mutants & Masterminds 3rd Edition Rules Data
 * Authoritative, categorized quick reference based on the official d20 Hero SRD.
 * Structured for tabletop players and Game Masters requiring immediate lookup.
 */

const SECTIONS_DATA = [
    {
        "id": "movement",
        "title": "Movement",
        "limit": "Limited by Speed rank",
        "subtitle": "Move up to your speed rank as a move action in any available movement mode. Taking two move actions allows moving your speed rank twice.",
        "color": "#f59e0b",
        "items": [
            {
                "title": "Move",
                "subtitle": "Distance = Speed rank in distance rank (Speed 0 = 30 ft / 9 m)",
                "icon": "move",
                "type": "Move",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "You can move up to your normal speed rank in any available movement mode as a single move action (Speed 0 = 30 ft / 9 m, Speed 1 = 60 ft / 18 m, Speed 7 = 0.5 mile / 1 km per 6-second round).",
                    "You can move twice on your turn by taking two move actions, moving your speed rank distance each time.",
                    "You can make a DC 15 Athletics check as a free action to run faster: one or more degrees of success increases your ground speed rank by +1 for one round.",
                    "You may split movement before and after your standard action in the same round as long as your total distance does not exceed your speed rank.",
                    "Moving across difficult terrain halves your effective speed (-1 speed rank) or requires an Acrobatics or Athletics check."
                ]
            },
            {
                "title": "Acrobatics / Agile Feat",
                "subtitle": "Balance, cross narrow surfaces, or navigate obstacles",
                "icon": "acrobatics",
                "type": "Move",
                "requirement": "Requires an Acrobatics skill check (DC 10 to 20+ based on surface/hazard). Performing as a Free action requires the <strong>Agile Feat</strong> advantage or Acrobatics skill mastery.",
                "reference": "Hero's Handbook, p. 110",
                "bullets": [
                    "Make an Acrobatics check (DC 10 for basic balance, up to DC 20+ for narrow or slippery surfaces) to navigate hazards, tightropes, or unstable ground.",
                    "Failure means you spend that turn maintaining balance but cannot move. Failure by two or more degrees (5 or more) causes you to lose balance and fall, becoming Vulnerable.",
                    "You can move across narrow or treacherous surfaces at full speed instead of half speed by accepting a -5 circumstance penalty on the check.",
                    "Can be performed as a free action if you possess the Agile Feat advantage or have skill mastery."
                ]
            },
            {
                "title": "Crawl",
                "subtitle": "Move while prone at Speed rank -1 (half speed)",
                "icon": "crawl",
                "type": "Move",
                "requirement": "Character must currently have the <strong>Prone</strong> condition.",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "You can crawl up to your Speed rank -1 (typically 15 ft / 4.5 m for normal humans with Speed 0).",
                    "Crawling allows moving under low obstacles, smoke, or waist-high barriers without additional penalties beyond the normal Prone condition.",
                    "Standing up from prone requires a separate Move action (or a Free action with the Instant Up advantage or a DC 20 Acrobatics check)."
                ]
            },
            {
                "title": "Escape",
                "subtitle": "Break free from a grab, pin, or physical restraint",
                "icon": "escape",
                "type": "Move",
                "requirement": "Character must currently be under the <strong>Bound, Grabbed, or Restrained</strong> condition. Opposed by the opponent's routine check result (10 + Strength or grab effect rank).",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Make an Athletics, Acrobatics, or Sleight of Hand check against the routine check result (10 + rank) of your opponent's Strength or grab effect rank.",
                    "Success immediately ends the grab, removes the condition, and allows you to move away up to your normal ground speed minus one rank.",
                    "If you fail, you remain grabbed or restrained.",
                    "Escaping ropes, handcuffs, or mechanical restraints uses Sleight of Hand or Athletics against the device DC or binder's Sleight of Hand check result."
                ]
            },
            {
                "title": "Manipulate Object",
                "subtitle": "Draw, holster, retrieve, stow, or interact with gear",
                "icon": "manipulate",
                "type": "Move",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Draw or holster a weapon, retrieve a stowed item from a pouch, open a closed door, throw a switch, or load a firearm as a Move action.",
                    "Minor interactions such as dropping an item, pushing an accessible elevator button, or speaking a command word are Free actions.",
                    "Operating complex machinery, picking mechanical locks, or hacking security terminals requires a Standard action or longer with an appropriate Technology or Sleight of Hand check."
                ]
            },
            {
                "title": "Stand Up",
                "subtitle": "Rise from prone to standing position",
                "icon": "stand",
                "type": "Move",
                "requirement": "Character must currently have the <strong>Prone</strong> condition.",
                "reference": "Hero's Handbook, p. 248",
                "bullets": [
                    "Spend 1 Move action to stand up from prone or lying down, removing the Prone condition.",
                    "Characters with the <strong>Instant Up</strong> advantage can stand as a Free action with no check required.",
                    "Without the advantage, you can attempt an Acrobatics check (DC 20) as a Free action to spring to your feet. Failure means you remain prone and must spend a Move action to stand."
                ]
            },
            {
                "title": "Command",
                "subtitle": "Direct minions, thralls, sidekicks, or summoned creatures",
                "icon": "command",
                "type": "Move",
                "requirement": "Target must be a minion, sidekick, thrall, or summoned creature under your direct mechanical control.",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "Issue a direct tactical command to a character under your control (a minion, thrall, sidekick, or summoned minion) as a Move action.",
                    "Issuing different commands to different characters or distinct squads requires a separate move action for each.",
                    "You can issue up to two commands per round by exchanging your standard action for a second move action."
                ]
            }
        ]
    },
    {
        "id": "standard",
        "title": "Standard Action",
        "limit": "1 / turn",
        "subtitle": "Main combat actions, attacks, or activating standard-duration powers and effects.",
        "color": "#ef4444",
        "items": [
            {
                "title": "Attack (Close)",
                "subtitle": "d20 + Close Combat vs. target Parry (10 + Parry)",
                "icon": "attack-close",
                "type": "Standard",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "Roll d20 + Close Combat bonus against the target's Parry defense (Defense Class = 10 + Parry rank).",
                    "On a hit, the target makes a resistance check (typically Toughness vs. DC 15 + Damage rank).",
                    "A natural 20 is a Critical Hit (+5 to resistance DC, or adds an alternate affliction/effect).",
                    "Unarmed close damage equals your Strength rank; melee weapons add Strength to weapon damage rank up to series power level limits."
                ]
            },
            {
                "title": "Attack (Ranged)",
                "subtitle": "d20 + Ranged Combat vs. target Dodge (10 + Dodge)",
                "icon": "attack-ranged",
                "type": "Standard",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "Roll d20 + Ranged Combat bonus against the target's Dodge defense (Defense Class = 10 + Dodge rank).",
                    "Distance categories: Short (up to rank x 25 ft, no penalty), Medium (up to rank x 50 ft, -2 penalty), Long (up to rank x 100 ft, -5 penalty).",
                    "Attacking a target engaged in close combat imposes a -4 circumstance penalty unless you have the Precise Attack advantage.",
                    "Targets behind cover gain +2 (partial cover) or +5 (substantial cover) to Dodge defense."
                ]
            },
            {
                "title": "Aid",
                "subtitle": "Assist an engaged ally (+2 or +5 circumstance bonus)",
                "icon": "aid",
                "type": "Standard",
                "requirement": "You must be in position to attack the opponent and engaged in melee or range with that opponent.",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "Make an attack check against DC 10 as a standard action.",
                    "You do not deal damage, but success grants your ally a +2 circumstance bonus on their attack check OR defense against that opponent (your choice) until the end of your ally's next turn.",
                    "Three or more degrees of success (result 20+) grant a +5 circumstance bonus.",
                    "Unlike standard team checks, failure does not penalize your ally; the attempt simply provides no bonus."
                ]
            },
            {
                "title": "Charge",
                "subtitle": "Move full speed in straight line and close attack (-2 attack penalty)",
                "icon": "charge",
                "type": "Standard",
                "requirement": "Must move in a relatively straight line toward target in an available movement mode with no impassable obstacles.",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "Move your speed rank in a relatively straight line towards your target, then perform a close attack at the end of the movement.",
                    "You suffer a -2 circumstance penalty to the attack check from the momentum of the charge.",
                    "You can combine a charge with a move action, allowing you to move up to twice your speed (move action plus charge movement).",
                    "If you want to turn your movement speed into crushing damage, use the Slam Attack maneuver."
                ]
            },
            {
                "title": "Defend",
                "subtitle": "Focus entirely on defense (opposed check, minimum roll 11)",
                "icon": "defend",
                "type": "Standard",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Rather than attacking, you focus on defense. Make an opposed check of your active defense (Dodge or Parry) versus any attack made against you until the start of your next turn.",
                    "Add 10 to any roll of 10 or less on these checks, ensuring a minimum roll of 11 (just like spending a victory point).",
                    "The attacker must equal or exceed your opposed check result in order to hit you.",
                    "Defend is a premier tactical option when outnumbered, under heavy fire, or holding a defensive position."
                ]
            },
            {
                "title": "Disarm",
                "subtitle": "Knock weapon or item out of opponent's grasp",
                "icon": "disarm",
                "type": "Standard",
                "requirement": "Target must be holding an item or weapon. Attack check at -2 penalty (-5 if ranged). Penalties and counter-disarms are negated by the <strong>Improved Disarm advantage</strong>.",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Make an attack check against the defender with a -2 penalty (-5 penalty for ranged disarm).",
                    "If the attack succeeds, make an opposed check of your attack's damage rank against the defender's Strength rank.",
                    "If you win, the defender drops the held item. If you made the disarm unarmed, you can grab the dropped item as a free action.",
                    "If you attempt a disarm with a melee weapon and lose the opposed check, the defender may immediately attempt a counter-disarm against you as a free reaction."
                ]
            },
            {
                "title": "Grab",
                "subtitle": "Pin opponent into Restrained or Bound condition",
                "icon": "grab",
                "type": "Standard",
                "requirement": "Requires at least one free hand. Close attack check vs. target's Dodge or Parry. You are Hindered and Vulnerable while holding an opponent (negated by the <strong>Improved Grab advantage</strong>).",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Make an unarmed close attack check against the target's Dodge or Parry defense.",
                    "If the attack hits, the target makes a resistance check using the better of Strength or Dodge against your Strength rank (or grab power rank).",
                    "One degree of success: Target is <strong>Restrained</strong> (immobile and vulnerable).",
                    "Two or more degrees of success: Target is <strong>Bound</strong> (defenseless, immobile, and impaired).",
                    "Maintaining a grab is a <strong>Free action</strong> each turn. On subsequent turns, you can use your Standard action to inflict your Strength damage on the grabbed target or attempt to improve your hold.",
                    "You can drag a restrained or bound target when you move by winning an opposed Strength check; if the target resists, you are immobilized for that turn unless you release them."
                ]
            },
            {
                "title": "Smash",
                "subtitle": "Strike to break or damage an object or gear",
                "icon": "smash",
                "type": "Standard",
                "requirement": "Target must be an inanimate object. If held or carried by an opponent, make an attack check at a <strong>-5 circumstance penalty</strong> against the wielder's defense.",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Attack an inanimate object to bend, puncture, or shatter it. Unattended objects in melee are hit automatically; ranged or moving objects have defense 10 + size modifier.",
                    "Attacking an object held or worn by another character requires an attack check against their defense with a -5 penalty for held objects.",
                    "The object makes a Toughness resistance check vs. DC 15 + Damage rank.",
                    "Two degrees of failure: Object is <strong>Broken</strong> (punctured, disabled, or compromised).",
                    "Three or more degrees of failure: Object is <strong>Destroyed</strong> (shattered or smashed to pieces)."
                ]
            },
            {
                "title": "Trip",
                "subtitle": "Knock opponent prone with an opposed skill check",
                "icon": "trip",
                "type": "Standard",
                "requirement": "Close attack check vs. Parry at a <strong>-2 circumstance penalty</strong>. Penalty and counter-trip negated by the <strong>Improved Trip advantage</strong>.",
                "reference": "Hero's Handbook, p. 248",
                "bullets": [
                    "Make a close attack check against the opponent's Parry defense with a -2 circumstance penalty.",
                    "If the attack hits, make an opposed check of your Acrobatics or Athletics against the opponent's Acrobatics or Athletics (each using their better bonus).",
                    "If you win, the defender is knocked <strong>Prone</strong> in an adjacent space of your choice.",
                    "If you lose, the defender immediately gets an opposed check to trip you in return. If it fails, the trip attempt ends."
                ]
            },
            {
                "title": "Ready",
                "subtitle": "Prepare an action to trigger on a specified condition",
                "icon": "ready",
                "type": "Standard",
                "requirement": "Consumes a Standard action. You must declare both a specific trigger and your intended reaction.",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Declare a trigger condition and the specific standard action you will take in response (e.g. 'I shoot the enemy when he steps out of cover').",
                    "When the trigger occurs, you execute your prepared action as an immediate reaction before the triggering action resolves.",
                    "If the trigger does not occur before the start of your next turn, the readied action is lost."
                ]
            },
            {
                "title": "Aim",
                "subtitle": "Line up an attack for +5 close or +2 ranged bonus",
                "icon": "aim",
                "type": "Standard",
                "requirement": "You become <strong>Vulnerable</strong> (active defenses halved) while aiming. Maintaining aim requires a free action each turn. Your immediate next action must be the attack.",
                "reference": "Hero's Handbook, p. 246",
                "bullets": [
                    "Take a standard action to carefully aim and line up an attack.",
                    "Grants a +5 circumstance bonus on attack checks for close attacks or ranged attacks at short range.",
                    "Grants a +2 circumstance bonus on attack checks for ranged attacks at medium or long range.",
                    "You are Vulnerable while aiming. Your immediate next action must be the attack; taking any other action spoils your aim and cancels the bonus."
                ]
            },
            {
                "title": "Recover",
                "subtitle": "Catch breath (+2 active defenses, removes damage/fatigue)",
                "icon": "recover",
                "type": "Standard",
                "requirement": "Takes your entire turn. Can only be used <strong>once per conflict</strong>.",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Spend your entire turn recovering to remove your highest level of damage (Incapacitated, Staggered, Dazed, or one -1 Toughness penalty) or fatigue.",
                    "Alternatively, make an immediate additional resistance check against an ongoing effect instead of removing damage.",
                    "You gain a +2 bonus to your active defenses (Dodge and Parry) until the start of your next turn.",
                    "You can only recover once per encounter. Subsequent healing requires rest, recovery powers, or outside medical aid."
                ]
            }
        ]
    },
    {
        "id": "free",
        "title": "Free Action",
        "limit": "Unlimited (GM discretion)",
        "subtitle": "Minor activities that require negligible time and effort. Can perform as many as GM reasonably permits.",
        "color": "#10b981",
        "items": [
            {
                "title": "Drop an Item",
                "subtitle": "Release a held weapon, tool, or object",
                "icon": "drop",
                "type": "Free",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Dropping a held item is a free action during your turn.",
                    "Dropping or throwing an item with intent to hit a target or deal damage is a Standard attack action."
                ]
            },
            {
                "title": "Drop Prone",
                "subtitle": "Drop flat to the ground for cover against ranged attacks",
                "icon": "prone",
                "type": "Free",
                "reference": "Hero's Handbook, p. 247",
                "bullets": [
                    "Voluntarily drop to the prone position as a free action.",
                    "Grants +5 defense against ranged attacks (-5 penalty to ranged attackers), but imposes -5 to your close attacks and grants adjacent melee attackers +5 to hit you.",
                    "Standing back up requires a Move action (or Free action with Instant Up advantage or DC 20 Acrobatics)."
                ]
            },
            {
                "title": "Speak / Communication",
                "subtitle": "Brief tactical coordination or roleplay banter",
                "icon": "speak",
                "type": "Free",
                "reference": "Hero's Handbook, p. 248",
                "bullets": [
                    "Speak a brief sentence, call out enemy positions, or give a quick tactical cue as a free action on your turn or another character's turn.",
                    "Lengthy speeches, negotiating, or complex tactical planning requires GM discretion or an interaction skill check as a standard action."
                ]
            },
            {
                "title": "Toggle Power / Stance",
                "subtitle": "Activate or shut off sustained/continuous powers",
                "icon": "cease",
                "type": "Free",
                "reference": "Hero's Handbook, p. 248",
                "bullets": [
                    "Turn sustained or continuous power effects on or off as a free action.",
                    "Switch points between alternate effects in a dynamic array as a free action on your turn."
                ]
            }
        ]
    },
    {
        "id": "reaction",
        "title": "Reaction",
        "limit": "Triggered only",
        "subtitle": "Actions triggered instantly by an external event or condition. Do not consume actions on your turn.",
        "color": "#06b6d4",
        "items": [
            {
                "title": "Opportunity / Triggered Action",
                "subtitle": "Instant response to a specific condition or event",
                "icon": "triggered",
                "type": "Reaction",
                "reference": "Hero's Handbook, p. 248",
                "bullets": [
                    "A reaction takes no time and happens automatically whenever its specific trigger occurs, even on another character's turn.",
                    "Does not reduce your actions on your upcoming turn.",
                    "Examples include readied actions, reaction-type powers, or defensive countermeasures."
                ]
            },
            {
                "title": "Interpose",
                "subtitle": "Jump into line of fire to shield an ally",
                "icon": "interpose",
                "type": "Reaction",
                "requirement": "Requires the <strong>Interpose advantage</strong>. Ally must be within your normal movement range.",
                "reference": "Hero's Handbook, p. 138",
                "bullets": [
                    "When an attack targets an ally within your movement range, move to intercept the attack as an immediate reaction.",
                    "You become the new target of the attack; the attacker compares their existing attack roll to your active defenses.",
                    "If the attack hits, you suffer all normal damage and effects instead of your ally."
                ]
            },
            {
                "title": "Countering Effects",
                "subtitle": "Use an opposing power to nullify an incoming effect",
                "icon": "countering",
                "type": "Reaction",
                "requirement": "Requires a readied counter action, an appropriate nullifying power, or spending a Hero Point to counter as an immediate reaction.",
                "reference": "Hero's Handbook, p. 224",
                "bullets": [
                    "Attempt to counter an incoming power using a power with an opposing descriptor (e.g. fire vs. cold, water vs. electricity, light vs. darkness).",
                    "Make an opposed power check: d20 + your power rank vs. d20 + the incoming power's rank.",
                    "If you win, both powers cancel each other out with no effect. Spending a Hero Point allows countering without having a readied action."
                ]
            }
        ]
    },
    {
        "id": "maneuvers",
        "title": "Combat Maneuvers",
        "limit": "1 / attack",
        "subtitle": "Tactical attack variations that adjust bonuses, defenses, and effects. Must be declared before rolling.",
        "color": "#8b5cf6",
        "items": [
            {
                "title": "Accurate Attack",
                "subtitle": "Trade up to -2 effect rank for up to +2 attack bonus",
                "icon": "accurate",
                "type": "Maneuver",
                "reference": "Hero's Handbook, p. 249",
                "bullets": [
                    "Take a penalty of up to -2 on your effect rank (damage or DC) to gain an equal bonus (up to +2) on your attack check.",
                    "With the <strong>Accurate Attack advantage</strong>, you can trade up to -5 on effect rank for up to +5 on attack check.",
                    "Effect modifier cannot be reduced below +0, and attack bonus cannot more than double. Declared before rolling; lasts until your next turn."
                ]
            },
            {
                "title": "All-Out Attack",
                "subtitle": "Trade up to -2 active defenses for up to +2 attack bonus",
                "icon": "all-out",
                "type": "Maneuver",
                "reference": "Hero's Handbook, p. 249",
                "bullets": [
                    "Take a penalty of up to -2 on active defenses (Dodge and Parry) to gain an equal bonus (up to +2) on your attack check.",
                    "With the <strong>All-Out Attack advantage</strong>, you can trade up to -5 on active defenses for up to +5 on attack check.",
                    "Defense bonuses cannot be reduced below +0, and attack bonus cannot more than double. Lasts until your next turn."
                ]
            },
            {
                "title": "Defensive Attack",
                "subtitle": "Trade up to -2 attack bonus for up to +2 active defenses",
                "icon": "defensive",
                "type": "Maneuver",
                "reference": "Hero's Handbook, p. 249",
                "bullets": [
                    "Take a penalty of up to -2 on your attack check to gain an equal bonus (up to +2) on your active defenses (Dodge and Parry).",
                    "With the <strong>Defensive Attack advantage</strong>, you can trade up to -5 on attack check for up to +5 on active defenses.",
                    "Attack bonus cannot be reduced below +0, and defenses cannot more than double. Lasts until your next turn."
                ]
            },
            {
                "title": "Power Attack",
                "subtitle": "Trade up to -2 attack bonus for up to +2 effect rank",
                "icon": "power-attack",
                "type": "Maneuver",
                "reference": "Hero's Handbook, p. 250",
                "bullets": [
                    "Take a penalty of up to -2 on your attack check to gain an equal bonus (up to +2) to your attack's effect rank (Damage or affliction DC).",
                    "With the <strong>Power Attack advantage</strong>, you can trade up to -5 on attack check for up to +5 on effect rank.",
                    "Attack bonus cannot drop below +0, and effect rank cannot more than double. Does not apply to effects without attack checks."
                ]
            },
            {
                "title": "Demoralize",
                "subtitle": "Intimidation check to make target Impaired (-2) or Disabled (-5)",
                "icon": "demoralize",
                "type": "Maneuver",
                "requirement": "Standard action. Intimidation check vs. target's higher of Insight or Will defense.",
                "reference": "Hero's Handbook, p. 249",
                "bullets": [
                    "Make an Intimidation check as a standard action opposed by the better of your target's Insight or Will defense.",
                    "Success makes the target <strong>Impaired</strong> (-2 circumstance penalty on checks) until the end of your next round.",
                    "Four or more degrees of success (beating target by 15+) makes the target <strong>Disabled</strong> (-5 penalty) until the end of your next round.",
                    "The <strong>Startle advantage</strong> allows demoralizing as a Move action instead of Standard."
                ]
            },
            {
                "title": "Feint",
                "subtitle": "Deception check to make target Vulnerable against your next strike",
                "icon": "feint",
                "type": "Maneuver",
                "requirement": "Standard action. Deception check vs. target's higher of Deception or Insight.",
                "reference": "Hero's Handbook, p. 249",
                "bullets": [
                    "Make a Deception check as a standard action opposed by the better of your target's Deception or Insight.",
                    "Success makes the target <strong>Vulnerable</strong> (halves active defenses) against your next attack until the end of your next round.",
                    "The <strong>Agile Feint advantage</strong> allows using Acrobatics instead of Deception; Skill Mastery ensures reliable setup."
                ]
            },
            {
                "title": "Finishing Attack",
                "subtitle": "Automatic critical or lethal execution against defenseless target",
                "icon": "finishing-attack",
                "type": "Maneuver",
                "requirement": "Target must currently be <strong>Defenseless</strong> at close range.",
                "reference": "Hero's Handbook, p. 250",
                "bullets": [
                    "When attacking a defenseless foe at close range, you can choose to make the attack as a routine check (automatic hit).",
                    "If you roll normally (against DC 10), any hit is automatically treated as a <strong>Critical Hit</strong> (+5 circumstance bonus to effect resistance DC).",
                    "If you hit with a damaging attack with intent to kill, and the target fails their Toughness check by three or more degrees (11+), the target dies immediately."
                ]
            },
            {
                "title": "Slam Attack",
                "subtitle": "Charge into target using momentum for increased damage",
                "icon": "slam",
                "type": "Maneuver",
                "requirement": "Must be performed as part of a <strong>Charge</strong> action.",
                "reference": "Hero's Handbook, p. 250",
                "bullets": [
                    "Damage equals your movement speed rank or your normal damage rank + 1, whichever is higher.",
                    "If you moved your full speed before the charge to build momentum, add an additional +1 circumstance bonus to the damage rank.",
                    "Impact recoil: You must make a Toughness resistance check against half the damage rank of your attack (rounded down).",
                    "Immunity to slam recoil damage is a 2-point Immunity effect; immunity to all slam damage is a 5-point Immunity effect."
                ]
            },
            {
                "title": "Surprise Attack",
                "subtitle": "Ambush or attack target caught off-guard (Vulnerable)",
                "icon": "surprise",
                "type": "Maneuver",
                "requirement": "Target must be surprised (during a surprise round, via stealth, total concealment, or unexpected angles).",
                "reference": "Hero's Handbook, p. 250",
                "bullets": [
                    "When your attack catches a target by surprise, the target is <strong>Vulnerable</strong> against your attacks (active defenses halved).",
                    "Occurs during a surprise round, when striking from stealth, or through unexpected attack vectors like the Indirect power modifier.",
                    "Can combine with Power Attack or team attacks for devastating initial alpha strikes."
                ]
            },
            {
                "title": "Team Attack",
                "subtitle": "Combine multiple attacks to overwhelm target resistance",
                "icon": "team",
                "type": "Maneuver",
                "requirement": "All attacks must have the same effect and resistance, be within 5 ranks of each other, and delay to slowest attacker's turn.",
                "reference": "Hero's Handbook, p. 250",
                "bullets": [
                    "Multiple attackers coordinate attacks against a single target. All participants delay initiative to the slowest attacker's count.",
                    "Each attacker makes their attack check normally against target defense. Take the highest effect rank among hits as the primary attack.",
                    "Combine the degrees of success of the other hits: 1 combined degree grants a +2 circumstance bonus to the primary attack's rank; 3 or more combined degrees grant a +5 circumstance bonus.",
                    "Missed attacks simply miss and do not penalize the team check."
                ]
            }
        ]
    },
    {
        "id": "tactics",
        "title": "Tactical Modifiers",
        "limit": "Situational",
        "subtitle": "Cover, concealment, minion rules, and combat parameters governing superhero encounters.",
        "color": "#14b8a6",
        "items": [
            {
                "title": "Cover (Partial & Total)",
                "subtitle": "-2 to -5 attack penalty; +5 Dodge bonus vs. Area effects",
                "icon": "cover",
                "type": "Modifier",
                "reference": "Hero's Handbook, p. 251",
                "bullets": [
                    "Partial Cover (low wall, railing, corner): Grants +2 bonus to Dodge and Parry defenses (-2 penalty to incoming attacks).",
                    "Substantial Cover (dense bunker, arrow slits, large vehicle): Grants +5 bonus to Dodge and Parry defenses (-5 penalty to incoming attacks).",
                    "Total Cover (solid wall, impenetrable barrier): Target cannot be attacked directly, though area attacks may wrap around corners.",
                    "Cover provides a +5 circumstance bonus to Dodge resistance checks against Area attacks originating from the opposite side of the cover."
                ]
            },
            {
                "title": "Concealment (Partial & Total)",
                "subtitle": "-2 or -5 penalty to attack checks based on sensory obscuration",
                "icon": "concealment",
                "type": "Modifier",
                "reference": "Hero's Handbook, p. 251",
                "bullets": [
                    "Partial Concealment (dim light, light fog, thin foliage): Imposes a -2 circumstance penalty to attack checks targeting you.",
                    "Total Concealment (pitch darkness, dense smoke, invisibility): Imposes a -5 circumstance penalty to attack checks targeting you.",
                    "Attackers who cannot perceive you visually must make a DC 10 Perception check just to target the correct space, and you are treated as having total cover against attacks from foes who cannot perceive you at all."
                ]
            },
            {
                "title": "Minion Rules",
                "subtitle": "Routine attacks, no criticals, worst degree on failed checks",
                "icon": "minions",
                "type": "Modifier",
                "requirement": "Target must be designated as a Minion by the GM.",
                "reference": "Hero's Handbook, p. 252",
                "bullets": [
                    "Non-minions can make attack checks against minions as routine checks (automatic roll of 10 + attack bonus).",
                    "Minions cannot score critical hits against non-minions under any circumstances.",
                    "If a minion fails a resistance check, it immediately suffers the <strong>worst possible degree</strong> of the effect (e.g. failing a Toughness check immediately results in Incapacitated).",
                    "The <strong>Takedown advantage</strong> allows free extra attacks against adjacent minions after defeating one."
                ]
            },
            {
                "title": "Range Bands & Penalties",
                "subtitle": "Short (no penalty) / Medium (-2) / Long (-5)",
                "icon": "range-bands",
                "type": "Modifier",
                "reference": "Hero's Handbook, p. 251",
                "bullets": [
                    "Short Range: Up to power rank x 25 feet. Attack checks suffer no distance penalty.",
                    "Medium Range: Up to power rank x 50 feet. Attack checks suffer a -2 circumstance penalty.",
                    "Long Range: Up to power rank x 100 feet. Attack checks suffer a -5 circumstance penalty.",
                    "Maximum Range: Targets beyond Long Range cannot be attacked. Perception range effects have no distance penalties as long as you accurately perceive the target."
                ]
            },
            {
                "title": "Delay Turn",
                "subtitle": "Postpone your action in the initiative order",
                "icon": "delay",
                "type": "Modifier",
                "requirement": "You must choose to take no actions on your current initiative count.",
                "reference": "Hero's Handbook, p. 248",
                "bullets": [
                    "Choose to take no actions on your turn; you can then act at any point later in the initiative order before your next turn comes around.",
                    "When you act, your initiative count permanently shifts to that new position for the remainder of the conflict.",
                    "If you have not acted by the time your original turn comes around again in the next round, your delayed action is lost."
                ]
            }
        ]
    },
    {
        "id": "basic-conditions",
        "title": "Basic Conditions",
        "limit": "Single modifier",
        "subtitle": "Single-modifier game conditions that serve as fundamental building blocks for powers and afflictions.",
        "color": "#f43f5e",
        "items": [
            {
                "title": "Compelled",
                "subtitle": "Limited to free and 1 standard or move action chosen by controller",
                "icon": "compelled",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "A compelled character is limited to free actions and a single standard or move action per turn.",
                    "The specific action taken is chosen by the controlling character.",
                    "Controlled supersedes compelled."
                ]
            },
            {
                "title": "Controlled",
                "subtitle": "No free will; all actions dictated by controller",
                "icon": "controlled",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "A controlled character has no free will; the character's actions each turn are dictated by another, controlling character.",
                    "The controller dictates all standard, move, and free actions.",
                    "Controlled supersedes compelled."
                ]
            },
            {
                "title": "Dazed",
                "subtitle": "Limited to free actions and a single standard or move action",
                "icon": "dazed",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "A dazed character is limited to free actions and a single standard action per turn (which can be traded for a move action).",
                    "Cannot take both a move action and a standard action in the same round.",
                    "Stunned supersedes dazed."
                ]
            },
            {
                "title": "Debilitated",
                "subtitle": "One or more ability ranks reduced below -5",
                "icon": "debilitated",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "Debilitated Strength or Agility: Immobile and paralyzed, unable to move physically.",
                    "Debilitated Fighting: Defenseless, active defenses are 0.",
                    "Debilitated Stamina: Dying condition, near death.",
                    "Debilitated Dexterity: Impaired for all manual tasks, cannot make ranged attacks.",
                    "Debilitated Intellect or Awareness: Incapacitated or completely unaware of surroundings.",
                    "Debilitated Presence: Completely catatonic or unresponsive to interaction."
                ]
            },
            {
                "title": "Defenseless",
                "subtitle": "Active defenses = 0; routine checks or automatic critical hits",
                "icon": "defenseless",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "A defenseless character has active defense bonuses (Dodge and Parry) of 0.",
                    "Attackers can make attacks on defenseless opponents as routine checks (automatic hit for typical DCs).",
                    "If the attacker chooses to forgo the routine check and roll normally, any successful hit is treated as a Critical Hit (+5 to resistance DC).",
                    "Defenseless characters are often prone, providing melee opponents with an additional +5 bonus to hit."
                ]
            },
            {
                "title": "Disabled",
                "subtitle": "-5 circumstance penalty on checks",
                "icon": "disabled",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "A disabled character is at a -5 circumstance penalty on all checks.",
                    "If the penalty applies to specific checks, they are named accordingly (e.g. Attack Disabled, Perception Disabled).",
                    "Debilitated, if it applies to the same trait, supersedes disabled."
                ]
            },
            {
                "title": "Fatigued",
                "subtitle": "Hindered (-1 speed rank); recovers after 1 hour of rest",
                "icon": "fatigued",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "Fatigued characters are Hindered (movement speed is halved, -1 speed rank).",
                    "Characters recover from a fatigued condition after 1 hour of rest.",
                    "Using Extra Effort while fatigued advances the condition to Exhausted."
                ]
            },
            {
                "title": "Hindered",
                "subtitle": "Movement speed halved (-1 speed rank)",
                "icon": "hindered",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "A hindered character moves at half normal speed (reduces effective speed rank by -1).",
                    "Hindered characters can still take standard and move actions normally.",
                    "Immobile supersedes hindered."
                ]
            },
            {
                "title": "Immobile",
                "subtitle": "Speed rank 0; cannot move from current spot",
                "icon": "immobile",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "Immobile characters have no movement speed and cannot move from the spot they occupy.",
                    "They are still capable of taking standard and free actions unless prohibited by another condition.",
                    "Immobile supersedes hindered."
                ]
            },
            {
                "title": "Impaired",
                "subtitle": "-2 circumstance penalty on checks",
                "icon": "impaired",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "An impaired character is at a -2 circumstance penalty on checks.",
                    "If the impairment applies to specific traits, they are named accordingly (e.g. Fighting Impaired, Perception Impaired).",
                    "Disabled supersedes impaired."
                ]
            },
            {
                "title": "Normal",
                "subtitle": "Unharmed and unaffected by adverse conditions",
                "icon": "default",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "The character is unharmed and unaffected by other conditions, acting normally with full baseline traits."
                ]
            },
            {
                "title": "Stunned",
                "subtitle": "Cannot take any actions, including free actions",
                "icon": "stunned",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "Stunned characters cannot take any actions, including free actions.",
                    "Stunned characters can still defend themselves unless also made Defenseless or Vulnerable.",
                    "Stunned supersedes dazed."
                ]
            },
            {
                "title": "Transformed",
                "subtitle": "Traits, powers, or physical form altered by outside agency",
                "icon": "transformed",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "Transformed characters have some or all of their traits altered by an outside power or agency.",
                    "The primary limit is that the character's total character points cannot increase, though it can decrease for the duration of the effect (such as being turned into a frog or inanimate statue)."
                ]
            },
            {
                "title": "Unaware",
                "subtitle": "Cannot perceive surroundings; opponents have full concealment",
                "icon": "unaware",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "The character is completely unaware of their surroundings, unable to make interaction or Perception checks or perform actions based on them.",
                    "If limited to specific senses (e.g. visually unaware, auditory unaware), the restriction applies only to those senses.",
                    "All subjects have full concealment from the character's unaware senses."
                ]
            },
            {
                "title": "Vulnerable",
                "subtitle": "Active defenses (Dodge and Parry) are halved",
                "icon": "vulnerable",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "Vulnerable characters are limited in their ability to defend themselves, halving their active defenses (Dodge and Parry, round up).",
                    "Toughness, Fortitude, and Will are unaffected.",
                    "Defenseless supersedes vulnerable."
                ]
            },
            {
                "title": "Weakened",
                "subtitle": "Temporarily lost character points or ranks in a trait",
                "icon": "weakened",
                "type": "Basic",
                "reference": "Hero's Handbook, p. 278",
                "bullets": [
                    "The character has temporarily lost power points or ranks in a trait due to a Weaken effect.",
                    "Points typically recover at a rate of 1 point per turn until restored to normal.",
                    "Debilitated supersedes weakened."
                ]
            }
        ]
    },
    {
        "id": "combined-conditions",
        "title": "Combined Conditions",
        "limit": "Multi-condition bundle",
        "subtitle": "Sets of basic conditions bundled under a common descriptor. Resolving or superseding one part affects only that component.",
        "color": "#e11d48",
        "items": [
            {
                "title": "Asleep",
                "subtitle": "Defenseless, Stunned, and Unaware",
                "icon": "asleep",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "While asleep, a character is Defenseless, Stunned, and Unaware.",
                    "A hearing Perception check with three or more degrees of success (result 20+) wakes the character and immediately clears all conditions.",
                    "Any sudden movement (such as being shaken vigorously) or any effect triggering a resistance check immediately wakes the sleeping character."
                ]
            },
            {
                "title": "Blind",
                "subtitle": "Hindered, Visually Unaware, Vulnerable",
                "icon": "blind",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "The character cannot see. Everything effectively has full visual concealment from them.",
                    "The character is Hindered, Visually Unaware, and Vulnerable (active defenses halved).",
                    "May be Impaired or Disabled for actions and skill checks where vision is a factor."
                ]
            },
            {
                "title": "Bound",
                "subtitle": "Defenseless, Immobile, and Impaired",
                "icon": "bound",
                "type": "Combined",
                "requirement": "Caused by 2+ degrees of failure on Grab resistance checks, or physical restraints like ropes, chains, or energy bands.",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "A bound character is Defenseless (active defenses = 0), Immobile (cannot move from spot), and Impaired (-2 on checks).",
                    "Attackers can make routine checks against the bound character or roll normally for automatic critical hits.",
                    "Escape requires an Athletics, Acrobatics, or Sleight of Hand check against the binder's routine check result (10 + Strength or device DC)."
                ]
            },
            {
                "title": "Deaf",
                "subtitle": "Auditory Unaware; total auditory concealment",
                "icon": "deaf",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "The character cannot hear, giving everything total auditory concealment from them.",
                    "Attackers may launch surprise attacks against the deafened character if unseen.",
                    "Interaction with other characters is limited to visual gestures, sign language, and lip-reading."
                ]
            },
            {
                "title": "Dying",
                "subtitle": "Incapacitated & near death (Fortitude DC 15 check each round)",
                "icon": "dying",
                "type": "Combined",
                "requirement": "Caused by failing a Damage resistance check while already Incapacitated, or suffering 3+ degrees of failure on lethal attacks.",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "A dying character is Incapacitated (Defenseless, Stunned, and Unaware) and near death.",
                    "When gaining this condition, immediately make a Fortitude check (DC 15). Success: Character remains dying. Two degrees of success (roll 20+): Character stabilizes.",
                    "Failure: Character remains dying. Three total degrees of failure (either across multiple checks or in a single roll) means the character dies.",
                    "A dying character makes a Fortitude check each round until stabilized or dead. Another character can stabilize them with a Treatment check (DC 15) or Healing effect."
                ]
            },
            {
                "title": "Entranced",
                "subtitle": "Stunned, fascinated by an effect",
                "icon": "entranced",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "An entranced character is Stunned, taking no actions other than paying attention to the entrancing effect.",
                    "Any obvious threat or attack immediately breaks the trance and clears the condition.",
                    "An ally can shake the character free of the condition with an interaction skill check (DC 10 + effect rank)."
                ]
            },
            {
                "title": "Exhausted",
                "subtitle": "Hindered and Impaired (-2 all checks, half speed)",
                "icon": "exhausted",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "Exhausted characters are near total physical collapse. They are both Hindered (half speed) and Impaired (-2 on all checks).",
                    "Characters recover from an exhausted condition to fatigued after 1 hour of rest in comfortable surroundings.",
                    "Using Extra Effort while exhausted immediately renders the character Incapacitated."
                ]
            },
            {
                "title": "Incapacitated",
                "subtitle": "Defenseless, Stunned, and Unaware (Prone)",
                "icon": "incapacitated",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "An incapacitated character is Defenseless, Stunned, and Unaware.",
                    "Incapacitated characters generally fall Prone, unless an external barrier, seat, or ally keeps them standing.",
                    "If an incapacitated character fails another Damage resistance check, their condition advances to Dying."
                ]
            },
            {
                "title": "Paralyzed",
                "subtitle": "Defenseless, Immobile, physically Stunned (mental actions allowed)",
                "icon": "paralyzed",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "A paralyzed character is Defenseless, Immobile, and physically Stunned, frozen completely in place.",
                    "The character remains fully aware of their surroundings and can take purely mental actions involving no physical movement whatsoever (such as telepathy or subtle mental powers)."
                ]
            },
            {
                "title": "Prone",
                "subtitle": "Lying flat; +5 defense vs. ranged, -5 to close attacks",
                "icon": "prone",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "A prone character is lying on the ground, receiving a -5 circumstance penalty on close attack checks.",
                    "Opponents receive a +5 circumstance bonus on close attack checks against the prone character, but suffer a -5 circumstance penalty on ranged attack checks.",
                    "Prone characters are Hindered (half movement speed).",
                    "Standing up from prone requires a Move action (or Free action with Instant Up or DC 20 Acrobatics)."
                ]
            },
            {
                "title": "Restrained",
                "subtitle": "Hindered and Vulnerable (or Immobile)",
                "icon": "restrained",
                "type": "Combined",
                "requirement": "Caused by 1 degree of success on a Grab action, or being entangled by nets, bands, or glue.",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "A restrained character is Hindered (half speed) and Vulnerable (active defenses halved).",
                    "If the restraints are anchored to an immobile object or held by an opponent, the character is Immobile rather than hindered.",
                    "If restrained by another character, the restrained character is immobile but may be moved along with the restraining character."
                ]
            },
            {
                "title": "Staggered",
                "subtitle": "Dazed and Hindered (1 standard/move action, half speed)",
                "icon": "staggered",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "A staggered character is Dazed (limited to free actions and a single standard or move action) and Hindered (half speed).",
                    "If a character who is already staggered suffers three degrees of failure on another Damage resistance check, the fourth degree applies and they become Incapacitated.",
                    "The staggered condition remains until the character recovers with rest or healing powers."
                ]
            },
            {
                "title": "Surprised",
                "subtitle": "Stunned and Vulnerable (Surprise Round)",
                "icon": "surprised",
                "type": "Combined",
                "reference": "Hero's Handbook, p. 279",
                "bullets": [
                    "A surprised character is Stunned (cannot take any actions) and Vulnerable (active defenses halved).",
                    "Occurs when caught off-guard during the surprise round of a conflict or ambushed from stealth.",
                    "Once the character takes their first turn in normal initiative, the surprised condition ends."
                ]
            }
        ]
    },
    {
        "id": "damage",
        "title": "Damage & Toughness Checks",
        "limit": "Resistance system",
        "subtitle": "Mutants & Masterminds 3e uses a resistance-based damage system without hit points.",
        "color": "#d946ef",
        "items": [
            {
                "title": "Toughness Check",
                "subtitle": "d20 + Toughness vs. DC 15 + Damage rank",
                "icon": "toughness",
                "type": "Resistance",
                "reference": "Hero's Handbook, p. 244",
                "bullets": [
                    "Roll d20 + Toughness bonus against DC 15 + Damage rank.",
                    "Success (meeting or beating DC): The damage has no effect.",
                    "Circumstance penalties from failed checks are cumulative and apply to all future Toughness checks against damage."
                ]
            },
            {
                "title": "1st Degree: Bruised",
                "subtitle": "Failure by 1-5: -1 to subsequent Toughness checks",
                "icon": "bruised",
                "type": "Damage",
                "reference": "Hero's Handbook, p. 244",
                "bullets": [
                    "Failure by 1 to 5 points imposes a cumulative -1 circumstance penalty to all future resistance checks against damage.",
                    "For example, three 1st degree failures total a -3 penalty on subsequent Toughness checks."
                ]
            },
            {
                "title": "2nd Degree: Dazed & Bruised",
                "subtitle": "Failure by 6-10: Dazed 1 round + -1 penalty",
                "icon": "dazed",
                "type": "Damage",
                "reference": "Hero's Handbook, p. 244",
                "bullets": [
                    "The target is Dazed until the end of their next turn (limited to free actions and one standard or move action).",
                    "The target also suffers a cumulative -1 circumstance penalty to further damage resistance checks."
                ]
            },
            {
                "title": "3rd Degree: Staggered & Bruised",
                "subtitle": "Failure by 11-15: Staggered + -1 penalty",
                "icon": "staggered",
                "type": "Damage",
                "reference": "Hero's Handbook, p. 244",
                "bullets": [
                    "The target is Staggered (Dazed and Hindered: half speed, 1 action per turn) and gains a cumulative -1 penalty to Toughness checks.",
                    "The staggered condition remains until the target recovers with rest or healing.",
                    "If a target who is already staggered fails a Damage resistance check by 3 degrees again, the fourth degree applies and they become Incapacitated."
                ]
            },
            {
                "title": "4th Degree: Incapacitated",
                "subtitle": "Failure by 16+: Knocked out or incapacitated",
                "icon": "incapacitated",
                "type": "Damage",
                "reference": "Hero's Handbook, p. 245",
                "bullets": [
                    "The target is Incapacitated (Defenseless, Stunned, and Unaware, typically falling prone).",
                    "If an incapacitated target fails another Damage resistance check, their condition shifts to Dying.",
                    "A dying target who fails another Damage resistance check dies immediately."
                ]
            },
            {
                "title": "Critical Hit Options",
                "subtitle": "Natural 20: +5 DC, Added Effect, or Alternate Effect",
                "icon": "damage",
                "type": "Damage",
                "requirement": "Scoring a natural 20 on an attack check, or hitting a defenseless target with a normal attack check against DC 10.",
                "reference": "Hero's Handbook, p. 245",
                "bullets": [
                    "Increased Effect: Add a +5 circumstance bonus to the attack's resistance check DC.",
                    "Added Effect: Gain an immediate secondary effect equal to the attack's rank (such as Affliction or Dazzle).",
                    "Alternate Effect: Swap the attack's normal effect for an alternate effect (e.g. converting Damage into Affliction or Weaken)."
                ]
            },
            {
                "title": "Damaging Objects & Structures",
                "subtitle": "2 degrees = Broken, 3+ degrees = Destroyed",
                "icon": "smash",
                "type": "Damage",
                "requirement": "Target must be an inanimate object. Objects lack Stamina and are defenseless by definition.",
                "reference": "Hero's Handbook, p. 245",
                "bullets": [
                    "Objects are defenseless: attackers can use routine checks or roll normally for an automatic critical hit (+5 effect DC).",
                    "Dazed and staggered conditions have no effect on inanimate objects, since they do not take actions (constructs are affected normally).",
                    "Two degrees of failure on Toughness check: Object is Broken (punctured, holed, or cracked).",
                    "Three or more degrees of failure: Object is Destroyed (shattered, demolished, or smashed to pieces).",
                    "Thickness modifier: Listed material toughness is for 1 inch thickness. Each doubling adds +1 Toughness; each halving subtracts -1."
                ]
            },
            {
                "title": "Recovery from Damage",
                "subtitle": "Living targets recover 1 damage condition per minute of rest",
                "icon": "recover",
                "type": "Damage",
                "reference": "Hero's Handbook, p. 245",
                "bullets": [
                    "Living targets remove one damage condition per minute of rest, working backwards from their worst condition.",
                    "A damaged character recovers from Incapacitated, then Staggered, then Dazed, and finally removes one -1 Toughness penalty per minute until fully healed.",
                    "Healing and Regeneration effects accelerate this timeline significantly.",
                    "Objects do not recover automatically and must be repaired using the Technology skill."
                ]
            }
        ]
    },
    {
        "id": "heropoints",
        "title": "Hero Points",
        "limit": "Finite reserve",
        "subtitle": "Spend Hero Points earned from Complications for guaranteed rerolls, scene edits, and inspiration without physical strain.",
        "color": "#eab308",
        "items": [
            {
                "title": "Improve Roll / Reroll",
                "subtitle": "Reroll d20 (add +10 if result is 1-10)",
                "icon": "reroll",
                "type": "Hero Point",
                "requirement": "Reaction, takes no time. Must be spent before the GM announces the outcome of the roll.",
                "reference": "Hero's Handbook, p. 24",
                "bullets": [
                    "Reroll any d20 check you make and take the better of the two rolls.",
                    "If the second roll is 1 through 10, add +10 to the die result, ensuring a final roll between 11 and 20.",
                    "Cannot be spent on rolls made by the GM or other players without the Luck Control power."
                ]
            },
            {
                "title": "Edit Scene",
                "subtitle": "Add convenient narrative details or environmental elements",
                "icon": "edit-scene",
                "type": "Hero Point",
                "requirement": "Reaction, requires GM approval. Cannot undo past events or wipe out damage.",
                "reference": "Hero's Handbook, p. 24",
                "bullets": [
                    "Introduce a helpful detail into the narrative (e.g. finding a convenient fire extinguisher, discovering a loose access grate, or recalling a key villain contact).",
                    "The GM has final approval over scene edits to ensure balance and story integrity."
                ]
            },
            {
                "title": "Counter Fatigue / Recover",
                "subtitle": "Instantly clear Dazed, Fatigued, or Stunned conditions",
                "icon": "counter-fatigue",
                "type": "Hero Point",
                "requirement": "Reaction, takes no time.",
                "reference": "Hero's Handbook, p. 25",
                "bullets": [
                    "Immediately remove a Dazed, Fatigued, or Stunned condition without taking an action.",
                    "Allows you to use Extra Effort without suffering any fatigue when spent at the start of your following turn.",
                    "Can convert an Exhausted condition into a Fatigued condition."
                ]
            },
            {
                "title": "Instant Counter",
                "subtitle": "Attempt to counter an incoming power as an immediate reaction",
                "icon": "countering",
                "type": "Hero Point",
                "requirement": "Reaction, requires an appropriate opposing power.",
                "reference": "Hero's Handbook, p. 25",
                "bullets": [
                    "Spend 1 Hero Point to attempt to counter an effect used against you as an immediate reaction, without needing a readied action.",
                    "Make an opposed power check against the incoming effect rank; success nullifies the attack completely."
                ]
            },
            {
                "title": "Heroic Feat",
                "subtitle": "Gain temporary Advantage for 1 round",
                "icon": "heroic-feat",
                "type": "Hero Point",
                "requirement": "Reaction. You must meet all prerequisites for the chosen Advantage (cannot choose Fortune advantages).",
                "reference": "Hero's Handbook, p. 24",
                "bullets": [
                    "Gain the full benefits of 1 rank of any Advantage you do not already possess until the end of your next turn.",
                    "Must meet all prerequisites of the advantage. Fortune advantages (such as Luck) cannot be chosen."
                ]
            },
            {
                "title": "Inspiration",
                "subtitle": "Receive an actionable clue or flash of insight from GM",
                "icon": "inspiration",
                "type": "Hero Point",
                "requirement": "Reaction, takes no time.",
                "reference": "Hero's Handbook, p. 25",
                "bullets": [
                    "Get sudden inspiration in the form of a hint, deduction, or tactical tip from the GM.",
                    "Provides vital clues to escape deathtraps, solve mysteries, or expose villain weaknesses."
                ]
            },
            {
                "title": "Avoid Death",
                "subtitle": "Automatically stabilize when dying",
                "icon": "avoid-death",
                "type": "Hero Point",
                "requirement": "Reaction when reduced to the Dying condition.",
                "reference": "Hero's Handbook, p. 25",
                "bullets": [
                    "Spend 1 Hero Point when dying to immediately stabilize without rolling a Fortitude check.",
                    "The character remains Incapacitated but is no longer in danger of immediate death."
                ]
            }
        ]
    },
    {
        "id": "extra-effort",
        "title": "Extra Effort",
        "limit": "1 / turn (Causes fatigue)",
        "subtitle": "Push beyond superhuman limits for extra actions, power stunts, and rank surges at the cost of fatigue on your next turn.",
        "color": "#0284c7",
        "items": [
            {
                "title": "Additional Action",
                "subtitle": "Gain an additional standard action on your turn",
                "icon": "extra-action",
                "type": "Extra Effort",
                "requirement": "Free action on your turn, limited to once per turn. Causes Fatigue at start of next turn.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Gain an additional standard action during your turn, which can be exchanged for a move or free action as usual.",
                    "Enables executing two full attacks or two major power activations in a single round."
                ]
            },
            {
                "title": "Power Stunt",
                "subtitle": "Acquire a temporary Alternate Effect until end of scene",
                "icon": "power-stunt",
                "type": "Extra Effort",
                "requirement": "Free action. Temporary Alternate Effect cannot exceed base power's point cost.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Temporarily acquire an Alternate Effect power stunt matching your power descriptor until the end of the scene.",
                    "Allows improvising creative power uses (e.g. creating ice ramps with Cold Control or magnetic shields with Magnetism)."
                ]
            },
            {
                "title": "Power Surge (+1 Rank)",
                "subtitle": "Increase power rank by +1 for 1 round",
                "icon": "power-surge",
                "type": "Extra Effort",
                "requirement": "Free action. Does not apply to permanent powers.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Increase one of your hero's power ranks by +1 until the start of your next turn.",
                    "Bypasses standard power level caps for that round due to extraordinary effort."
                ]
            },
            {
                "title": "Check Bonus (+2 or +5)",
                "subtitle": "Gain +2 circumstance bonus or improve bonus to +5",
                "icon": "check-bonus",
                "type": "Extra Effort",
                "requirement": "Free action on your turn.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Perform one check with a +2 circumstance bonus, or improve an existing +2 bonus to a major +5 circumstance bonus."
                ]
            },
            {
                "title": "Resistance Check",
                "subtitle": "Gain an immediate extra resistance check against ongoing effect",
                "icon": "resistance-degree",
                "type": "Extra Effort",
                "requirement": "Free action. If compelled or controlled, fatigue does not apply until free.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Make an immediate additional resistance check against an ongoing effect (like Affliction or Weaken) in addition to your normal end-of-turn check.",
                    "If you are currently compelled or controlled, fatigue from extra effort does not affect you until you are free of the effect."
                ]
            },
            {
                "title": "Speed Surge (+1 Rank)",
                "subtitle": "Increase Speed rank by +1 for 1 round",
                "icon": "speed-surge",
                "type": "Extra Effort",
                "requirement": "Free action on your turn.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Increase your hero's movement speed rank by +1 until the start of your next turn.",
                    "Doubles your movement distance for that round."
                ]
            },
            {
                "title": "Strength Surge (+1 Rank)",
                "subtitle": "Increase Strength rank by +1 for 1 round",
                "icon": "power-attack",
                "type": "Extra Effort",
                "requirement": "Free action on your turn.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Increase your hero's Strength rank by +1 until the start of your next turn.",
                    "Doubles lifting capacity and adds +1 to Strength-based damage."
                ]
            },
            {
                "title": "Retry Action",
                "subtitle": "Retry a check or power that normally forbids retries",
                "icon": "retry",
                "type": "Extra Effort",
                "requirement": "Free action.",
                "reference": "Hero's Handbook, p. 20",
                "bullets": [
                    "Permits another attempt at an action or power check that normally forbids retries upon failure.",
                    "Merely permits the attempt; grants no additional bonus to the check itself."
                ]
            }
        ]
    },
    {
        "id": "hazards",
        "title": "Hazards & Environment",
        "limit": "Environmental",
        "subtitle": "Natural dangers, suffocation, extreme temperatures, falling, fires, toxins, and material toughness.",
        "color": "#f97316",
        "items": [
            {
                "title": "Suffocation & Drowning",
                "subtitle": "Hold breath: 10 rounds + 2x Stamina, then Fortitude DC 10 (+1/round)",
                "icon": "suffocation",
                "type": "Hazard",
                "requirement": "Occurs when deprived of breathable air (underwater, gas, vacuum).",
                "reference": "Hero's Handbook, p. 237",
                "bullets": [
                    "A character can hold their breath for 10 rounds (1 minute) plus 2 rounds per rank of Stamina (minimum 1 round).",
                    "Once breath runs out, make a Fortitude check (DC 10) each round. The DC increases by +1 per previous check.",
                    "1st failure: Character becomes Exhausted (Hindered and Impaired).",
                    "2nd failure: Character becomes Incapacitated (Defenseless, Stunned, Unaware).",
                    "3rd failure: Character becomes Dying and cannot stabilize until air is restored."
                ]
            },
            {
                "title": "Falling Damage",
                "subtitle": "Damage rank = 4 + 2x distance rank (or feet / 10), max Damage 16",
                "icon": "falling",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 238",
                "bullets": [
                    "Falling characters take Damage rank equal to 4 + twice the distance rank fallen (or distance in feet divided by 10).",
                    "Terminal velocity caps falling damage at Damage 16 (achieved after falling roughly 200 feet / distance rank 4).",
                    "Acrobatics DC 15 check reduces effective distance fallen by one rank; each 5 points over DC 15 reduces it by an additional rank.",
                    "Falling onto a yielding or soft surface reduces damage by 1 to 3 ranks at GM discretion."
                ]
            },
            {
                "title": "Extreme Heat & Cold",
                "subtitle": "Fortitude DC 10 (+1/check) vs. progressive Fatigue",
                "icon": "extreme-temp",
                "type": "Hazard",
                "requirement": "Exposure to severe freezing temperatures or blistering desert heat without environmental protection.",
                "reference": "Hero's Handbook, p. 238",
                "bullets": [
                    "Intense Heat or Cold: Make a Fortitude check (DC 10, +1 per previous check) each hour.",
                    "Extreme Heat or Cold: Make a Fortitude check (DC 10, +1 per previous check) every 10 minutes.",
                    "1st failed check: Character becomes Fatigued.",
                    "2nd failed check: Character becomes Exhausted.",
                    "3rd failed check: Character becomes Incapacitated; continued exposure causes Dying.",
                    "Immunity (Environmental Cold/Heat) completely negates temperature hazards."
                ]
            },
            {
                "title": "Fire & Burns",
                "subtitle": "Damage 1 to 15 based on heat; Dodge DC 10 to avoid catching fire",
                "icon": "fire",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 238",
                "bullets": [
                    "Exposure damage ranks: Torch / small campfire = Damage 3; Bonfire / flamethrower = Damage 6; Inferno / molten lava = Damage 9 to 15.",
                    "Catching fire: Targets exposed to flame must make a Dodge check (DC 10) or catch fire.",
                    "Characters on fire take Damage equal to the fire's rank at the start of each turn. The DC to put out the fire increases by +1 each round.",
                    "Extinguishing fire: Spend a Move action to roll on the ground (granting a +2 bonus to a DC 10 Dodge check) or jump into water to extinguish instantly."
                ]
            },
            {
                "title": "Poison & Toxins",
                "subtitle": "Fortitude DC 10 + rank vs. Affliction or Weaken traits",
                "icon": "poison",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 239",
                "bullets": [
                    "Methods of exposure: Contact, ingested, inhaled, or injury (delivered via weapon strike).",
                    "Victims must make an immediate Fortitude check against DC 10 + poison rank.",
                    "Toxins typically inflict Affliction conditions (Impaired, Disabled, Incapacitated) or Weaken abilities (Stamina or Strength).",
                    "A Treatment skill check provides a circumstance bonus to the victim's resistance checks."
                ]
            },
            {
                "title": "Disease & Sickness",
                "subtitle": "Fortitude DC 10 + rank; untreated cases weaken Stamina to death",
                "icon": "disease",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 239",
                "bullets": [
                    "Exposure requires a Fortitude check against DC 10 + disease rank.",
                    "Infection typically functions as a progressive Affliction linked with Weaken Stamina.",
                    "If untreated disease reduces Stamina below -5, the character dies.",
                    "Immunity to Disease provides complete protection; Treatment checks aid patient recovery."
                ]
            },
            {
                "title": "Radiation Exposure",
                "subtitle": "Fortitude DC 10 + rank daily; Weaken Stamina and mutations",
                "icon": "radiation",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 239",
                "bullets": [
                    "Victims make an initial Fortitude check against DC 10 + radiation rank, and an additional check each day of exposure.",
                    "Radiation functions as a Weaken Stamina effect or Damage resisted by Fortitude.",
                    "In superhero stories, exotic radiation frequently triggers mutations, power alterations, or complications."
                ]
            },
            {
                "title": "Vacuum of Space",
                "subtitle": "Fortitude DC 20 (decompression) and DC 15+ (suffocation & lung rupture)",
                "icon": "vacuum",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 240",
                "bullets": [
                    "Aeroembolism: On the 3rd round of vacuum exposure, make a Fortitude check (DC 20) each round. Failure causes excruciating decompression sickness (Stunned; 2+ degrees failure causes Incapacitated).",
                    "Suffocation: Holding one's breath in vacuum ruptures lungs: make a Fortitude check (DC 15, +1/round); success causes 1 rank loss of Stamina; failure causes Incapacitated next round, then Dying.",
                    "Unfiltered cosmic radiation bombards characters trapped in deep space without protective suits.",
                    "Immunity to suffocation, vacuum, and radiation is required for unprotected deep space survival."
                ]
            },
            {
                "title": "Light & Darkness",
                "subtitle": "Total concealment in darkness; darkvision and infravision rules",
                "icon": "light-darkness",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 237",
                "bullets": [
                    "Dim Light: Imposes partial concealment (-2 penalty to attack checks).",
                    "Total Darkness: Imposes total concealment (-5 penalty to attack checks, foes are visually unaware).",
                    "Darkvision allows normal sight in total darkness; Infravision perceives thermal patterns in absence of light."
                ]
            },
            {
                "title": "Material Toughness",
                "subtitle": "Paper (0) to Titanium (15) and Super-alloys (20+)",
                "icon": "materials",
                "type": "Hazard",
                "reference": "Hero's Handbook, p. 245",
                "bullets": [
                    "Paper / Glass: Toughness 0 to 1.",
                    "Wood / Ice: Toughness 3.",
                    "Stone / Brick: Toughness 5.",
                    "Iron / Steel: Toughness 8 to 10.",
                    "Titanium / Reinforced Armor: Toughness 12 to 15.",
                    "Super-heavy alloys / Force fields: Toughness 16 to 20+.",
                    "Ranks represent roughly 1 inch of material. Each doubling of thickness adds +1 Toughness."
                ]
            }
        ]
    },
    {
        "id": "equipment",
        "title": "Equipment & Gear",
        "limit": "EP Budget",
        "subtitle": "Mundane technology, ranged weapon distances, throwing calculations, weapon qualities, and maintenance.",
        "color": "#6366f1",
        "items": [
            {
                "title": "Equipment vs. Devices",
                "subtitle": "Mundane technology vs. Removable powers",
                "icon": "device-vs-equip",
                "type": "Rule",
                "reference": "Hero's Handbook, p. 208",
                "bullets": [
                    "Equipment consists of mundane gear purchased with Equipment Points (5 EP per 1 Power Point).",
                    "Equipment is subject to real-world limitations: limited ammo, breakdown, dead batteries, and GM fiat complications.",
                    "Devices are superhero powers with the Removable or Easily Removable flaw. Devices cannot be permanently lost or broken without hero point compensation."
                ]
            },
            {
                "title": "Ranged Attack Ranges",
                "subtitle": "Short (Rank x 25 ft) / Medium (-2) / Long (-5)",
                "icon": "ranged-range",
                "type": "Formula",
                "reference": "Hero's Handbook, p. 251",
                "bullets": [
                    "Short Range: Up to weapon rank x 25 feet (no attack penalty).",
                    "Medium Range: Up to weapon rank x 50 feet (-2 circumstance penalty to attack checks).",
                    "Long Range: Up to weapon rank x 100 feet (-5 circumstance penalty to attack checks).",
                    "Maximum Range: Targets beyond Long Range cannot be targeted with ranged attacks."
                ]
            },
            {
                "title": "Throwing Distance",
                "subtitle": "Distance Rank = Strength Rank - Mass Rank",
                "icon": "throwing-range",
                "type": "Formula",
                "reference": "Hero's Handbook, p. 248",
                "bullets": [
                    "Calculate throwing distance using the formula: Distance Rank = Strength Rank - Mass Rank of object.",
                    "If Strength equals Mass, you can throw the object up to distance rank 0 (30 feet / 9 meters).",
                    "If Strength exceeds Mass, distance increases by +1 rank per point of difference.",
                    "Throwing an object as a weapon deals damage equal to your Strength rank or the object's Toughness rank, whichever is lower."
                ]
            },
            {
                "title": "Strength-Based Damage",
                "subtitle": "Add Strength rank to weapon Damage rank",
                "icon": "power-attack",
                "type": "Rule",
                "reference": "Hero's Handbook, p. 210",
                "bullets": [
                    "Melee weapons with the Strength-based modifier add the wielder's Strength rank to the weapon's base Damage rank.",
                    "Total damage rank cannot exceed the series Power Level attack and damage limits.",
                    "If an effect is Strength-based, any modifiers applied to the damage apply to your effective Strength damage as well."
                ]
            },
            {
                "title": "Equipment Points (EP)",
                "subtitle": "1 Power Point = 5 Equipment Points",
                "icon": "equip-points",
                "type": "Economy",
                "reference": "Hero's Handbook, p. 208",
                "bullets": [
                    "Each rank of the Equipment advantage grants 5 Equipment Points (EP).",
                    "Equipment Points are spent to purchase weapons, protective armor, vehicles, commlinks, and headquarters.",
                    "Equipment can be reconfigured between adventures with GM approval to reflect mission preparation."
                ]
            },
            {
                "title": "Damaging & Repairing Gear",
                "subtitle": "Toughness checks and Technology repairs",
                "icon": "damage-equip",
                "type": "Rule",
                "reference": "Hero's Handbook, p. 245",
                "bullets": [
                    "Equipment has Toughness based on its material. Held items can be attacked using the Smash standard action.",
                    "Two degrees of failure on a Toughness check breaks the gear; three or more degrees destroys it.",
                    "Damaged equipment can be repaired with a Technology skill check (DC 15 to 25 based on complexity)."
                ]
            },
            {
                "title": "Weapon Qualities",
                "subtitle": "Accurate, Dangerous, Reach, Penetrating, Subtle",
                "icon": "weapon-qualities",
                "type": "Traits",
                "reference": "Hero's Handbook, p. 210",
                "bullets": [
                    "Accurate: Grants a +2 bonus to attack checks with the weapon per rank.",
                    "Dangerous: Increases critical threat range by 1 per rank (e.g. Dangerous 1 scores critical hits on 19-20).",
                    "Reach: Extends close combat reach by 5 feet per rank.",
                    "Penetrating: Bypasses Impervious defense up to the Penetrating rank.",
                    "Subtle: Weapon or attack is difficult to notice (DC 20 Perception check or undetectable)."
                ]
            },
            {
                "title": "Vehicles & Headquarters",
                "subtitle": "Purchased and customized with Equipment Points (EP)",
                "icon": "vehicles-hq",
                "type": "Rule",
                "reference": "Hero's Handbook, p. 220",
                "bullets": [
                    "Vehicles are purchased with EP based on Size, Strength, Speed, Defense, and Toughness.",
                    "Headquarters are built using EP based on Size, Toughness, and Features (e.g. computer systems, defense turrets, holding cells, medical labs).",
                    "Teams can pool Equipment Points together to purchase shared headquarters and vehicles."
                ]
            }
        ]
    },
    {
        "id": "ranks",
        "title": "Measurements Table (Ranks)",
        "limit": "Universal Benchmark",
        "subtitle": "The universal benchmark of M&M 3e: Each +1 rank doubles the value. Standard benchmark: Rank 0 = 6 seconds / 9 meters / 25 kg / 120 liters.",
        "subtitles": {
            "metric": "The universal benchmark of M&M 3e: Each +1 rank doubles the value. Standard benchmark: Rank 0 = 6 seconds / 9 meters / 25 kg / 120 liters.",
            "imperial": "The universal benchmark of M&M 3e: Each +1 rank doubles the value. Standard benchmark: Rank 0 = 6 seconds / 30 feet / 50 lbs / 4 cubic feet."
        },
        "color": "#006fb8",
        "type": "table",
        "formulas": [
            {
                "label": "Distance",
                "formula": "Distance Rank = Speed Rank + Time Rank"
            },
            {
                "label": "Time",
                "formula": "Time Rank = Distance Rank - Speed Rank"
            },
            {
                "label": "Throwing",
                "formula": "Distance Rank = Strength Rank - Mass Rank"
            }
        ],
        "tables": {
            "metric": [
                {
                    "rank": "-5",
                    "time": "1/8 second",
                    "distance": "15 cm",
                    "mass": "750 g",
                    "volume": "4 liters"
                },
                {
                    "rank": "-4",
                    "time": "1/4 second",
                    "distance": "30 cm",
                    "mass": "1.5 kg",
                    "volume": "8 liters"
                },
                {
                    "rank": "-3",
                    "time": "1/2 second",
                    "distance": "60 cm",
                    "mass": "3 kg",
                    "volume": "15 liters"
                },
                {
                    "rank": "-2",
                    "time": "1 second",
                    "distance": "1.2 m",
                    "mass": "6 kg",
                    "volume": "30 liters"
                },
                {
                    "rank": "-1",
                    "time": "3 seconds",
                    "distance": "4.5 m",
                    "mass": "12 kg",
                    "volume": "60 liters"
                },
                {
                    "rank": "0",
                    "time": "6 seconds (1 round)",
                    "distance": "9 meters",
                    "mass": "25 kg",
                    "volume": "120 liters"
                },
                {
                    "rank": "1",
                    "time": "12 seconds",
                    "distance": "18 meters",
                    "mass": "50 kg",
                    "volume": "250 liters"
                },
                {
                    "rank": "2",
                    "time": "24 seconds",
                    "distance": "36 meters",
                    "mass": "100 kg",
                    "volume": "500 liters"
                },
                {
                    "rank": "3",
                    "time": "1 minute",
                    "distance": "75 meters",
                    "mass": "200 kg",
                    "volume": "1 m³"
                },
                {
                    "rank": "4",
                    "time": "2 minutes",
                    "distance": "150 meters",
                    "mass": "400 kg",
                    "volume": "2 m³"
                },
                {
                    "rank": "5",
                    "time": "4 minutes",
                    "distance": "300 meters",
                    "mass": "800 kg",
                    "volume": "4 m³"
                },
                {
                    "rank": "6",
                    "time": "8 minutes",
                    "distance": "600 meters",
                    "mass": "1.6 tonnes",
                    "volume": "8 m³"
                },
                {
                    "rank": "7",
                    "time": "15 minutes",
                    "distance": "1.2 km",
                    "mass": "3.2 tonnes",
                    "volume": "15 m³"
                },
                {
                    "rank": "8",
                    "time": "30 minutes",
                    "distance": "2.5 km",
                    "mass": "6 tonnes",
                    "volume": "30 m³"
                },
                {
                    "rank": "9",
                    "time": "1 hour",
                    "distance": "5 km",
                    "mass": "12 tonnes",
                    "volume": "60 m³"
                },
                {
                    "rank": "10",
                    "time": "2 hours",
                    "distance": "10 km",
                    "mass": "25 tonnes",
                    "volume": "125 m³"
                },
                {
                    "rank": "11",
                    "time": "4 hours",
                    "distance": "20 km",
                    "mass": "50 tonnes",
                    "volume": "250 m³"
                },
                {
                    "rank": "12",
                    "time": "8 hours",
                    "distance": "40 km",
                    "mass": "100 tonnes",
                    "volume": "500 m³"
                },
                {
                    "rank": "13",
                    "time": "16 hours",
                    "distance": "80 km",
                    "mass": "200 tonnes",
                    "volume": "1,000 m³"
                },
                {
                    "rank": "14",
                    "time": "1 day (24 hours)",
                    "distance": "160 km",
                    "mass": "400 tonnes",
                    "volume": "2,000 m³"
                },
                {
                    "rank": "15",
                    "time": "2 days",
                    "distance": "320 km",
                    "mass": "800 tonnes",
                    "volume": "4,000 m³"
                },
                {
                    "rank": "16",
                    "time": "4 days",
                    "distance": "650 km",
                    "mass": "1,600 tonnes",
                    "volume": "8,000 m³"
                },
                {
                    "rank": "17",
                    "time": "1 week",
                    "distance": "1,300 km",
                    "mass": "3,200 tonnes",
                    "volume": "15,000 m³"
                },
                {
                    "rank": "18",
                    "time": "2 weeks",
                    "distance": "2,500 km",
                    "mass": "6,000 tonnes",
                    "volume": "30,000 m³"
                },
                {
                    "rank": "19",
                    "time": "1 month",
                    "distance": "5,000 km",
                    "mass": "12,000 tonnes",
                    "volume": "60,000 m³"
                },
                {
                    "rank": "20",
                    "time": "2 months",
                    "distance": "10,000 km",
                    "mass": "25,000 tonnes",
                    "volume": "125,000 m³"
                }
            ],
            "imperial": [
                {
                    "rank": "-5",
                    "time": "1/8 second",
                    "distance": "6 inches",
                    "mass": "1.5 lbs",
                    "volume": "1/8 cft"
                },
                {
                    "rank": "-4",
                    "time": "1/4 second",
                    "distance": "1 foot",
                    "mass": "3 lbs",
                    "volume": "1/4 cft"
                },
                {
                    "rank": "-3",
                    "time": "1/2 second",
                    "distance": "2 feet",
                    "mass": "6 lbs",
                    "volume": "1/2 cft"
                },
                {
                    "rank": "-2",
                    "time": "1 second",
                    "distance": "4 feet",
                    "mass": "12 lbs",
                    "volume": "1 cft"
                },
                {
                    "rank": "-1",
                    "time": "3 seconds",
                    "distance": "8 feet",
                    "mass": "25 lbs",
                    "volume": "2 cft"
                },
                {
                    "rank": "0",
                    "time": "6 seconds (1 round)",
                    "distance": "30 feet",
                    "mass": "50 lbs",
                    "volume": "4 cft"
                },
                {
                    "rank": "1",
                    "time": "12 seconds",
                    "distance": "60 feet",
                    "mass": "100 lbs",
                    "volume": "8 cft"
                },
                {
                    "rank": "2",
                    "time": "24 seconds",
                    "distance": "120 feet",
                    "mass": "200 lbs",
                    "volume": "15 cft"
                },
                {
                    "rank": "3",
                    "time": "1 minute",
                    "distance": "250 feet",
                    "mass": "400 lbs",
                    "volume": "30 cft"
                },
                {
                    "rank": "4",
                    "time": "2 minutes",
                    "distance": "500 feet",
                    "mass": "800 lbs",
                    "volume": "60 cft"
                },
                {
                    "rank": "5",
                    "time": "4 minutes",
                    "distance": "900 feet",
                    "mass": "1,600 lbs",
                    "volume": "125 cft"
                },
                {
                    "rank": "6",
                    "time": "8 minutes",
                    "distance": "1,800 feet",
                    "mass": "3,200 lbs",
                    "volume": "250 cft"
                },
                {
                    "rank": "7",
                    "time": "15 minutes",
                    "distance": "0.5 mile",
                    "mass": "3 tons",
                    "volume": "500 cft"
                },
                {
                    "rank": "8",
                    "time": "30 minutes",
                    "distance": "1 mile",
                    "mass": "6 tons",
                    "volume": "1,000 cft"
                },
                {
                    "rank": "9",
                    "time": "1 hour",
                    "distance": "2 miles",
                    "mass": "12 tons",
                    "volume": "2,000 cft"
                },
                {
                    "rank": "10",
                    "time": "2 hours",
                    "distance": "4 miles",
                    "mass": "25 tons",
                    "volume": "4,000 cft"
                },
                {
                    "rank": "11",
                    "time": "4 hours",
                    "distance": "8 miles",
                    "mass": "50 tons",
                    "volume": "8,000 cft"
                },
                {
                    "rank": "12",
                    "time": "8 hours",
                    "distance": "16 miles",
                    "mass": "100 tons",
                    "volume": "15,000 cft"
                },
                {
                    "rank": "13",
                    "time": "16 hours",
                    "distance": "30 miles",
                    "mass": "200 tons",
                    "volume": "30,000 cft"
                },
                {
                    "rank": "14",
                    "time": "1 day (24 hours)",
                    "distance": "60 miles",
                    "mass": "400 tons",
                    "volume": "60,000 cft"
                },
                {
                    "rank": "15",
                    "time": "2 days",
                    "distance": "120 miles",
                    "mass": "800 tons",
                    "volume": "125,000 cft"
                },
                {
                    "rank": "16",
                    "time": "4 days",
                    "distance": "250 miles",
                    "mass": "1,600 tons",
                    "volume": "250,000 cft"
                },
                {
                    "rank": "17",
                    "time": "1 week",
                    "distance": "500 miles",
                    "mass": "3,200 tons",
                    "volume": "500,000 cft"
                },
                {
                    "rank": "18",
                    "time": "2 weeks",
                    "distance": "1,000 miles",
                    "mass": "6,000 tons",
                    "volume": "1,000,000 cft"
                },
                {
                    "rank": "19",
                    "time": "1 month",
                    "distance": "2,000 miles",
                    "mass": "12,000 tons",
                    "volume": "2,000,000 cft"
                },
                {
                    "rank": "20",
                    "time": "2 months",
                    "distance": "4,000 miles",
                    "mass": "25,000 tons",
                    "volume": "4,000,000 cft"
                }
            ]
        }
    }
];
