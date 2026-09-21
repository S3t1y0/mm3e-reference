/**
 * Mutants & Masterminds 3rd Edition Rules Data
 * Categorized reference for combat, actions, maneuvers, conditions, and hero points.
 */

const SECTIONS_DATA = [
    {
        id: "movement",
        title: "Movement",
        limit: "Limited by Speed rank",
        subtitle: "You can move at your base speed rank as a move action. Accelerated movement (double move) uses two move actions.",
        color: "#f59e0b", // Amber / Flare
        items: [
            {
                title: "Move",
                subtitle: "Distance = Speed rank in distance rank",
                icon: "move",
                type: "Move",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "You can move up to your normal speed rank in a single move action (Speed 0 = 9 meters, Speed 1 = 18 meters, Speed 7 = 1 km/round).",
                    "You may split movement before and after a standard action if desired.",
                    "Moving across difficult terrain halves your effective speed or requires an Acrobatics/Athletics check."
                ]
            },
            {
                title: "Acrobatics / Agile Feat",
                subtitle: "Cross obstacles or balance",
                icon: "acrobatics",
                type: "Move",
                requirement: "Requires an Acrobatics skill check (DC 10 to 20+ based on surface/hazard). Performing as a Free action requires the <strong>Agile Feat</strong> advantage or high skill mastery.",
                reference: "Hero's Handbook, p. 110",
                bullets: [
                    "Make an Acrobatics check (DC 10 to 20+) to cross narrow surfaces, swing from ropes, or navigate hazardous terrain.",
                    "Failure by 5 or more means you fall or become off-balance (Vulnerable).",
                    "Can be used as a free action if your Acrobatics skill is high enough or with the Agile Feat."
                ]
            },
            {
                title: "Crawl",
                subtitle: "Move while prone (Speed -1)",
                icon: "crawl",
                type: "Move",
                requirement: "Character must currently have the <strong>Prone</strong> condition.",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "You can crawl up to Speed rank -1 (typically 4.5 meters for normal humans).",
                    "Crawling provokes no additional penalties beyond the normal Prone condition.",
                    "Standing up from prone requires a separate move action."
                ]
            },
            {
                title: "Escape",
                subtitle: "Break free from a grab or restraint",
                icon: "escape",
                type: "Move",
                requirement: "Character must currently be under the <strong>Bound, Grabbed, or Restrained</strong> condition. Requires an opposed check (Athletics, Acrobatics, or Sleight of Hand vs. grabber's Strength or device DC).",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Make an Athletics, Acrobatics, or Sleight of Hand check opposed by the grabber's Strength or grab check.",
                    "Success frees you from the grab and removes Impaired/Immobile or Restrained condition.",
                    "Can also be used to escape physical bonds or ropes."
                ]
            },
            {
                title: "Manipulate Object",
                subtitle: "Interact with equipment or devices",
                icon: "manipulate",
                type: "Move",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Draw or holster a weapon, retrieve a stowed item, open a door, push a lever, or reload a device.",
                    "Minor interactions (like flipping a light switch or dropping an item) are Free actions.",
                    "Complex devices may require a Technology check as a standard or longer action."
                ]
            },
            {
                title: "Stand Up",
                subtitle: "Recover from prone",
                icon: "stand",
                type: "Move",
                requirement: "Character must currently be <strong>Prone</strong>. Standard cost is 1 Move action. Can be performed as a Free action only with the <strong>Instant Up advantage</strong> or an Acrobatics check (DC 20).",
                reference: "Hero's Handbook, p. 248",
                bullets: [
                    "Stand up from prone or lying down to remove the Prone condition.",
                    "With the Instant Up advantage or an Acrobatics DC 20 check, you can stand as a Free action."
                ]
            },
            {
                title: "Command",
                subtitle: "Direct minions, thralls, or summons",
                icon: "command",
                type: "Move",
                requirement: "Target must be a minion, sidekick, thrall, or summoned creature under your direct mechanical control. Costs 1 Move action per unique unit or squad commanded.",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "Issue a direct tactical command to a character under your control (a minion, thrall, sidekick, or summoned minion).",
                    "Issuing different commands to different characters or distinct squads requires a separate move action for each.",
                    "You can issue up to two commands per round by exchanging your standard action for a second move action."
                ]
            }
        ]
    },
    {
        id: "standard",
        title: "Standard Action",
        limit: "1 / turn",
        subtitle: "Main combat actions, attacks, or activating standard-duration powers and effects.",
        color: "#ef4444", // Crimson / Vibrant Red
        items: [
            {
                title: "Attack (Close)",
                subtitle: "d20 + Close Attack vs. Parry",
                icon: "attack-close",
                type: "Standard",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "Roll d20 + Close Combat bonus vs. Target's Parry defense.",
                    "On a hit, the target makes a resistance check (typically Toughness vs. DC 15 + Damage rank).",
                    "Natural 20 is a Critical Hit (+5 to effect DC, or adds an alternate affliction/effect)."
                ]
            },
            {
                title: "Attack (Ranged)",
                subtitle: "d20 + Ranged Attack vs. Dodge",
                icon: "attack-ranged",
                type: "Standard",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "Roll d20 + Ranged Combat bonus vs. Target's Dodge defense.",
                    "Range penalties: Short (no penalty), Medium (-2 to attack), Long (-5 to attack).",
                    "Shooting into close combat imposes a -4 attack penalty unless you have the Precise advantage."
                ]
            },
            {
                title: "Aid",
                subtitle: "+2 or +5 to ally's check",
                icon: "aid",
                type: "Standard",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "Roll d20 + Attack or relevant skill against DC 10.",
                    "Success: Ally gains +2 circumstance bonus on that check.",
                    "Three or more degrees of success (roll 20+): Ally gains +5 circumstance bonus.",
                    "Failure by 2 or more degrees imposes a -2 penalty to ally's check."
                ]
            },
            {
                title: "Charge",
                subtitle: "Move and close attack (+2/-2)",
                icon: "charge",
                type: "Standard",
                requirement: "Requires moving toward target in a relatively straight line across clear terrain before making a close attack. Imposes a <strong>-2 circumstance penalty to your active defenses (Dodge & Parry)</strong> until the start of your next turn.",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "Combine a standard close attack with your movement into one action.",
                    "You gain a +2 circumstance bonus to the attack check.",
                    "You suffer a -2 circumstance penalty to your active defenses until the start of your next turn."
                ]
            },
            {
                title: "Defend",
                subtitle: "Focus entirely on defense",
                icon: "defend",
                type: "Standard",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Until the start of your next turn, roll d20 + active defense (Dodge/Parry).",
                    "If the roll is 10 or less, treat it as 10 (giving you a minimum result of 10 + defense bonus).",
                    "Excellent tactical maneuver when pinned down or waiting for team support."
                ]
            },
            {
                title: "Disarm",
                subtitle: "Knock item from target's grip",
                icon: "disarm",
                type: "Standard",
                requirement: "Target must be actively holding or wielding a weapon/item. Requires an attack check at a <strong>-2 penalty (-5 if ranged)</strong>. If you lose the opposed melee check, the defender may immediately attempt a free reaction disarm against you! (Penalties and counter-disarm negated by <strong>Improved Disarm advantage</strong>).",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Make an attack check vs. target's Parry with a -2 penalty (no penalty with Improved Disarm).",
                    "If successful, make an opposed check of Damage / Strength vs. target's Strength or defense.",
                    "If you win, the target drops the item. If you beat them by 5+, you can snatch the item."
                ]
            },
            {
                title: "Grab",
                subtitle: "Pin or hold opponent",
                icon: "grab",
                type: "Standard",
                requirement: "Requires at least one free hand and an unarmed close attack check vs. Dodge or Parry. You are <strong>Hindered and Vulnerable</strong> while holding the target (negated by <strong>Improved Grab advantage</strong>). Maintaining the grab consumes a Move action each round.",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Make an unarmed attack check vs. target's Dodge or Parry.",
                    "If successful, target makes a Dodge or Strength check vs. your Strength or Grab check.",
                    "Success: Target is Impaired & Vulnerable (or Immobile & Defenseless if you succeed by 2+ degrees).",
                    "Maintaining a grab takes a move action on subsequent turns."
                ]
            },
            {
                title: "Smash",
                subtitle: "Strike an inanimate object",
                icon: "smash",
                type: "Standard",
                requirement: "Target must be an inanimate object. If the object is held, carried, or worn by an opponent, it requires a smash attack check at a <strong>-5 circumstance penalty</strong> against the wielder's Parry defense.",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Attack an inanimate unattended object (automatically hits in close combat, or defense = 10 + size mod).",
                    "Object rolls Toughness check vs. Damage DC.",
                    "Success damages or destroys the object based on its Toughness rank."
                ]
            },
            {
                title: "Trip",
                subtitle: "Knock target prone",
                icon: "trip",
                type: "Standard",
                requirement: "Requires an unarmed close attack check vs. Parry with a <strong>-2 circumstance penalty</strong>. If you lose the opposed Acrobatics/Athletics check by 5 or more, the defender may immediately react to knock you prone instead! (Penalty and counter-trip negated by <strong>Improved Trip advantage</strong>).",
                reference: "Hero's Handbook, p. 248",
                bullets: [
                    "Make an unarmed close attack check vs. target's Parry.",
                    "Opposed check: Your Acrobatics or Athletics vs. target's Acrobatics or Athletics.",
                    "If you win, target falls Prone. (If you fail by 5+, target may trip you instead)."
                ]
            },
            {
                title: "Ready",
                subtitle: "Prepare response to a trigger",
                icon: "ready",
                type: "Standard",
                requirement: "Consumes a Standard action. You must declare both a specific triggering condition and your intended reactive action. If the trigger does not occur before your next turn begins, the readied action is lost.",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Specify an action and the trigger condition (e.g., 'I will shoot the villain when he opens the blast door').",
                    "When the trigger occurs, you execute your prepared action as a reaction.",
                    "If the trigger does not occur before your next turn, the readied action is lost."
                ]
            },
            {
                title: "Aim",
                subtitle: "+5 close / +2 ranged attack bonus",
                icon: "aim",
                type: "Standard",
                requirement: "You are <strong>Vulnerable</strong> (active defenses halved) while aiming. Maintaining aim on subsequent rounds requires a free action each turn. Your immediate next action must be the attack; performing any other action instantly spoils the aim.",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "Take a standard action to carefully line up and aim your attack at a specific target.",
                    "Grants a +5 circumstance bonus on your attack check for close attacks, or ranged attacks at close range.",
                    "Grants a +2 circumstance bonus for ranged attacks from greater distances.",
                    "You are Vulnerable while aiming. Maintaining aim on subsequent turns requires a free action.",
                    "Your very next action must be to execute the attack; performing any other action spoils your aim."
                ]
            },
            {
                title: "Recover",
                subtitle: "Remove damage/fatigue + +2 defense (1/conflict)",
                icon: "recover",
                type: "Standard",
                requirement: "Strictly limited to <strong>ONCE per conflict</strong>! Consumes your entire turn (both Standard action and Move action).",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Take your entire turn to catch your breath, brace yourself, and bounce back.",
                    "Removes your highest degree of damage or removes a level of Fatigue.",
                    "Alternately: Make an immediate additional resistance check against an ongoing effect (in addition to your normal end-of-turn check).",
                    "Grants a +2 circumstance bonus to your active defenses (Dodge and Parry) until the start of your next turn.",
                    "Can only be used ONCE per conflict!"
                ]
            }
        ]
    },
    {
        id: "free",
        title: "Free Action",
        limit: "Reasonable amount / turn",
        subtitle: "Minor actions requiring little to no time, performed without impeding standard or move actions.",
        color: "#10b981", // Emerald / Mint Green
        items: [
            {
                title: "Drop Item",
                subtitle: "Release object from hand",
                icon: "drop",
                type: "Free",
                reference: "Hero's Handbook, p. 248",
                bullets: [
                    "Drop an item you are holding into your space or immediately adjacent.",
                    "Does not use any movement or standard actions.",
                    "To throw an item accurately, use an Attack action."
                ]
            },
            {
                title: "Drop Prone",
                subtitle: "Drop to ground (+5 vs range)",
                icon: "prone",
                type: "Free",
                reference: "Hero's Handbook, p. 248",
                bullets: [
                    "Drop flat onto the ground as a free action.",
                    "Grants +5 cover bonus to Dodge against ranged attacks from more than 5 meters away.",
                    "Imposes a -5 penalty against close attacks and makes your melee attacks -5."
                ]
            },
            {
                title: "Speak / Communicate",
                subtitle: "Short phrase or shout",
                icon: "speak",
                type: "Free",
                reference: "Hero's Handbook, p. 248",
                bullets: [
                    "Deliver a short sentence, command, or shout to allies during combat.",
                    "Lengthier monologues or complex negotiations may take a standard action or GM discretion."
                ]
            },
            {
                title: "Cease / Maintain Effect",
                subtitle: "Turn off sustained power",
                icon: "cease",
                type: "Free",
                reference: "Hero's Handbook, p. 248",
                bullets: [
                    "Cease any sustained or continuous power you have active at any time.",
                    "Maintaining a sustained power takes a free action once each round."
                ]
            }
        ]
    },
    {
        id: "reaction",
        title: "Reaction",
        limit: "As triggers occur",
        subtitle: "Instant actions taken in response to another action or environmental trigger, even outside your turn.",
        color: "#06b6d4", // Electric Cyan
        items: [
            {
                title: "Countering",
                subtitle: "Oppose a power with an opposite",
                icon: "counter",
                type: "Reaction",
                requirement: "Requires a <strong>Readied Action</strong>, OR spending <strong>1 Hero Point</strong>, OR using <strong>Extra Effort</strong> (causes Fatigue) to counter as an immediate reaction. Countering power must have an opposing or nullifying descriptor.",
                reference: "Hero's Handbook, p. 211",
                bullets: [
                    "Use a power to nullify an incoming power with opposing descriptor (e.g. Cold counters Fire, Water counters Electricity).",
                    "Requires a readied action, or a Hero Point / Extra Effort to counter instantly as a reaction.",
                    "Opposed check: Power rank vs. incoming power rank. Highest check wins."
                ]
            },
            {
                title: "Triggered Power",
                subtitle: "Power primed with condition",
                icon: "triggered",
                type: "Reaction",
                requirement: "Power must possess the <strong>Triggered extra modifier</strong> (+1 flat point/rank) and the predefined trigger condition must be met.",
                reference: "Hero's Handbook, p. 195",
                bullets: [
                    "Powers bought with the Triggered modifier go off automatically when the defined trigger occurs.",
                    "Examples: Minefield traps, reactive force fields, contingency teleports."
                ]
            },
            {
                title: "Deflect / Active Reaction",
                subtitle: "Deflect incoming attacks for allies",
                icon: "deflect",
                type: "Reaction",
                requirement: "Character must possess the <strong>Deflect power effect</strong>. Protected ally must be within range and line of sight.",
                reference: "Hero's Handbook, p. 157",
                bullets: [
                    "Use the Deflect power to protect yourself or an ally within range against ranged attacks.",
                    "Roll d20 + Deflect rank (treat 1-10 as 10) to determine the effective defense against the attack."
                ]
            }
        ]
    },
    {
        id: "maneuvers",
        title: "Combat Maneuvers",
        limit: "Apply to attacks",
        subtitle: "Tactical adjustments to balance offense, defense, accuracy, and sheer superhuman power.",
        color: "#8b5cf6", // Royal Amethyst
        items: [
            {
                title: "Accurate Attack",
                subtitle: "Trade Effect DC for Attack (+1 to +5)",
                icon: "accurate",
                type: "Maneuver",
                requirement: "Must be declared before rolling the attack check. By default, limited to a +/-2 trade-off; requires the <strong>Accurate Attack advantage</strong> to trade off up to +/-5. Effect DC cannot be reduced below 0.",
                reference: "Hero's Handbook, p. 249",
                bullets: [
                    "Trade up to -5 on Effect rank/DC for up to +5 on your Attack check.",
                    "Must choose the modifier before rolling the attack check.",
                    "Cannot increase your attack bonus beyond power level limits unless you possess the Accurate Attack advantage."
                ]
            },
            {
                title: "All-Out Attack",
                subtitle: "Trade Active Defense for Attack (+1 to +5)",
                icon: "all-out",
                type: "Maneuver",
                requirement: "Must be declared before rolling the attack check. By default, limited to a +/-2 trade-off; requires the <strong>All-Out Attack advantage</strong> to trade off up to +/-5. Active defenses cannot be reduced below 0.",
                reference: "Hero's Handbook, p. 249",
                bullets: [
                    "Trade up to -5 on Dodge & Parry active defenses for up to +5 on your Attack check.",
                    "Penalty lasts until the start of your next turn.",
                    "Requires the All-Out Attack advantage to exceed the default trade-off limits."
                ]
            },
            {
                title: "Defensive Attack",
                subtitle: "Trade Attack for Active Defense (+1 to +5)",
                icon: "defensive",
                type: "Maneuver",
                requirement: "Must make an attack check that allows a resistance check. By default, limited to a +/-2 trade-off; requires the <strong>Defensive Attack advantage</strong> to trade off up to +/-5. Attack bonus cannot be reduced below 0.",
                reference: "Hero's Handbook, p. 249",
                bullets: [
                    "Trade up to -5 on your Attack check for up to +5 bonus to Dodge & Parry active defenses.",
                    "Bonus lasts until the start of your next turn.",
                    "Requires the Defensive Attack advantage to exceed default limits."
                ]
            },
            {
                title: "Power Attack",
                subtitle: "Trade Attack for Effect DC (+1 to +5)",
                icon: "power-attack",
                type: "Maneuver",
                requirement: "Must be declared before rolling the attack check. By default, limited to a +/-2 trade-off; requires the <strong>Power Attack advantage</strong> to trade off up to +/-5. Attack bonus cannot be reduced below 0.",
                reference: "Hero's Handbook, p. 250",
                bullets: [
                    "Trade up to -5 on your Attack check for up to +5 bonus to the Effect rank / Toughness DC.",
                    "The ultimate high-damage maneuver against slow, heavily armored opponents.",
                    "Requires the Power Attack advantage to exceed default limits."
                ]
            },
            {
                title: "Slam Attack",
                subtitle: "Charge slam using speed rank",
                icon: "slam",
                type: "Maneuver",
                requirement: "Requires a <strong>Charge</strong> action moving full speed in a straight line. Attacker must make a resistance check against half the damage inflicted (Damage rank -1) or own momentum, unless immune to slam recoil.",
                reference: "Hero's Handbook, p. 250",
                bullets: [
                    "Fly or run full speed into a target to deliver a devastating slam attack.",
                    "Damage rank = Speed rank (or your Strength rank +1, whichever is higher, up to PL caps).",
                    "You also suffer a resistance check against the target's Toughness -1 or your own momentum!"
                ]
            },
            {
                title: "Surprise Attack",
                subtitle: "Attack while target is unaware",
                icon: "surprise",
                type: "Maneuver",
                requirement: "Target must be unaware of your presence or caught during a surprise round before they have acted. Target cannot use active defenses unless they possess the <strong>Uncanny Dodge advantage</strong>.",
                reference: "Hero's Handbook, p. 250",
                bullets: [
                    "Attacking a target who cannot perceive you or is caught completely off-guard.",
                    "The target is Vulnerable (halves active defenses) and suffers a -5 circumstance penalty.",
                    "Cannot use active defenses against surprise unless they have Uncanny Dodge."
                ]
            },
            {
                title: "Team Attack",
                subtitle: "Coordinated assault (+2 or +5 DC)",
                icon: "team",
                type: "Maneuver",
                requirement: "All participating attackers must delay to the slowest attacker's initiative. Attacks must share comparable effect descriptors and resistance types, and all attacks must be within 5 ranks of each other.",
                reference: "Hero's Handbook, p. 250",
                bullets: [
                    "Multiple heroes attack the same target in the same round with similar attacks (within 5 ranks).",
                    "Primary attacker rolls attack check. Secondary allies roll attack checks against DC 10.",
                    "1 success: +2 to primary attacker's effect DC. 3+ successes: +5 to effect DC."
                ]
            },
            {
                title: "Demoralize",
                subtitle: "Intimidation vs. Insight/Will -> Impaired/Disabled",
                icon: "demoralize",
                type: "Maneuver",
                requirement: "Standard action using the <strong>Intimidation skill</strong> vs. DC 10 + target's higher of Insight or Will. Circumstance penalty lasts until end of attacker's next round. Can cause Daze with <strong>Daze (Intimidation)</strong> or <strong>Startle advantage</strong>.",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Use Intimidation as a standard action to psychologically shatter a foe's fighting confidence.",
                    "Roll d20 + Intimidation opposed by target's Insight check or Will defense (whichever is higher).",
                    "Success: Target is Impaired (-2 circumstance penalty on all checks) until the end of your next round.",
                    "Four or more degrees of success (beat by 15+): Target is Disabled (-5 circumstance penalty on all checks) until the end of your next round."
                ]
            },
            {
                title: "Feint",
                subtitle: "Deception vs. Insight/Deception -> Vulnerable",
                icon: "feint",
                type: "Maneuver",
                requirement: "Standard action using the <strong>Deception skill</strong> vs. DC 10 + target's higher of Deception or Insight. Target is Vulnerable against your next attack until end of your next turn. Can use Acrobatics with <strong>Agile Feint advantage</strong>, or share benefit with ally via <strong>Set-up advantage</strong>.",
                reference: "Hero's Handbook, p. 247",
                bullets: [
                    "Use Deception as a standard action to mislead or fake out an opponent in melee or ranged combat.",
                    "Roll d20 + Deception opposed by target's Deception check or Insight defense (whichever is higher).",
                    "Success: Target becomes Vulnerable (active defenses halved) against your very next attack until the end of your next round."
                ]
            },
            {
                title: "Finishing Attack",
                subtitle: "Lethal strike vs. defenseless target",
                icon: "finishing-attack",
                type: "Maneuver",
                requirement: "Target must have the <strong>Defenseless condition</strong> and be within close combat range. A lethal Coup de Grace requires explicit declaration of intent to kill prior to the attack.",
                reference: "Hero's Handbook, p. 248",
                bullets: [
                    "Execute a close-range strike against a Defenseless target.",
                    "Option A (Routine Check): Automatically hits with no attack roll needed since target active defense is 0.",
                    "Option B (Critical Roll): Make a normal attack check against DC 10. If successful, it is an automatic Critical Hit (+5 to Effect DC).",
                    "Lethal Coup de Grace: If you strike with intent to kill and the target fails their resistance check by 3 or more degrees, the target dies immediately!"
                ]
            }
        ]
    },
    {
        id: "tactics",
        title: "Tactical Modifiers",
        limit: "Situational Modifiers",
        subtitle: "Cover, concealment, minion rules, and combat parameters governing superhero encounters.",
        color: "#14b8a6", // Bright Teal
        items: [
            {
                title: "Cover (Partial & Total)",
                subtitle: "-2 or -5 penalty; +5 Dodge vs. Area",
                icon: "cover",
                type: "Modifier",
                reference: "Hero's Handbook, p. 243",
                bullets: [
                    "Partial Cover (~50% obscured behind corner, low wall, pillar): Attacker suffers a -2 circumstance penalty to attack checks.",
                    "Total Cover (~75%+ obscured behind arrow slit, bunker): Attacker suffers a -5 circumstance penalty. Characters fully behind cover cannot be directly targeted.",
                    "Cover provides an equivalent circumstance bonus (+2 or +5) to Dodge resistance checks against Area attacks originating on the far side of cover."
                ]
            },
            {
                title: "Concealment (Partial & Total)",
                subtitle: "-2 or -5 penalty to attack; visual senses",
                icon: "concealment",
                type: "Modifier",
                reference: "Hero's Handbook, p. 243",
                bullets: [
                    "Obstructions that make a target harder to perceive visually (fog, darkness, heavy foliage, smoke).",
                    "Partial Concealment: -2 circumstance penalty on attack checks against the target.",
                    "Total Concealment: -5 circumstance penalty on attack checks, provided the attacker knows or guesses the correct area/square. DC 10 flat check required to target."
                ]
            },
            {
                title: "Minion Rules",
                subtitle: "Routine attacks, no crits, worst degree",
                icon: "minions",
                type: "Modifier",
                requirement: "Target must be designated by the GM as a minion (ordinary henchman/fodder, not a hero or master villain). Non-minions cannot be subjected to auto-incapacitation on failed resistance checks.",
                reference: "Hero's Handbook, p. 245",
                bullets: [
                    "Minions cannot score critical hits against non-minion heroes or major villains.",
                    "Heroes can make attack checks against minions as Routine Checks (take 10 automatically).",
                    "If a minion fails any resistance check, they immediately suffer the worst possible degree of the effect (e.g. failing a Toughness check means instant Incapacitation).",
                    "The Takedown advantage allows heroes to sweep through multiple adjacent minions in a single turn."
                ]
            },
            {
                title: "Range Bands & Penalties",
                subtitle: "Short (0) / Medium (-2) / Long (-5)",
                icon: "range-bands",
                type: "Modifier",
                reference: "Hero's Handbook, p. 242",
                bullets: [
                    "Short Range: Up to Effect Rank x 25 feet (no attack penalty).",
                    "Medium Range: Up to Effect Rank x 50 feet (-2 circumstance penalty to attack).",
                    "Long Range: Up to Effect Rank x 100 feet (-5 circumstance penalty to attack).",
                    "Beyond Long Range: Attack cannot reach the target.",
                    "Perception Range: Automatically hits target you can accurately perceive; no attack roll, no range penalties, no critical hits."
                ]
            },
            {
                title: "Delay Turn",
                subtitle: "Postpone action in initiative order",
                icon: "delay",
                type: "Modifier",
                requirement: "Must be declared before taking ANY action on your turn. Cannot delay if incapacitated, stunned, or if you have already acted during the round.",
                reference: "Hero's Handbook, p. 246",
                bullets: [
                    "You choose to take your entire turn later in the initiative order.",
                    "You cannot delay if you have already taken an action on your turn or are incapacitated.",
                    "At any point after another character acts, you can jump in and take your full turn.",
                    "Your initiative order permanently changes to the new position where you acted.",
                    "Harmful effects lasting until end of turn linger until you actually act."
                ]
            }
        ]
    },
    {
        id: "basic-conditions",
        title: "Basic Conditions",
        limit: "Individual Status",
        subtitle: "Single-modifier game conditions that serve as fundamental building blocks for powers and afflictions.",
        color: "#f43f5e", // Rose / Alert Coral
        items: [
            {
                title: "Compelled",
                subtitle: "Limited action chosen by controller",
                icon: "compelled",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "Compelled characters are directed by an outside force, but may take limited actions.",
                    "Limited to free actions and a single standard action per turn, chosen by the controller.",
                    "Controlled supersedes Compelled."
                ]
            },
            {
                title: "Controlled",
                subtitle: "No free will; all actions dictated by controller",
                icon: "controlled",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "A controlled character has no free will.",
                    "Controller dictates all of your actions, movements, and powers as if you were an extension of their will.",
                    "Controlled supersedes Compelled."
                ]
            },
            {
                title: "Dazed",
                subtitle: "Limited to free + 1 standard/move action",
                icon: "dazed",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "You can take only a single standard or move action each turn (plus free actions).",
                    "You cannot take both a standard action and a move action in the same round.",
                    "Common 2nd-degree damage and affliction result. Stunned supersedes Dazed."
                ]
            },
            {
                title: "Debilitated",
                subtitle: "One or more ability ranks reduced below -5",
                icon: "debilitated",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "One or more of your ability ranks is reduced below -5.",
                    "Debilitated Strength: Incapable of moving limbs or applying physical force.",
                    "Debilitated Stamina: You are Dying.",
                    "Debilitated Agility or Fighting: You become Immobile and Defenseless.",
                    "Debilitated Intellect, Awareness, or Presence: You become Unaware, catatonic, or in a vegetative state.",
                    "Debilitated supersedes Weakened and Disabled."
                ]
            },
            {
                title: "Defenseless",
                subtitle: "Active defense = 0; vulnerable to Crits",
                icon: "defenseless",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "Your active defense bonuses (Dodge and Parry) are 0.",
                    "Attackers can make attack checks against you as routine checks (automatic hit with attack bonus +0 or more).",
                    "Attacks against a defenseless target can be automatic Critical Hits (+5 to effect DC) or Coup de Grace."
                ]
            },
            {
                title: "Disabled",
                subtitle: "-5 penalty on all checks",
                icon: "disabled",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "You suffer a -5 circumstance penalty on all checks (attack checks, defense checks, and skill checks).",
                    "Common 2nd-degree Affliction result.",
                    "Disabled supersedes Impaired. Debilitated supersedes Disabled."
                ]
            },
            {
                title: "Fatigued",
                subtitle: "Hindered (-1 speed rank)",
                icon: "fatigued",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "Fatigued characters are Hindered (movement speed rank is reduced by 1, halving distance).",
                    "Result of Extra Effort, environmental exposure, or powers.",
                    "Recovers after 1 hour of rest, or immediately with a Hero Point."
                ]
            },
            {
                title: "Hindered",
                subtitle: "Speed halved (-1 speed rank)",
                icon: "hindered",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "Your movement speed rank is reduced by 1 (halves distance moved).",
                    "If your base speed rank is 0 or less, you can move only half distance using a standard action.",
                    "Immobile supersedes Hindered."
                ]
            },
            {
                title: "Immobile",
                subtitle: "Speed rank 0; cannot move from current spot",
                icon: "immobile",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "Your movement speed rank is 0, and you cannot move from your current space.",
                    "You can still take actions that do not require physical movement from your space.",
                    "Immobile supersedes Hindered."
                ]
            },
            {
                title: "Impaired",
                subtitle: "-2 penalty on all checks",
                icon: "impaired",
                type: "Basic",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "You suffer a -2 circumstance penalty on all checks (attack checks, defense checks, and skill checks).",
                    "Common 1st-degree Affliction result.",
                    "Disabled supersedes Impaired."
                ]
            },
            {
                title: "Stunned",
                subtitle: "Cannot take any actions",
                icon: "stunned",
                type: "Basic",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "A stunned character cannot take ANY actions, including free actions!",
                    "Stunned supersedes Dazed.",
                    "Common second-degree Affliction result and component of surprise or incapacitation."
                ]
            },
            {
                title: "Transformed",
                subtitle: "Traits or physical form altered",
                icon: "transformed",
                type: "Basic",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "Some or all of the character's traits are altered by an outside agency (e.g. turned into a stone statue, an animal, or powers removed).",
                    "Character point total cannot increase, but can effectively decrease for the duration.",
                    "Reverts when the continuous or sustained power ends, or as dictated by the counter-effect."
                ]
            },
            {
                title: "Unaware",
                subtitle: "Cannot perceive surroundings; opponents have full concealment",
                icon: "unaware",
                type: "Basic",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "Completely unaware of surroundings; unable to make interaction or Perception checks.",
                    "Subjects have total concealment from all of the character's unaware senses.",
                    "Can apply to specific senses (visually unaware, tactilely unaware/numb, etc.)."
                ]
            },
            {
                title: "Vulnerable",
                subtitle: "Active defenses halved",
                icon: "vulnerable",
                type: "Basic",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "Your Dodge and Parry defense bonuses are halved (round up final value).",
                    "Common effect of being caught off-guard, surprised, or grappled.",
                    "Defenseless supersedes Vulnerable."
                ]
            },
            {
                title: "Weakened",
                subtitle: "Lost trait ranks or power points",
                icon: "weakened",
                type: "Basic",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "You have temporarily lost character points or ranks in a specific ability, defense, or power.",
                    "Ranks recover at a rate of 1 point per round (or per minute out of combat) until fully restored.",
                    "Debilitated supersedes Weakened."
                ]
            }
        ]
    },
    {
        id: "combined-conditions",
        title: "Combined Conditions",
        limit: "Composite Status",
        subtitle: "Sets of basic conditions bundled under a common descriptor. Resolving or superseding one part affects only that component.",
        color: "#e11d48", // Crimson Rose
        items: [
            {
                title: "Asleep",
                subtitle: "Defenseless, Stunned, and Unaware",
                icon: "asleep",
                type: "Combined",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "While asleep, the character is Defenseless, Stunned, and Unaware.",
                    "A hearing Perception check with 3+ degrees of success wakes the character.",
                    "Any sudden physical movement (shaking) or any effect requiring a resistance check (taking damage) immediately wakes the character."
                ]
            },
            {
                title: "Blind",
                subtitle: "Hindered, Visually Unaware, Vulnerable",
                icon: "blind",
                type: "Combined",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "The character cannot see. Everything effectively has full visual concealment from them.",
                    "The character is Hindered (half speed), visually Unaware, and Vulnerable (active defenses halved).",
                    "-5 circumstance penalty on checks relying on vision; visual skill checks automatically fail."
                ]
            },
            {
                title: "Bound",
                subtitle: "Defenseless, Immobile, and Impaired",
                icon: "restrained",
                type: "Combined",
                requirement: "Result of a Grab check with 2+ degrees of success, or being physically secured with ropes/cables. Escaping requires an Athletics, Acrobatics, or Sleight of Hand check vs. the anchor/grabber's DC.",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "A bound character is Defenseless (active defenses 0), Immobile (speed 0), and Impaired (-2 on checks).",
                    "Result of a Grab check with 2 or more degrees of success, or being tied up with ropes/cables.",
                    "Escape check: Athletics, Acrobatics, or Sleight of Hand check against grabber's Strength or device rank."
                ]
            },
            {
                title: "Deaf",
                subtitle: "Auditory Unaware; total auditory concealment",
                icon: "deaf",
                type: "Combined",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "The character cannot hear anything. All creatures and environmental sounds have total auditory concealment.",
                    "Auditory Perception checks automatically fail. May allow opponents to make surprise attacks.",
                    "Communication with others is limited to sign language, telepathy, or lip-reading."
                ]
            },
            {
                title: "Dying",
                subtitle: "Incapacitated & near death (Fort DC 15)",
                icon: "dying",
                type: "Combined",
                requirement: "Triggered when an Incapacitated character suffers further damage, or fails terminal suffocation/toxin checks. Requires rolling Fortitude DC 15 each round (failure by 3+ degrees causes death).",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "A dying character is Incapacitated (defenseless, stunned, and unaware) and near death.",
                    "Must make a Fortitude check (DC 15) each round: Success = nothing happens; 2 degrees of success = character stabilizes, removing this condition.",
                    "Three or more cumulative degrees of failure = character dies!",
                    "Another character can stabilize a dying hero with a Treatment check (DC 15) or a Healing effect."
                ]
            },
            {
                title: "Entranced",
                subtitle: "Stunned, fascinated by an effect",
                icon: "entranced",
                type: "Combined",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "An entranced character is Stunned, taking no actions other than paying rapt attention to the entrancing effect.",
                    "Any obvious danger or threat automatically breaks the trance.",
                    "An ally can shake the character free with an interaction skill check (DC 10 + effect rank)."
                ]
            },
            {
                title: "Exhausted",
                subtitle: "Hindered and Impaired (-2 all checks)",
                icon: "exhausted",
                type: "Combined",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "Exhausted characters are near collapse: both Hindered (half speed) and Impaired (-2 circumstance penalty on checks).",
                    "Suffering fatigue while already fatigued results in the Exhausted condition.",
                    "Characters recover from exhausted after an hour of rest in comfortable surroundings."
                ]
            },
            {
                title: "Incapacitated",
                subtitle: "Defenseless, Stunned, and Unaware (Prone)",
                icon: "incapacitated",
                type: "Combined",
                reference: "Hero's Handbook, p. 257",
                bullets: [
                    "The character is Defenseless, Stunned, and Unaware (typically unconscious).",
                    "Generally also falls Prone, unless held upright by an outside force.",
                    "Cannot take any actions. Senses are inactive. Further damage while incapacitated shifts condition to Dying."
                ]
            },
            {
                title: "Paralyzed",
                subtitle: "Defenseless & Immobile, mental actions allowed",
                icon: "paralyzed",
                type: "Combined",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "A paralyzed character is Defenseless, Immobile, and physically Stunned.",
                    "Frozen in place and cannot move their body, but remains aware of their surroundings.",
                    "Can still take purely mental actions (mental communication, purely mental powers with no somatic gestures)."
                ]
            },
            {
                title: "Prone",
                subtitle: "Lying flat; +5 vs ranged, -5 vs melee",
                icon: "prone",
                type: "Combined",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "Prone characters are Hindered (must crawl at Speed -1).",
                    "+5 circumstance bonus to Dodge defense against ranged attacks from 5+ meters away.",
                    "-5 circumstance penalty to Dodge and Parry against close combat attacks.",
                    "-5 penalty on your own close attack checks. Standing up is a move action."
                ]
            },
            {
                title: "Restrained",
                subtitle: "Hindered and Vulnerable (or Immobile)",
                icon: "restrained",
                type: "Combined",
                requirement: "Result of a Grab check with 1 degree of success, or being held by an opponent/binding device without complete immobilization.",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "A restrained character is Hindered (half speed) and Vulnerable (active defenses halved).",
                    "If the restraints are anchored to an immobile object or held by another character, the character is Immobile.",
                    "Result of a 1-degree success on a Grab check or grappling powers."
                ]
            },
            {
                title: "Staggered",
                subtitle: "Dazed and Hindered (1 action / turn)",
                icon: "staggered",
                type: "Combined",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "A staggered character is Dazed (limited to free actions and 1 standard or move action) and Hindered (half speed).",
                    "Critical: If you suffer another Staggered condition from damage while already Staggered, you become Incapacitated!"
                ]
            },
            {
                title: "Surprised",
                subtitle: "Stunned and Vulnerable (Surprise Round)",
                icon: "surprised",
                type: "Combined",
                reference: "Hero's Handbook, p. 258",
                bullets: [
                    "A surprised character is Stunned (cannot take any actions) and Vulnerable (active defenses halved).",
                    "Caught completely off-guard in the surprise round or by an unseen ambusher.",
                    "Condition ends at the start of normal combat rounds."
                ]
            }
        ]
    },
    {
        id: "damage",
        title: "Damage & Toughness Checks",
        limit: "Resistance DC = 15 + Damage rank",
        subtitle: "M&M 3e uses a resistance-based damage system without hit points.",
        color: "#b5179e", // Neon Magenta / Plum
        items: [
            {
                title: "Toughness Check",
                subtitle: "d20 + Toughness vs. DC 15 + Damage",
                icon: "toughness",
                type: "Resistance",
                reference: "Hero's Handbook, p. 244",
                bullets: [
                    "Whenever you are hit by a damaging attack, roll: d20 + Toughness bonus.",
                    "Target DC = 15 + Damage Rank (e.g. against Rank 10 attack, DC is 25).",
                    "Success: No damage suffered!"
                ]
            },
            {
                title: "1st Degree: Bruised",
                subtitle: "Failure by 1-5: -1 to subsequent Toughness",
                icon: "bruised",
                type: "Damage",
                reference: "Hero's Handbook, p. 244",
                bullets: [
                    "The target suffers a cumulative -1 penalty on all future Toughness resistance checks.",
                    "Bruises accumulate over the course of combat until healed or recovered."
                ]
            },
            {
                title: "2nd Degree: Dazed & Bruised",
                subtitle: "Failure by 6-10: Dazed 1 round + -1 penalty",
                icon: "dazed",
                type: "Damage",
                reference: "Hero's Handbook, p. 244",
                bullets: [
                    "The target is Dazed until the end of their next turn (can take only 1 standard or move action).",
                    "Target also gains an additional cumulative -1 penalty to future Toughness checks."
                ]
            },
            {
                title: "3rd Degree: Staggered & Bruised",
                subtitle: "Failure by 11-15: Staggered + -1 penalty",
                icon: "staggered",
                type: "Damage",
                reference: "Hero's Handbook, p. 245",
                bullets: [
                    "Target is Staggered (limited to 1 action per turn, vulnerable).",
                    "Target also gains a cumulative -1 Toughness penalty.",
                    "CRITICAL: If the target is ALREADY Staggered and fails by 3rd degree again, they become Incapacitated!"
                ]
            },
            {
                title: "4th Degree: Incapacitated",
                subtitle: "Failure by 16+: Knocked out or incapacitated",
                icon: "incapacitated",
                type: "Damage",
                reference: "Hero's Handbook, p. 245",
                bullets: [
                    "The target is immediately knocked unconscious, incapacitated, or paralyzed.",
                    "Target is Defenseless, Prone, and Stunned.",
                    "If an incapacitated hero suffers further 3rd or 4th degree damage, they become Dying."
                ]
            },
            {
                title: "Critical Hit Options",
                subtitle: "Natural 20: +5 DC, Added, or Alt Effect",
                icon: "reroll",
                type: "Damage",
                requirement: "Requires rolling a <strong>natural 20</strong> on the attack check AND meeting or exceeding the target's active defense score.",
                reference: "Hero's Handbook, p. 241",
                bullets: [
                    "When an attack check scores a critical hit (natural 20), choose ONE of three heroic options:",
                    "1. Increased Effect: +5 bonus to the resistance DC of the attack (or bypasses resistance check entirely vs. minions, auto-incapacitating them).",
                    "2. Added Effect: Adds a secondary effect (Affliction, Weaken, Dazzle) at rank 0 (resisted at base DC 10 or 15).",
                    "3. Alternate Effect: Converts the attack into a power stunt for an alternate effect without causing Fatigue!"
                ]
            },
            {
                title: "Damaging Objects & Structures",
                subtitle: "2 degrees = Broken, 3+ degrees = Destroyed",
                icon: "material-toughness",
                type: "Damage",
                requirement: "If the object is carried, held, or worn by an active opponent, requires a <strong>Smash action</strong> with a -5 attack check penalty against the wielder's Parry defense.",
                reference: "Hero's Handbook, p. 245",
                bullets: [
                    "Inanimate objects are defenseless by default (Routine check or automatic critical hit vs. DC 10).",
                    "Attacking a held or worn object is a Smash action (-5 attack check vs. holder's defense).",
                    "Object rolls Toughness vs. DC 15 + Damage rank.",
                    "Failure by 2 degrees: Object is broken (hole punched through, door cracked).",
                    "Failure by 3+ degrees: Object is completely shattered or destroyed."
                ]
            }
        ]
    },
    {
        id: "heropoints",
        title: "Hero Points",
        limit: "Finite Token Pool",
        subtitle: "Spend Hero Points earned from Complications for guaranteed rerolls, scene edits, and inspiration without physical strain.",
        color: "#eab308",
        items: [
            {
                title: "Reroll",
                subtitle: "Reroll d20 (add +10 if result is 1-10)",
                icon: "reroll",
                type: "Hero Point",
                requirement: "Consumes <strong>1 Hero Point</strong> from your available pool. Must be declared immediately after rolling the d20 before the GM announces the outcome.",
                reference: "Hero's Handbook, p. 20",
                bullets: [
                    "Reroll any d20 check you just made and take the better of the two results.",
                    "Heroic Guarantee: If the second roll is 1 through 10, add +10 to it (giving a result range of 11 to 20)!"
                ]
            },
            {
                title: "Edit Scene",
                subtitle: "Add convenient detail to narrative",
                icon: "edit-scene",
                type: "Hero Point",
                requirement: "Consumes <strong>1 Hero Point</strong>. Subject to GM approval and narrative plausibility.",
                reference: "Hero's Handbook, p. 20",
                bullets: [
                    "Introduce a convenient narrative element, fortuitous coincidence, or plot asset with GM approval.",
                    "Examples: Finding a fire extinguisher nearby, discovering an unlatched air vent, or having a spare passkey."
                ]
            },
            {
                title: "Counter Fatigue",
                subtitle: "Instantly clear Fatigued from Extra Effort",
                icon: "counter-fatigue",
                type: "Hero Point",
                requirement: "Consumes <strong>1 Hero Point</strong>. Eliminates Fatigued resulting from Extra Effort without needing rest.",
                reference: "Hero's Handbook, p. 21",
                bullets: [
                    "Instantly eliminate the Fatigued condition resulting from Extra Effort, allowing continuous exertion.",
                    "Can also be spent to immediately recover from the Dazed or Stunned conditions."
                ]
            },
            {
                title: "Avoid Death",
                subtitle: "Automatically stabilize when dying",
                icon: "avoid-death",
                type: "Hero Point",
                requirement: "Consumes <strong>1 Hero Point</strong>. Must be spent when your character has the Dying condition.",
                reference: "Hero's Handbook, p. 21",
                bullets: [
                    "Spend a Hero Point to automatically stabilize your character when Dying, eliminating the risk of immediate death.",
                    "Your character is still Incapacitated and may require medical treatment, but will not bleed out."
                ]
            },
            {
                title: "Inspiration",
                subtitle: "Receive a clue or flash of insight",
                icon: "inspiration",
                type: "Hero Point",
                requirement: "Consumes <strong>1 Hero Point</strong>. Used when stuck during investigations, mysteries, or complex encounters.",
                reference: "Hero's Handbook, p. 21",
                bullets: [
                    "The GM provides a useful clue, hint, flash of insight, or direction when the heroes are stumped.",
                    "Provides vital investigative breakthrough without spoiling narrative suspense."
                ]
            },
            {
                title: "Heroic Feat",
                subtitle: "Gain temporary Advantage for 1 round",
                icon: "heroic-feat",
                type: "Hero Point",
                requirement: "Consumes <strong>1 Hero Point</strong>. You must meet any prerequisites for the chosen Advantage.",
                reference: "Hero's Handbook, p. 21",
                bullets: [
                    "Temporarily gain the benefits of any combat or skill Advantage your character does not normally have for 1 round.",
                    "Examples: Power Attack, Accurate Attack, Ultimate Effort, or Takedown at a pivotal tactical moment."
                ]
            },
            {
                title: "Instant Recovery",
                subtitle: "Recover highest damage degree or dazed",
                icon: "instant-recovery",
                type: "Hero Point",
                requirement: "Consumes <strong>1 Hero Point</strong>. Can be spent at any time during your turn.",
                reference: "Hero's Handbook, p. 21",
                bullets: [
                    "Immediately remove your highest degree of damage penalty (such as a -1 Toughness check penalty or Dazed).",
                    "If Incapacitated, spend a Hero Point to recover to Dazed instead of being completely out of action."
                ]
            }
        ]
    },
    {
        id: "extra-effort",
        title: "Extra Effort",
        limit: "Costs 1 Fatigue Level",
        subtitle: "Push beyond superhuman limits for extra actions, power stunts, and rank surges at the cost of fatigue on your next turn.",
        color: "#0284c7",
        items: [
            {
                title: "Additional Action",
                subtitle: "Gain an additional standard action",
                icon: "extra-action",
                type: "Extra Effort",
                requirement: "Can only be used on your turn. Imposes the <strong>Fatigued condition</strong> at the start of your next turn (unless cleared with a Hero Point).",
                reference: "Hero's Handbook, p. 19",
                bullets: [
                    "Gain an extra standard action on your turn, allowing two attacks or power activations in a single round!",
                    "You become Fatigued at the start of your next turn (leads to Exhausted if already Fatigued)."
                ]
            },
            {
                title: "Power Stunt",
                subtitle: "Acquire temporary Alternate Effect",
                icon: "power-stunt",
                type: "Extra Effort",
                requirement: "Alternate Effect must fit the power's descriptor and cannot exceed base power point cost. Causes <strong>Fatigued</strong> on your next turn.",
                reference: "Hero's Handbook, p. 19",
                bullets: [
                    "Create a temporary Alternate Effect for one of your existing powers for the duration of the scene.",
                    "Allows creative improvisations (e.g. Flash generating a vortex, Magneto creating an EMP pulse, or Superman flash-freezing).",
                    "Causes the Fatigued condition at the start of your next turn."
                ]
            },
            {
                title: "Power Surge (+1 Rank)",
                subtitle: "Increase power rank by +1 for 1 round",
                icon: "power-surge",
                type: "Extra Effort",
                requirement: "Imposes the <strong>Fatigued condition</strong> at the start of your next turn.",
                reference: "Hero's Handbook, p. 20",
                bullets: [
                    "Temporarily increase the effect rank of any power by +1 for one round.",
                    "For continuous or sustained powers, the +1 rank bonus lasts until the start of your next turn.",
                    "Causes the Fatigued condition at the start of your next turn."
                ]
            },
            {
                title: "Check Bonus (+2 Bonus)",
                subtitle: "Gain +2 circumstance bonus to check",
                icon: "check-bonus",
                type: "Extra Effort",
                requirement: "Must be declared before rolling the check. Imposes the <strong>Fatigued condition</strong> at the start of your next turn.",
                reference: "Hero's Handbook, p. 20",
                bullets: [
                    "Gain a +2 circumstance bonus on any single check (attack roll, skill check, or trait check).",
                    "Does not exceed power level limits.",
                    "Causes the Fatigued condition at the start of your next turn."
                ]
            },
            {
                title: "Resistance Degree (+1 Degree)",
                subtitle: "Improve resistance result by +1 degree",
                icon: "resistance-degree",
                type: "Extra Effort",
                requirement: "Imposes the <strong>Fatigued condition</strong> at the start of your next turn.",
                reference: "Hero's Handbook, p. 20",
                bullets: [
                    "Improve the outcome of a resistance check by one degree of success (turning a failure by 1 degree into a success).",
                    "Crucial for resisting save-or-die afflictions or devastating lethal damage.",
                    "Causes the Fatigued condition at the start of your next turn."
                ]
            },
            {
                title: "Speed Surge (+1 Rank)",
                subtitle: "Increase Speed rank by +1 for 1 round",
                icon: "speed-surge",
                type: "Extra Effort",
                requirement: "Imposes the <strong>Fatigued condition</strong> at the start of your next turn.",
                reference: "Hero's Handbook, p. 20",
                bullets: [
                    "Temporarily increase your movement Speed rank by +1 for a single round of movement.",
                    "Doubles your effective movement distance for that round.",
                    "Causes the Fatigued condition at the start of your next turn."
                ]
            },
            {
                title: "Retry Action",
                subtitle: "Retry check that normally forbids it",
                icon: "retry",
                type: "Extra Effort",
                requirement: "Imposes the <strong>Fatigued condition</strong> at the start of your next turn.",
                reference: "Hero's Handbook, p. 20",
                bullets: [
                    "Attempt a check that normally cannot be retried or requires extended downtime to attempt again.",
                    "Allows a second immediate chance at picking an impenetrable lock, deciphering a code, or disarming a bomb.",
                    "Causes the Fatigued condition at the start of your next turn."
                ]
            }
        ]
    },
    {
        id: "hazards",
        title: "Hazards & Environment",
        limit: "Environmental Threats",
        subtitle: "Natural dangers, suffocation, extreme temperatures, falling, and material toughness.",
        color: "#f97316", // Warm Amber-Orange
        items: [
            {
                title: "Suffocation & Drowning",
                subtitle: "Hold breath: 10 rnds + 2x Sta -> Fort DC 10",
                icon: "suffocation",
                type: "Hazard",
                requirement: "Begins once safe breath duration (10 rounds + 2x Stamina rank) expires. Requires rolling Fortitude DC 10 each round (+1 per prior success). Failure leads directly to Incapacitated and Dying.",
                reference: "Hero's Handbook, p. 237",
                bullets: [
                    "Characters can hold their breath for 10 rounds (1 minute) + twice their Stamina rank.",
                    "After that time, roll Fortitude DC 10 each round (+1 per previous success) to keep holding breath.",
                    "Failure means the character becomes Incapacitated.",
                    "On the very next round after becoming incapacitated, the character becomes Dying and cannot stabilize until air is restored."
                ]
            },
            {
                title: "Falling Damage",
                subtitle: "Damage 4 + 2x distance rank (max 16)",
                icon: "falling",
                type: "Hazard",
                reference: "Hero's Handbook, p. 237",
                bullets: [
                    "A fall inflicts Damage rank equal to 4 + twice the distance rank fallen (capped at maximum rank 16 damage).",
                    "Example: Falling 30 meters (Distance 2) inflicts Damage 8 (4 + 2x2). Falling 150 meters (Distance 4) inflicts Damage 12.",
                    "Acrobatics skill check can reduce falling distance rank.",
                    "Catching a falling hero: Dexterity DC 5 check; subtract your Strength rank from the falling damage for both characters."
                ]
            },
            {
                title: "Extreme Heat & Cold",
                subtitle: "Fort DC 10 (+1/interval) vs. Fatigue",
                icon: "extreme-temp",
                type: "Hazard",
                requirement: "Applies during sustained exposure without Immunity or environmental protection. Requires Fortitude DC 10 (+1 per interval). Progression: Fatigued &rarr; Exhausted &rarr; Incapacitated &rarr; Dying.",
                reference: "Hero's Handbook, p. 236",
                bullets: [
                    "Prolonged exposure wears down heroes. Roll Fortitude DC 10 (+1 per previous check) to resist Fatigue.",
                    "Intervals: 1 hour (hot/cold day), 10 minutes (blazing desert/arctic tundra), 1 minute (volcano/arctic blizzard).",
                    "Failure progression: Fatigued -> Exhausted -> Incapacitated -> Dying.",
                    "Direct extreme contact (blast furnace, liquid nitrogen) deals direct Damage each round."
                ]
            },
            {
                title: "Material Toughness",
                subtitle: "Paper (0) to Titanium (15) & Super-alloys (20+)",
                icon: "material-toughness",
                type: "Hazard",
                reference: "Hero's Handbook, p. 245",
                bullets: [
                    "Base Toughness for 1-inch thickness: Paper/Soil (0), Glass/Ice/Rope (1), Wood (3), Stone (5), Iron (7), Reinforced Concrete (8), Steel (9), Titanium (15), Super-alloys (20+).",
                    "Each doubling of thickness adds +1 to Toughness rank (+1 per x2 thickness).",
                    "Devices have Toughness equal to total points divided by 5 (minimum 1)."
                ]
            }
        ]
    },
    {
        id: "equipment",
        title: "Equipment & Gear",
        limit: "1 PP = 5 Equipment Points",
        subtitle: "Mundane technology, ranged weapon distances, throwing calculations, weapon qualities, and maintenance.",
        color: "#6366f1", // Indigo Accent
        items: [
            {
                title: "Equipment vs. Devices",
                subtitle: "Mundane technology vs. Removable powers",
                icon: "device-vs-equip",
                type: "Rule",
                reference: "Hero's Handbook, p. 206",
                bullets: [
                    "Equipment covers mundane technology commonly available in the setting (phones, body armor, handguns, sports cars). Purchased with the Equipment advantage at 1 PP = 5 Equipment Points (EP).",
                    "Devices are superhero-grade powers with the Removable or Easily Removable flaw. Purchased with regular Character Points and considered integral traits of the character.",
                    "Key difference: Equipment can be lost, confiscated, destroyed, or run out of ammo with no Victory Point award (treated as ordinary narrative complications). Lost devices can always be replaced or grant Victory Points when temporarily taken."
                ]
            },
            {
                title: "Ranged Attack Ranges",
                subtitle: "Short (Rank x 25 ft) / Medium (-2) / Long (-5)",
                icon: "ranged-range",
                type: "Formula",
                reference: "Hero's Handbook, p. 240",
                bullets: [
                    "Short Range: Up to Effect Rank x 25 feet (Imperial) or Rank x 7.5 meters (Metric). No circumstance penalty on attack checks.",
                    "Medium Range: Up to Effect Rank x 50 feet (Imperial) or Rank x 15 meters (Metric). Imposes a -2 circumstance penalty on attack checks.",
                    "Long Range: Up to Effect Rank x 100 feet (Imperial) or Rank x 30 meters (Metric). Imposes a -5 circumstance penalty on attack checks.",
                    "Beyond Long Range: Target is out of range and cannot be attacked. Extended Range doubles these bands per rank; Diminished Range reduces them."
                ]
            },
            {
                title: "Throwing Distance",
                subtitle: "Distance Rank = Strength Rank - Mass Rank",
                icon: "throwing-range",
                type: "Formula",
                reference: "Hero's Handbook, p. 192, 240",
                bullets: [
                    "Formula: Throwing Distance Rank = Strength Rank - Mass Rank of object or weapon.",
                    "Example: A hero with Strength 3 throwing a javelin or grenade (Mass -2) achieves Distance Rank 5 (900 ft / 250 m).",
                    "Thrown weapons are Strength-based, adding wielder Strength rank to Damage rank.",
                    "Thrown weapons use the calculated Distance Rank as maximum range: Short Range is up to Distance Rank - 2, Medium Range is up to Distance Rank - 1 (-2 penalty), Long Range is up to Distance Rank (-5 penalty)."
                ]
            },
            {
                title: "Strength-Based Damage",
                subtitle: "Add Strength rank to weapon Damage rank",
                icon: "equipment",
                type: "Rule",
                reference: "Hero's Handbook, p. 209",
                bullets: [
                    "Melee weapons and thrown weapons inflict Strength-based Damage, adding the wielder's Strength rank to the weapon's base Damage rank.",
                    "Cost rule for modified weapons: If a Strength-based weapon has modifiers making cost > 1 pt/rank (such as Penetrating or Area), divide wielder Strength by the cost per rank (round down) before adding.",
                    "Flat modifiers (such as Dangerous, Subtle, or Reach) apply their normal ranks to the total weapon attack without dividing Strength.",
                    "Damage bonus remains strictly subject to the campaign Power Level limit (Attack bonus + Damage rank cannot exceed PL x 2)."
                ]
            },
            {
                title: "Equipment Points (EP)",
                subtitle: "1 Power Point = 5 Equipment Points",
                icon: "equip-points",
                type: "Economy",
                reference: "Hero's Handbook, p. 206",
                bullets: [
                    "Each rank in the Equipment advantage grants 5 Equipment Points (EP) to purchase adventuring gear, weapons, armor, tools, vehicles, or headquarters.",
                    "Alternate Equipment: You can create equipment arrays (like a utility belt or weapon locker). The most expensive piece costs full EP, and each alternate item costs only 1 EP (usable one at a time).",
                    "Characters do not pay EP for everyday non-adventuring personal items like ordinary clothes, personal phones, or home appliances unless they provide mechanical adventuring advantages."
                ]
            },
            {
                title: "Damaging & Repairing Gear",
                subtitle: "Toughness checks and Technology repairs",
                icon: "damage-equip",
                type: "Rule",
                reference: "Hero's Handbook, p. 208",
                bullets: [
                    "Equipment has Toughness based on its materials and construction. It can be targeted and attacked directly with the Smash maneuver.",
                    "When equipment fails a Toughness check, it loses 1 Feature or suffers a -1 circumstance penalty on checks involving it per degree of failure.",
                    "Repairing damaged equipment requires a Technology skill check (DC 10 + item point cost) and access to tools or workshop.",
                    "Jury-rigged emergency repairs temporarily restore equipment to working condition in the field as a routine check, but with a -5 penalty if rushed."
                ]
            },
            {
                title: "Weapon Qualities",
                subtitle: "Accurate, Dangerous, Reach, Penetrating, etc.",
                icon: "weapon-qualities",
                type: "Traits",
                reference: "Hero's Handbook, p. 210",
                bullets: [
                    "Accurate: +2 bonus to attack checks with the weapon per rank (costs 1 EP/rank, counts toward PL limits).",
                    "Dangerous: Expands critical threat range by 1 per rank (rank 1 = 19-20, rank 2 = 18-20, maximum 4 ranks = 16-20).",
                    "Reach: Extends melee reach distance by +5 feet (+1.5 meters) per rank (costs 1 EP/rank).",
                    "Penetrating: Allows weapon damage to overcome Impervious Toughness of equivalent rank.",
                    "Concealable: Grants +10 circumstance bonus to Sleight of Hand checks to hide the weapon on your person.",
                    "Double: Weapon has two striking ends, allowing damage to be split between two adjacent targets (Split modifier).",
                    "Smashing: Suffer no attack check penalty when using this weapon to make a smash attack against held objects.",
                    "Tripping: Weapon allows trip attacks without check penalties (similar to Improved Trip advantage)."
                ]
            },
            {
                title: "Vehicles & Headquarters",
                subtitle: "Purchased with Equipment Points (EP)",
                icon: "vehicles-hq",
                type: "Rule",
                reference: "Hero's Handbook, p. 212-218",
                bullets: [
                    "Vehicles cost EP based on Size rank, Strength, Speed rank, Defense, Toughness, and added Features or Powers.",
                    "Ground vehicles standard speed: Rank 5 to 6 (60-120 mph / 100-200 km/h). Air vehicles: Speed rank 7+ (250+ mph / 400+ km/h).",
                    "Headquarters cost EP based on Size rank (Diminutive to Colossal: 0-5 EP) and Toughness rank (cost = Toughness - 6 EP, minimum 0).",
                    "Headquarters Features cost 1 EP each: Communications, Computer, Defense System, Dock, Fire Prevention, Gym, Hangar, Holding Cells, Infirmary, Laboratory, Library, Living Space, Power System, Security System, Workshop."
                ]
            }
        ]
    },
    {
        id: "ranks",
        title: "Measurements Table (Ranks)",
        limit: "Doubles each +1 rank",
        subtitles: {
            metric: "The universal benchmark of M&M 3e: Each +1 rank doubles the value. Standard benchmark: Rank 0 = 6 seconds / 9 meters / 25 kg / 120 liters.",
            imperial: "The universal benchmark of M&M 3e: Each +1 rank doubles the value. Standard benchmark: Rank 0 = 6 seconds / 30 feet / 50 lbs / 1 cft."
        },
        subtitle: "The universal benchmark of M&M 3e: Each +1 rank doubles the value. Standard benchmark: Rank 0 = 6 seconds / 9 meters / 25 kg / 120 liters.",
        color: "#3b82f6", // Electric Cobalt Blue
        type: "table",
        formulas: [
            { label: "Distance Traveled", formula: "Distance Rank = Speed Rank + Time Rank" },
            { label: "Throwing Distance", formula: "Throw Distance = Strength Rank - Mass Rank" },
            { label: "Time Required", formula: "Time Rank = Distance Rank - Speed Rank" }
        ],
        tables: {
            metric: [
                { rank: "-5", time: "1/8 sec", distance: "15 cm", mass: "0.75 kg", volume: "3.5 L" },
                { rank: "-4", time: "1/4 sec", distance: "30 cm", mass: "1.5 kg", volume: "7 L" },
                { rank: "-3", time: "1/2 sec", distance: "1 meter", mass: "3 kg", volume: "15 L" },
                { rank: "-2", time: "1 second", distance: "2 meters", mass: "6 kg", volume: "30 L" },
                { rank: "-1", time: "1.5 seconds", distance: "4.5 meters", mass: "12.5 kg", volume: "60 L" },
                { rank: "0", time: "6 sec (1 round)", distance: "9 meters", mass: "25 kg", volume: "120 L" },
                { rank: "1", time: "12 seconds", distance: "18 meters", mass: "50 kg", volume: "250 L" },
                { rank: "2", time: "24 seconds", distance: "36 meters", mass: "100 kg", volume: "500 L" },
                { rank: "3", time: "1 minute", distance: "75 meters", mass: "200 kg", volume: "1 m³" },
                { rank: "4", time: "2 minutes", distance: "150 meters", mass: "400 kg", volume: "2 m³" },
                { rank: "5", time: "4 minutes", distance: "300 meters", mass: "800 kg", volume: "4 m³" },
                { rank: "6", time: "8 minutes", distance: "600 meters", mass: "1.5 tonnes", volume: "8 m³" },
                { rank: "7", time: "15 minutes", distance: "1 km", mass: "3 tonnes", volume: "15 m³" },
                { rank: "8", time: "30 minutes", distance: "2 km", mass: "6 tonnes", volume: "30 m³" },
                { rank: "9", time: "1 hour", distance: "4 km", mass: "12 tonnes", volume: "60 m³" },
                { rank: "10", time: "2 hours", distance: "8 km", mass: "25 tonnes", volume: "120 m³" },
                { rank: "11", time: "4 hours", distance: "15 km", mass: "50 tonnes", volume: "250 m³" },
                { rank: "12", time: "8 hours", distance: "30 km", mass: "100 tonnes", volume: "500 m³" },
                { rank: "13", time: "16 hours", distance: "60 km", mass: "200 tonnes", volume: "1,000 m³" },
                { rank: "14", time: "1 day", distance: "120 km", mass: "400 tonnes", volume: "2,000 m³" },
                { rank: "15", time: "2 days", distance: "250 km", mass: "800 tonnes", volume: "4,000 m³" },
                { rank: "16", time: "4 days", distance: "500 km", mass: "1,600 tonnes", volume: "8,000 m³" },
                { rank: "17", time: "1 week", distance: "1,000 km", mass: "3,200 tonnes", volume: "15,000 m³" },
                { rank: "18", time: "2 weeks", distance: "2,000 km", mass: "6,000 tonnes", volume: "30,000 m³" },
                { rank: "19", time: "1 month", distance: "4,000 km", mass: "12,500 tonnes", volume: "60,000 m³" },
                { rank: "20", time: "2 months", distance: "8,000 km", mass: "25,000 tonnes", volume: "120,000 m³" },
                { rank: "25", time: "5 years", distance: "250,000 km", mass: "800,000 tonnes", volume: "4 million m³" },
                { rank: "30", time: "150 years", distance: "8 million km", mass: "25 million tonnes", volume: "120 million m³" }
            ],
            imperial: [
                { rank: "-5", time: "1/8 sec", distance: "6 inches", mass: "1.5 lb.", volume: "1/32 cft." },
                { rank: "-4", time: "1/4 sec", distance: "1 foot", mass: "3 lbs.", volume: "1/16 cft." },
                { rank: "-3", time: "1/2 sec", distance: "3 feet", mass: "6 lbs.", volume: "1/8 cft." },
                { rank: "-2", time: "1 second", distance: "6 feet", mass: "12 lbs.", volume: "1/4 cft." },
                { rank: "-1", time: "3 seconds", distance: "15 feet", mass: "25 lbs.", volume: "1/2 cft." },
                { rank: "0", time: "6 sec (1 round)", distance: "30 feet", mass: "50 lbs.", volume: "1 cft." },
                { rank: "1", time: "12 seconds", distance: "60 feet", mass: "100 lbs.", volume: "2 cft." },
                { rank: "2", time: "30 seconds", distance: "120 feet", mass: "200 lbs.", volume: "4 cft." },
                { rank: "3", time: "1 minute", distance: "250 feet", mass: "400 lbs.", volume: "8 cft." },
                { rank: "4", time: "2 minutes", distance: "500 feet", mass: "800 lbs.", volume: "15 cft." },
                { rank: "5", time: "4 minutes", distance: "900 feet", mass: "1,600 lbs.", volume: "30 cft." },
                { rank: "6", time: "8 minutes", distance: "1,800 feet", mass: "3,200 lbs.", volume: "60 cft." },
                { rank: "7", time: "15 minutes", distance: "1/2 mile", mass: "3 tons", volume: "125 cft." },
                { rank: "8", time: "30 minutes", distance: "1 mile", mass: "6 tons", volume: "250 cft." },
                { rank: "9", time: "1 hour", distance: "2 miles", mass: "12 tons", volume: "500 cft." },
                { rank: "10", time: "2 hours", distance: "4 miles", mass: "25 tons", volume: "1,000 cft." },
                { rank: "11", time: "4 hours", distance: "8 miles", mass: "50 tons", volume: "2,000 cft." },
                { rank: "12", time: "8 hours", distance: "16 miles", mass: "100 tons", volume: "4,000 cft." },
                { rank: "13", time: "16 hours", distance: "30 miles", mass: "200 tons", volume: "8,000 cft." },
                { rank: "14", time: "1 day", distance: "60 miles", mass: "400 tons", volume: "15,000 cft." },
                { rank: "15", time: "2 days", distance: "120 miles", mass: "800 tons", volume: "32,000 cft." },
                { rank: "16", time: "4 days", distance: "250 miles", mass: "1,600 tons", volume: "65,000 cft." },
                { rank: "17", time: "1 week", distance: "500 miles", mass: "3.2 ktons", volume: "125,000 cft." },
                { rank: "18", time: "2 weeks", distance: "1,000 miles", mass: "6 ktons", volume: "250,000 cft." },
                { rank: "19", time: "1 month", distance: "2,000 miles", mass: "12 ktons", volume: "500,000 cft." },
                { rank: "20", time: "2 months", distance: "4,000 miles", mass: "25 ktons", volume: "1 million cft." },
                { rank: "25", time: "6 years", distance: "125,000 miles", mass: "800 ktons", volume: "32 million cft." },
                { rank: "30", time: "200 years", distance: "4 million miles", mass: "25,000 ktons", volume: "1 billion cft." }
            ]
        },
        table: [
            { rank: "-5", time: "1/8 sec", distance: "15 cm", mass: "0.75 kg", volume: "3.5 L" },
            { rank: "-4", time: "1/4 sec", distance: "30 cm", mass: "1.5 kg", volume: "7 L" },
            { rank: "-3", time: "1/2 sec", distance: "1 meter", mass: "3 kg", volume: "15 L" },
            { rank: "-2", time: "1 second", distance: "2 meters", mass: "6 kg", volume: "30 L" },
            { rank: "-1", time: "1.5 seconds", distance: "4.5 meters", mass: "12.5 kg", volume: "60 L" },
            { rank: "0", time: "6 sec (1 round)", distance: "9 meters", mass: "25 kg", volume: "120 L" },
            { rank: "1", time: "12 seconds", distance: "18 meters", mass: "50 kg", volume: "250 L" },
            { rank: "2", time: "24 seconds", distance: "36 meters", mass: "100 kg", volume: "500 L" },
            { rank: "3", time: "1 minute", distance: "75 meters", mass: "200 kg", volume: "1 m³" },
            { rank: "4", time: "2 minutes", distance: "150 meters", mass: "400 kg", volume: "2 m³" },
            { rank: "5", time: "4 minutes", distance: "300 meters", mass: "800 kg", volume: "4 m³" },
            { rank: "6", time: "8 minutes", distance: "600 meters", mass: "1.5 tonnes", volume: "8 m³" },
            { rank: "7", time: "15 minutes", distance: "1 km", mass: "3 tonnes", volume: "15 m³" },
            { rank: "8", time: "30 minutes", distance: "2 km", mass: "6 tonnes", volume: "30 m³" },
            { rank: "9", time: "1 hour", distance: "4 km", mass: "12 tonnes", volume: "60 m³" },
            { rank: "10", time: "2 hours", distance: "8 km", mass: "25 tonnes", volume: "120 m³" },
            { rank: "11", time: "4 hours", distance: "15 km", mass: "50 tonnes", volume: "250 m³" },
            { rank: "12", time: "8 hours", distance: "30 km", mass: "100 tonnes", volume: "500 m³" },
            { rank: "13", time: "16 hours", distance: "60 km", mass: "200 tonnes", volume: "1,000 m³" },
            { rank: "14", time: "1 day", distance: "120 km", mass: "400 tonnes", volume: "2,000 m³" },
            { rank: "15", time: "2 days", distance: "250 km", mass: "800 tonnes", volume: "4,000 m³" },
            { rank: "16", time: "4 days", distance: "500 km", mass: "1,600 tonnes", volume: "8,000 m³" },
            { rank: "17", time: "1 week", distance: "1,000 km", mass: "3,200 tonnes", volume: "15,000 m³" },
            { rank: "18", time: "2 weeks", distance: "2,000 km", mass: "6,000 tonnes", volume: "30,000 m³" },
            { rank: "19", time: "1 month", distance: "4,000 km", mass: "12,500 tonnes", volume: "60,000 m³" },
            { rank: "20", time: "2 months", distance: "8,000 km", mass: "25,000 tonnes", volume: "120,000 m³" },
            { rank: "25", time: "5 years", distance: "250,000 km", mass: "800,000 tonnes", volume: "4 million m³" },
            { rank: "30", time: "150 years", distance: "8 million km", mass: "25 million tonnes", volume: "120 million m³" }
        ]
    }
];
