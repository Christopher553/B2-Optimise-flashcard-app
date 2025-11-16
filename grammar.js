const grammarData = {
    1: {
        part1: {
            title: "Nouns & Articles",
            content: [
                { 
                    topic: "Countable & Uncountable Nouns",
                    explanation: "Countable nouns can be singular or plural and use a/an (singular) and numbers. Uncountable nouns cannot be counted, have no plural form, and don't use a/an. Some nouns can be both countable and uncountable with different meanings.",
                    examples: [
                        "Countable: I have a pen. / I have three pens.",
                        "Uncountable: I need water. / Information is important.",
                        "Both: I had a good time. (countable) vs. Time flies when you're having fun. (uncountable)"
                    ]
                },
                {
                    topic: "Articles (a/an, the, no article)",
                    explanation: "Articles are used before nouns to indicate definiteness or indefiniteness. 'A/an' is used for non-specific, singular countable nouns. 'The' is used for specific or previously mentioned nouns. No article is used for general, plural, or uncountable nouns.",
                    examples: [
                        "A: I saw a cat in the garden. (any cat, not specific)",
                        "The: The cat was black. (specific cat we just mentioned)",
                        "No article: Cats are independent animals. (general statement)"
                    ]
                }
            ]
        },
        part2: {
            title: "Quantifiers",
            content: [
                {
                    topic: "Some, Any, Much, Many, A lot of, Few, Little",
                    explanation: "Quantifiers are used to give information about the quantity of a noun. They can be used with countable or uncountable nouns, and some can be used with both. The choice depends on whether the context is positive, negative, or a question.",
                    examples: [
                        "Some/Any: I have some apples. / I don't have any apples. / Do you have any apples?",
                        "Much/Many: I don't have much time. / I don't have many friends.",
                        "A lot of/Lots of: I have a lot of work. / She has lots of books.",
                        "Few/Little/A few/A little: Few people came. (almost none) / A few people came. (some, but not many)"
                    ]
                }
            ]
        }
    },
    2: {
        part1: {
            title: "Tenses & Past Habits",
            content: [
                {
                    topic: "Present Simple & Past Simple",
                    explanation: "The Present Simple is used for habits, routines, and general truths. The Past Simple is used for completed actions at a specific time in the past. Both are fundamental tenses in English with regular and irregular verb forms.",
                    examples: [
                        "Present Simple: I work every day. / She doesn't like coffee.",
                        "Past Simple: I visited Paris last year. / They didn't go to the party.",
                        "Questions: Do you speak English? / Did you see the movie?"
                    ]
                },
                {
                    topic: "Used to / Would / Be Used to",
                    explanation: "These structures are used to talk about past habits and states. 'Used to' describes past habits or states that are no longer true. 'Would' is used for repeated past actions (not states). 'Be used to' means to be accustomed to something.",
                    examples: [
                        "Used to: I used to smoke, but I quit last year.",
                        "Would: When I was young, I would visit my grandparents every summer.",
                        "Be/Get used to: I'm used to waking up early now. / You'll get used to the noise eventually."
                    ]
                }
            ]
        },
        part2: {
            title: "Perfect Tenses",
            content: [
                {
                    topic: "Present Perfect & Past Perfect",
                    explanation: "The Present Perfect connects the past with the present, often used for experiences, changes, or continuing situations. The Past Perfect shows that one past event happened before another past event. Both use 'have/has' or 'had' + past participle.",
                    examples: [
                        "Present Perfect: I have visited Paris three times. (experience up to now)",
                        "Present Perfect: She has lived here since 2010. (started in past, continues now)",
                        "Past Perfect: When we arrived, the film had already started. (one past action before another)",
                        "Past Perfect: I had never seen such a beautiful sunset before that day."
                    ]
                }
            ]
        }
    },
    // Additional units will be added here
    3: {
        part1: {
            title: "Continuous Tenses",
            content: [
                {
                    topic: "Present & Past Continuous",
                    explanation: "Continuous tenses are used for actions in progress at a specific time. The Present Continuous is for actions happening now or around now. The Past Continuous is for actions in progress at a specific time in the past or when another action interrupted.",
                    examples: [
                        "Present Continuous: I'm studying English now. / She's working on a new project.",
                        "Past Continuous: At 8 PM yesterday, I was watching TV. / While I was cooking, the phone rang.",
                        "Not used with stative verbs: I like this song. (NOT: I am liking this song.)"
                    ]
                }
            ]
        },
        part2: {
            title: "Perfect Continuous Tenses",
            content: [
                {
                    topic: "Present & Past Perfect Continuous",
                    explanation: "These tenses emphasize the duration of an action up to a certain point in time. The Present Perfect Continuous shows how long something has been happening up to now. The Past Perfect Continuous shows how long something had been happening before another past action.",
                    examples: [
                        "Present Perfect Continuous: I have been learning English for 5 years. / She's been working here since 2018.",
                        "Past Perfect Continuous: I had been waiting for an hour when the bus finally arrived.",
                        "Temporary situations: He's been staying with us while his house is being renovated."
                    ]
                }
            ]
        }
    },
    4: {
        part1: {
            title: "Future Forms",
            content: [
                {
                    topic: "Future Tenses",
                    explanation: "English has several ways to talk about the future: will for predictions, decisions made at the moment, promises, and offers; going to for plans and intentions; Present Continuous for fixed arrangements; and Present Simple for scheduled events.",
                    examples: [
                        "Will: I think it will rain tomorrow. (prediction) / I'll help you with your bags. (offer)",
                        "Going to: I'm going to visit my parents next weekend. (plan)",
                        "Present Continuous: We're meeting at 7 PM. (arrangement)",
                        "Present Simple: The train leaves at 6:00 AM. (schedule)"
                    ]
                }
            ]
        },
        part2: {
            title: "Future Perfect & Continuous",
            content: [
                {
                    topic: "Future Perfect & Future Continuous",
                    explanation: "The Future Perfect (will have + past participle) is used for actions that will be completed before a specific time in the future. The Future Continuous (will be + -ing) is used for actions that will be in progress at a specific time in the future.",
                    examples: [
                        "Future Perfect: By next year, I will have graduated. / By the time you arrive, I will have finished cooking.",
                        "Future Continuous: This time tomorrow, I'll be lying on the beach. / At 8 PM, I'll be watching the game.",
                        "Future Perfect Continuous: By 2025, I will have been working here for 10 years."
                    ]
                }
            ]
        }
    },
    5: {
        part1: {
            title: "Modals (Present/Future)",
            content: [
                {
                    topic: "Ability, Permission, Requests",
                    explanation: "Modal verbs are used to express ability, permission, requests, and offers. 'Can' is used for present ability and informal permission/requests. 'Could' is more polite. 'May' is formal for permission. 'Might' is very polite.",
                    examples: [
                        "Ability: I can swim. / She could play the piano when she was five.",
                        "Permission: Can I borrow your pen? (informal) / May I leave early today? (formal)",
                        "Requests: Could you help me with this? / Might I ask a question? (very formal)",
                        "Offers: Can I help you with that? / I can give you a ride home."
                    ]
                }
            ]
        },
        part2: {
            title: "Obligation & Prohibition",
            content: [
                {
                    topic: "Must, Have to, Should, Mustn't, Can't",
                    explanation: "'Must' and 'have to' express obligation, but 'must' is for personal obligations and 'have to' for external rules. 'Should' gives advice. 'Mustn't' and 'can't' express prohibition. 'Don't have to' means there is no obligation.",
                    examples: [
                        "Obligation: I must call my mom today. (personal) / You have to wear a seatbelt. (law)",
                        "Advice: You should see a doctor about that cough.",
                        "Prohibition: You mustn't smoke here. / You can't park in this area.",
                        "No obligation: You don't have to come if you don't want to."
                    ]
                }
            ]
        }
    },
    6: {
        part1: {
            title: "Modals of Deduction",
            content: [
                {
                    topic: "Present & Past Deduction",
                    explanation: "Modals can express different levels of certainty. 'Must' is used when we are almost certain something is true. 'Might', 'may', and 'could' express possibility. 'Can't' and 'couldn't' express negative certainty. For past deductions, use modal + have + past participle.",
                    examples: [
                        "Present: She must be at work. (I'm sure) / She might be at work. (it's possible)",
                        "Present negative: He can't be at home. I just saw him at the office.",
                        "Past: They must have left early. / She might have forgotten our meeting.",
                        "Past negative: He can't have seen the message. He wasn't online."
                    ]
                }
            ]
        },
        part2: {
            title: "Modals in the Past",
            content: [
                {
                    topic: "Could have, Should have, Would have",
                    explanation: "These past modal forms are used to talk about hypothetical situations in the past. 'Could have' talks about past ability or possibility. 'Should have' expresses regret or criticism. 'Would have' is used in the result clause of third conditionals.",
                    examples: [
                        "Could have: I could have gone to university, but I got a job instead.",
                        "Should have: You should have told me you were coming. (but you didn't)",
                        "Would have: If I had known, I would have helped you.",
                        "Might have: She might have missed the train. That's why she's late."
                    ]
                }
            ]
        }
    },
    7: {
        part1: {
            title: "Conditionals (0, 1, 2, 3)",
            content: [
                {
                    topic: "Zero & First Conditionals",
                    explanation: "Zero conditional is used for general truths and scientific facts (if + present, present). First conditional is used for real possibilities in the future (if + present, will + base verb). The 'if' clause can come first or second.",
                    examples: [
                        "Zero: If you heat ice, it melts. / Water boils if you heat it to 100°C.",
                        "First: If it rains, we will cancel the picnic. / She'll be upset if you don't call her.",
                        "Variations: You can use 'unless' (if not), 'as soon as', 'when', 'in case'."
                    ]
                }
            ]
        },
        part2: {
            title: "Second & Third Conditionals",
            content: [
                {
                    topic: "Unreal Conditionals",
                    explanation: "Second conditional is for unreal or unlikely present/future situations (if + past simple, would + base verb). Third conditional is for unreal past situations (if + past perfect, would have + past participle). Both are used to imagine different outcomes.",
                    examples: [
                        "Second: If I won the lottery, I would travel the world. (unlikely but possible)",
                        "Second: If I were you, I would accept the job offer. (advice)",
                        "Third: If I had known, I would have helped you. (but I didn't know)",
                        "Third: She would have passed the exam if she had studied harder."
                    ]
                }
            ]
        }
    },
    8: {
        part1: {
            title: "Mixed Conditionals & Wishes",
            content: [
                {
                    topic: "Mixed Conditionals",
                    explanation: "Mixed conditionals combine different time references. The most common types are: past condition with present result (if + past perfect, would + base verb) and present condition with past result (if + past simple, would have + past participle).",
                    examples: [
                        "Past condition, present result: If I had studied harder at school, I would have a better job now.",
                        "Present condition, past result: If I were more organized, I wouldn't have missed the deadline.",
                        "Past condition, present result: If you hadn't helped me, I would still be stuck on that problem.",
                        "Present condition, past result: If I liked seafood, I would have ordered the lobster."
                    ]
                }
            ]
        },
        part2: {
            title: "Wishes & Regrets",
            content: [
                {
                    topic: "Wish & If only",
                    explanation: "'Wish' and 'if only' are used to express desires and regrets. For present/future desires, use past simple after wish. For past regrets, use past perfect. For complaints about present situations, use would + base verb.",
                    examples: [
                        "Present desire: I wish I had more free time. / If only I were taller.",
                        "Past regret: I wish I had studied harder for the test. / If only I had known earlier.",
                        "Complaint: I wish you wouldn't interrupt me all the time.",
                        "Future hope: I wish you would call me more often."
                    ]
                }
            ]
        }
    },
    9: {
        part1: {
            title: "Passive Voice",
            content: [
                {
                    topic: "All Tenses Passive",
                    explanation: "The passive voice is used when the focus is on the action rather than who performs it. The structure is: form of 'be' + past participle. The agent (by + noun) is only included when necessary. All tenses can be made passive.",
                    examples: [
                        "Present simple: The book is written by a famous author.",
                        "Past simple: The house was built in 1890.",
                        "Present perfect: The report has been finished.",
                        "Future: The new bridge will be completed next year.",
                        "Modal: The work should be done by Friday.",
                        "Continuous: The road is being repaired."
                    ]
                }
            ]
        },
        part2: {
            title: "Causative Forms",
            content: [
                {
                    topic: "Have/Get Something Done",
                    explanation: "Causative forms are used when someone arranges for someone else to do something for them. 'Have something done' is more formal than 'get something done'. The structure is: have/get + object + past participle.",
                    examples: [
                        "I had my hair cut yesterday. (I went to the hairdresser)",
                        "She's getting her car repaired at the moment.",
                        "We had our house painted last summer.",
                        "You should get your eyes tested.",
                        "They're having a new kitchen installed.",
                        "I need to get my passport renewed."
                    ]
                }
            ]
        }
    },
    10: {
        part1: {
            title: "Reported Speech",
            content: [
                {
                    topic: "Statements & Questions",
                    explanation: "Reported speech is used to tell someone what another person said. When reporting, we usually change the tense back (present → past, will → would, etc.). Time expressions and pronouns also change. For questions, we use the word order of a statement.",
                    examples: [
                        "Direct: 'I love this song.' → She said (that) she loved that song.",
                        "Direct: 'I'm leaving now.' → He said (that) he was leaving then.",
                        "Questions: 'Where do you live?' → She asked me where I lived.",
                        "Questions: 'Have you seen my keys?' → He asked if/whether I had seen his keys.",
                        "Commands: 'Close the door.' → She told me to close the door.",
                        "Requests: 'Could you help me?' → He asked me to help him."
                    ]
                }
            ]
        },
        part2: {
            title: "Reporting Verbs",
            content: [
                {
                    topic: "Say, Tell, Ask, Advise, etc.",
                    explanation: "Different reporting verbs are followed by different structures. 'Say' is followed by 'that' + clause. 'Tell' needs an object (tell someone that...). 'Ask' is used for questions and requests. Other common reporting verbs include: advise, agree, apologize, decide, explain, offer, promise, recommend, refuse, remind, suggest, warn.",
                    examples: [
                        "She said (that) she was tired.",
                        "He told me (that) he would be late.",
                        "She asked if I could help her.",
                        "He advised me to see a doctor.",
                        "They apologized for being late.",
                        "She suggested going to the cinema.",
                        "He warned us not to touch the wire."
                    ]
                }
            ]
        }
    },
    11: {
        part1: {
            title: "Relative Clauses",
            content: [
                {
                    topic: "Defining & Non-defining Clauses",
                    explanation: "Relative clauses give more information about a noun. Defining clauses (no commas) give essential information. Non-defining clauses (with commas) give extra information. 'That' can only be used in defining clauses. 'Which' is used for things, 'who/whom' for people, 'whose' for possession, and 'where/when' for places and times.",
                    examples: [
                        "Defining: The book that/which I borrowed is very interesting.",
                        "Defining: The man who/that lives next door is a doctor.",
                        "Non-defining: My brother, who lives in Canada, is visiting us.",
                        "Non-defining: The Eiffel Tower, which is in Paris, is very tall.",
                        "Whose: That's the woman whose car was stolen.",
                        "Where/when: This is the restaurant where we had dinner."
                    ]
                }
            ]
        },
        part2: {
            title: "Participle Clauses",
            content: [
                {
                    topic: "Present & Past Participles",
                    explanation: "Participle clauses are a way of making your writing more concise. Present participles (-ing) are used when the subject of both clauses is the same. Past participles are used in passive constructions. Perfect participles (having + past participle) show that one action happened before another.",
                    examples: [
                        "Present participle: Feeling tired, I went to bed early.",
                        "Present participle: Who's that man standing by the door?",
                        "Past participle: Built in 1927, this bridge is very old.",
                        "Past participle: The book written by J.K. Rowling is very popular.",
                        "Perfect participle: Having finished my work, I went home.",
                        "Perfect participle: Not having seen the film, I don't know if it's good."
                    ]
                }
            ]
        }
    },
    12: {
        part1: {
            title: "Inversions",
            content: [
                {
                    topic: "Negative Adverbials & Conditionals",
                    explanation: "Inversion is used in formal English after certain negative adverbials and in conditional sentences. The subject and auxiliary verb are inverted. Common expressions include: never, rarely, seldom, hardly, no sooner, not only, only after, under no circumstances, etc.",
                    examples: [
                        "Never have I seen such a beautiful sunset.",
                        "Rarely do we get such an opportunity.",
                        "No sooner had I sat down than the phone rang.",
                        "Not only is he intelligent, but he's also very kind.",
                        "Under no circumstances should you open this door.",
                        "Only after the meeting did I realize my mistake.",
                        "Conditional: Had I known, I would have helped. (= If I had known...)",
                        "Conditional: Were I you, I would accept the offer. (= If I were you...)"
                    ]
                }
            ]
        },
        part2: {
            title: "Cleft Sentences",
            content: [
                {
                    topic: "It-cleft & Wh-cleft Sentences",
                    explanation: "Cleft sentences are used to emphasize a particular part of the sentence. 'It' clefts use 'it is/was...that/who...' to focus on a specific element. 'Wh-' clefts use 'what' or 'the thing that' to focus on information at the beginning or end of a sentence.",
                    examples: [
                        "It-cleft: It was John who broke the window. (not someone else)",
                        "It-cleft: It's the blue car that I want. (not the red one)",
                        "It-cleft: It was in Paris that they met. (not in another city)",
                        "Wh-cleft: What I need is a good night's sleep.",
                        "Wh-cleft: The reason (why) I'm calling is to invite you to a party.",
                        "Wh-cleft: What happened was (that) we missed the train.",
                        "Wh-cleft: The person who called was my brother.",
                        "Wh-cleft: The place where we met was a small café."
                    ]
                }
            ]
        }
    }
};
