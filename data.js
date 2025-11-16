// Flashcard App Data Structure
const flashcardData = {
    1: {
        vocabulary: [
            { word: "audience", meaning: "The group who watch or listen to a performance or event", translation: "публика" },
            { word: "box office", meaning: "Place where tickets are sold", translation: "каса (за билети)" },
            { word: "broadcast", meaning: "To send out a TV or radio programme to the public", translation: "излъчвам" },
            { word: "cast", meaning: "Group of actors in a film, play or show", translation: "актьорски състав" },
            { word: "channel", meaning: "TV or radio station that broadcasts programmes", translation: "канал (телевизионен/радио)" },
            { word: "credits", meaning: "Names at the end of a film/TV show showing who was involved", translation: "надписи (в края на филм)" },
            { word: "director", meaning: "Person who supervises the creative aspects of a film/play", translation: "режисьор" },
            { word: "flop", meaning: "Film/show that is unsuccessful", translation: "провал" },
            { word: "on demand", meaning: "Available to watch anytime, not just scheduled time", translation: "по заявка" },
            { word: "producer", meaning: "Person managing the production of a film or show", translation: "продуцент" },
            { word: "programme", meaning: "A TV or radio show", translation: "програма (телевизионна)" },
            { word: "reality show", meaning: "TV show with real people, often competing or living together", translation: "риалити шоу" },
            { word: "release", meaning: "To make a film/song/product available to the public", translation: "пускам (в продажба)" },
            { word: "satellite", meaning: "Device in space sending TV signals to Earth", translation: "сателит" },
            { word: "screenplay", meaning: "Written script of a film including dialogue and instructions", translation: "сценарий (за филм)" },
            { word: "series", meaning: "Set of related TV episodes with continuing story", translation: "сериал, серия" }
        ],
        phrasal_verbs: [
            { word: "act out", meaning: "perform something (like a scene or emotion)", translation: "изигравам" },
            { word: "chill out", meaning: "relax completely", translation: "отпускам се напълно" },
            { word: "come on", meaning: "start to be broadcast", translation: "започвам" },
            { word: "hang out", meaning: "spend time doing nothing in particular", translation: "шляея се" },
            { word: "sit through", meaning: "stay until the end of something boring or long", translation: "издържам докрай" },
            { word: "take up", meaning: "use space or time", translation: "заемам" },
            { word: "turn over", meaning: "change to a different TV channel or side", translation: "превключвам" }
        ],
        collocations: [
            { word: "do nothing", meaning: "To not do any activity, to rest or relax", translation: "не правя нищо" },
            { word: "do sb a favour", meaning: "To help someone with something", translation: "правя на някого услуга" },
            { word: "do your best", meaning: "To try as hard as you can", translation: "давам най-доброто от себе си" },
            { word: "have a good time", meaning: "To enjoy yourself", translation: "прекарвам добре" },
            { word: "have a holiday", meaning: "To take time off work/school to rest or travel", translation: "имам почивка" },
            { word: "have sth to do", meaning: "To have tasks or responsibilities", translation: "имам нещо за вършене" },
            { word: "make a difference", meaning: "To have a significant effect or change something", translation: "правя разлика / имам значение" },
            { word: "make an effort", meaning: "To try hard to do something", translation: "полагам усилие" },
            { word: "take a break", meaning: "To rest for a short period of time", translation: "правя почивка" },
            { word: "take part in", meaning: "To participate in something", translation: "участвам в" },
            { word: "take time off work", meaning: "To be absent from work for rest, health, or other reasons", translation: "вземам отпуска от работа" },
            { word: "take your time", meaning: "To do something slowly, without hurrying", translation: "не бързам / отделям нужното време" }
        ],
        word_formation: [
            { 
                word: "appear (v)", 
                derivatives: [
                    "disappear (v)",
                    "(dis)appearance (n)",
                    "apparent (adj)",
                    "apparently (adv)"
                ]
            },
            { 
                word: "decide (v)", 
                derivatives: [
                    "(in)decision (n)",
                    "deciding (adj)",
                    "(in)decisive (adj)",
                    "(in)decisively (adv)"
                ]
            },
            { 
                word: "end (n,v)", 
                derivatives: [
                    "ending (n)",
                    "unending (adj)",
                    "unendingly (adv)",
                    "endless (adj)",
                    "endlessly (adv)"
                ]
            },
            { 
                word: "exist (v)", 
                derivatives: [
                    "existence (n)",
                    "existing (adj)"
                ]
            },
            { 
                word: "impress (v)", 
                derivatives: [
                    "impression (n)",
                    "impressionist (n)",
                    "impressionism (n)",
                    "(un)impressive (adj)",
                    "(un)impressively (adv)"
                ]
            },
            { 
                word: "late (adj)", 
                derivatives: [
                    "latest (adj)",
                    "lateness (n)",
                    "lately (adv)",
                    "later (adj,adv)"
                ]
            },
            { 
                word: "please (v)", 
                derivatives: [
                    "(dis)pleasure (n)",
                    "(un)pleasurable (adj)",
                    "(dis)pleased (adj)",
                    "(un)pleasant (adj)",
                    "(un)pleasantly (adv)"
                ]
            },
            { 
                word: "popular (adj)", 
                derivatives: [
                    "popularise (v)",
                    "(un)popularity (n)",
                    "unpopular (adj)",
                    "(un)popularly (adv)"
                ]
            }
        ]
    },
    2: {
        vocabulary: [
            { word: "certificate", meaning: "An official document proving achievement", translation: "сертификат" },
            { word: "coach", meaning: "A person who trains and teaches a sports team", translation: "треньор" },
            { word: "degree", meaning: "University qualification after years of study", translation: "степен (университетска)" },
            { word: "graduate", meaning: "A person who has completed university studies", translation: "завършил (университет)" },
            { word: "instructor", meaning: "A person who teaches a skill, e.g., driving", translation: "инструктор" },
            { word: "lecturer", meaning: "University teacher", translation: "лектор (университетски)" },
            { word: "licence", meaning: "Official permission to do or own something", translation: "лиценз, разрешително" },
            { word: "pass", meaning: "To succeed in an exam or test", translation: "издържам (изпит)" },
            { word: "pupil", meaning: "Student, especially primary/elementary level", translation: "ученик (начален курс)" },
            { word: "qualification", meaning: "Official certificate showing skill or knowledge", translation: "квалификация" },
            { word: "revise", meaning: "To study again before an exam", translation: "преговарям (за изпит)" },
            { word: "take", meaning: "To do an exam or test", translation: "полагам (изпит)" },
            { word: "undergraduate", meaning: "University student who has not graduated yet", translation: "студент (бакалавър)" }
        ],
        phrasal_verbs: [
            { word: "catch up with", meaning: "reach the same level or speed", translation: "наваксвам" },
            { word: "creep up behind", meaning: "approach quietly from behind", translation: "промъквам се отзад" },
            { word: "dig up", meaning: "find information about something by investigating", translation: "изравям" },
            { word: "end up", meaning: "be in a particular place or state after doing something", translation: "озовавам се" },
            { word: "hurry up", meaning: "do something faster", translation: "побързвам" },
            { word: "look up", meaning: "search for information", translation: "проверявам" },
            { word: "set up", meaning: "start a business, club etc.", translation: "основавам" },
            { word: "speak up", meaning: "talk louder", translation: "говоря по-силно" },
            { word: "think up", meaning: "invent or create an idea", translation: "измислям" },
            { word: "use up", meaning: "finish a supply of something", translation: "изразходвам" }
        ],
        word_formation: [
            { 
                word: "believe (v)", 
                derivatives: [
                    "(un)believable (adj)",
                    "(dis)belief (n)",
                    "believer (n)",
                    "unbelievably (adv)"
                ]
            },
            { 
                word: "champion (n)", 
                derivatives: [
                    "championship (n)"
                ]
            },
            { 
                word: "compete (v)", 
                derivatives: [
                    "competition (n)",
                    "competitor (n)",
                    "competing (adj)",
                    "(un)competitive (adj)",
                    "(un)competitively (adv)"
                ]
            },
            { 
                word: "difficult (adj)", 
                derivatives: [
                    "difficulty (n)"
                ]
            },
            { 
                word: "inform (v)", 
                derivatives: [
                    "informative (adj)",
                    "information (n)",
                    "informer (n)",
                    "informant (n)"
                ]
            },
            { 
                word: "maths (n)", 
                derivatives: [
                    "mathematics (n)",
                    "mathematical (adj)",
                    "mathematician (n)",
                    "mathematically (adv)"
                ]
            },
            { 
                word: "relate (v)", 
                derivatives: [
                    "relative (adj,n)",
                    "(un)related (adj)",
                    "relatively (adv)",
                    "relation (n)",
                    "relationship (n)"
                ]
            },
            { 
                word: "success (n)", 
                derivatives: [
                    "succeed (v)",
                    "(un)successful (adj)",
                    "unsuccessfully (adv)"
                ]
            }
        ],
        word_patterns: [
            { 
                word: "bored of/with (-ing)", 
                example: "I'm so bored of/with practising the piano!", 
                translation: "Отегчен от/от…" 
            },
            { 
                word: "concentrate on (-ing)", 
                example: "I couldn't concentrate on doing my homework because of the noise outside.", 
                translation: "Концентрирам се върху…" 
            },
            { 
                word: "criticise (sb) for (-ing)", 
                example: "People criticised the government for increasing taxes.", 
                translation: "Критикувам някого за…" 
            },
            { 
                word: "decide against (-ing)", 
                example: "We've decided against going abroad on holiday.", 
                translation: "Решавам против…" 
            },
            { 
                word: "experienced in (-ing)", 
                example: "They need a coach experienced in working with players of all different levels.", 
                translation: "Опитен в…" 
            },
            { 
                word: "interested in (-ing)", 
                example: "I'm not really very interested in watching TV.", 
                translation: "Заинтересован от…" 
            },
            { 
                word: "pay attention to", 
                example: "Make sure you pay attention to any announcements.", 
                translation: "Обърни внимание на…" 
            },
            { 
                word: "qualify as", 
                example: "After seven years, I finally qualified as a doctor.", 
                translation: "Квалифицирам се като…" 
            },
            { 
                word: "succeed in (-ing)", 
                example: "The burglar succeeded in opening the door and got in.", 
                translation: "Успявам да…" 
            },
            { 
                word: "wrong with (-ing)", 
                example: "What's wrong with telling someone you find them annoying?", 
                translation: "Какво не е наред с…" 
            }
        ]
    },
    3: {
        vocabulary: [
            { word: "appliance", meaning: "A machine or device used at home", translation: "уред" },
            { word: "create", meaning: "To make or bring something new into existence", translation: "създавам" },
            { word: "develop", meaning: "To improve or make something more advanced", translation: "развивам" },
            { word: "discover", meaning: "To find something for the first time", translation: "откривам" },
            { word: "engine", meaning: "Machine producing power to make something move", translation: "двигател" },
            { word: "generate", meaning: "To produce or create something, esp. energy", translation: "произвеждам" },
            { word: "invent", meaning: "To design or create something new", translation: "изобретявам" },
            { word: "machine", meaning: "A device that uses power to perform a task", translation: "машина" },
            { word: "manufacture", meaning: "To make goods in large quantities", translation: "произвеждам (масово)" },
            { word: "motor", meaning: "A machine producing motion or power", translation: "мотор" },
            { word: "remote control", meaning: "A device used to operate from a distance", translation: "дистанционно управление" },
            { word: "tool", meaning: "An instrument used to carry out a task", translation: "инструмент" }
        ],
        phrasal_verbs: [
            { word: "carry out", meaning: "perform a task or duty", translation: "изпълнявам" },
            { word: "come on", meaning: "develop/make progress", translation: "напредвам" },
            { word: "come up with", meaning: "produce an idea or solution", translation: "измислям" },
            { word: "figure out", meaning: "understand or solve something", translation: "разбирам" },
            { word: "look into", meaning: "investigate something", translation: "разследвам" },
            { word: "plug in", meaning: "connect to a power supply", translation: "включвам (в контакта)" }
        ],
        collocations: [
            { word: "high priority", meaning: "Something very important that must be done first", translation: "висок приоритет" },
            { word: "high speed", meaning: "Very fast movement", translation: "висока скорост" },
            { word: "high time", meaning: "The right time (often overdue) to do something", translation: "крайно време" },
            { word: "high-definition", meaning: "With very clear and detailed picture quality", translation: "висока резолюция / висококачествен" },
            { word: "high-performance", meaning: "Working very well and efficiently, especially machines or vehicles", translation: "високоефективен / високопроизводителен" },
            { word: "high-powered", meaning: "Very strong, influential, or with great ability", translation: "мощен / високопоставен / силен" },
            { word: "high-tech", meaning: "Using the most modern and advanced technology", translation: "високотехнологичен" },
            { word: "top award", meaning: "The most important prize", translation: "най-голяма награда" },
            { word: "top priority", meaning: "The most important thing to be done first", translation: "най-важен приоритет" },
            { word: "top secret", meaning: "Classified, confidential information not to be shared", translation: "строго секретен" },
            { word: "top speed", meaning: "The fastest speed possible", translation: "максимална скорост" }
        ],
        word_formation: [
            { 
                word: "achieve (v)", 
                derivatives: [
                    "achievement (n)",
                    "achiever (n)"
                ]
            },
            { 
                word: "create (v)", 
                derivatives: [
                    "creation (n)",
                    "creator (n)",
                    "creativity (n)",
                    "(un)creative (adj)",
                    "(un)creatively (adv)"
                ]
            },
            { 
                word: "discover (v)", 
                derivatives: [
                    "discovery (n)",
                    "discoverer (n)"
                ]
            },
            { 
                word: "explore (v)", 
                derivatives: [
                    "explorer (n)",
                    "exploration (n)",
                    "exploratory (adj)"
                ]
            },
            { 
                word: "fortunate (adj)", 
                derivatives: [
                    "unfortunate (adj)",
                    "(un)fortunately (adv)",
                    "fortune (n)"
                ]
            },
            { 
                word: "science (n)", 
                derivatives: [
                    "scientist (n)",
                    "(un)scientific (adj)",
                    "(un)scientifically (adv)"
                ]
            },
            { 
                word: "simple (adj)", 
                derivatives: [
                    "simply (adv)",
                    "simplicity (n)",
                    "simplify (v)"
                ]
            },
            { 
                word: "solve (v)", 
                derivatives: [
                    "solution (n)",
                    "solver (n)",
                    "solving (n)"
                ]
            }
        ]
    },
    4: {
        vocabulary: [
            { word: "accused", meaning: "Person charged with a crime", translation: "обвиняем" },
            { word: "evidence", meaning: "Information or objects proving guilt or innocence", translation: "доказателство" },
            { word: "fine", meaning: "Money paid as punishment for breaking a law", translation: "глоба" },
            { word: "guilty", meaning: "Responsible for committing a crime", translation: "виновен" },
            { word: "imprisonment", meaning: "Being kept in prison as punishment", translation: "лишаване от свобода" },
            { word: "judge", meaning: "Person deciding court case outcome", translation: "съдия" },
            { word: "jury", meaning: "Group deciding if someone is guilty or not", translation: "жури" },
            { word: "justice", meaning: "Fair treatment under the law", translation: "справедливост" },
            { word: "trial", meaning: "The process of examining evidence", translation: "процес (съдебен)" },
            { word: "verdict", meaning: "Decision made by judge or jury", translation: "присъда" },
            { word: "victim", meaning: "Person harmed by crime or accident", translation: "жертва" }
        ],
        phrasal_verbs: [
            { word: "beat up", meaning: "attack violently", translation: "пребивам" },
            { word: "break in", meaning: "enter by force illegally (to steal something)", translation: "влизам с взлом" },
            { word: "come forward", meaning: "offer help or information", translation: "излизам с информация" },
            { word: "get away with", meaning: "manage to do something without getting punished", translation: "измъквам се" },
            { word: "hold up", meaning: "rob using violence or threat", translation: "ограбвам" },
            { word: "let off", meaning: "not punish someone", translation: "опрощавам" },
            { word: "make for", meaning: "move toward something", translation: "насочвам се" },
            { word: "turn in", meaning: "hand over to the police", translation: "предавам" }
        ],
        collocations: [
            { word: "crime lab", meaning: "A scientific laboratory where evidence from crimes is analyzed", translation: "криминологична лаборатория" },
            { word: "crime prevention", meaning: "Actions taken to reduce or stop crime", translation: "предотвратяване на престъпления" },
            { word: "crime rate", meaning: "The frequency of crimes committed in a particular area", translation: "ниво на престъпност" },
            { word: "crime scene", meaning: "The place where a crime happened", translation: "местопрестъпление" },
            { word: "crime wave", meaning: "A sudden increase in criminal activity", translation: "вълна от престъпления" },
            { word: "hate crime", meaning: "A crime motivated by prejudice (e.g., against race, religion, disability)", translation: "престъпление от омраза" },
            { word: "organised crime", meaning: "Crime carried out by powerful groups or gangs", translation: "организирана престъпност" },
            { word: "petty crime", meaning: "Small, less serious crimes (e.g., theft, vandalism)", translation: "дребно престъпление" },
            { word: "youth crime", meaning: "Crimes committed by young people", translation: "младежка престъпност" }
        ],
        word_formation: [
            { 
                word: "burgle (v)", 
                derivatives: [
                    "burglary (n)",
                    "burglar (n)"
                ]
            },
            { 
                word: "grow (v)", 
                derivatives: [
                    "growing (adj)",
                    "grown (adj)",
                    "growth (n)"
                ]
            },
            { 
                word: "prevent (v)", 
                derivatives: [
                    "preventable (adj)",
                    "preventive (adj)",
                    "prevention (n)"
                ]
            },
            { 
                word: "satisfy (v)", 
                derivatives: [
                    "dissatisfy (v)",
                    "(un)satisfying (adj)",
                    "(un)satisfactory (adj)",
                    "(dis)satisfaction (n)"
                ]
            },
            { 
                word: "shock (v,n)", 
                derivatives: [
                    "shocking (adj)",
                    "shockingly (adv)"
                ]
            },
            { 
                word: "understand (v)", 
                derivatives: [
                    "misunderstand (v)",
                    "understandable (adj)",
                    "(mis)understanding (n)"
                ]
            },
            { 
                word: "vandal (n)", 
                derivatives: [
                    "vandalise (v)",
                    "vandalism (n)"
                ]
            },
            { 
                word: "young (adj)", 
                derivatives: [
                    "youngster (n)",
                    "youth (n)",
                    "youthfulness (n)"
                ]
            }
        ]
    },
    5: {
        vocabulary: [
            { word: "ball", meaning: "Round object used in many sports", translation: "топка" },
            { word: "bat", meaning: "Object used to hit a ball in sports", translation: "бухалка (спортна)" },
            { word: "beat", meaning: "To win against someone in a game", translation: "победя" },
            { word: "competitor", meaning: "Person taking part in competition", translation: "състезател" },
            { word: "course", meaning: "Area or track designed for playing sport", translation: "игрище, терен" },
            { word: "court", meaning: "Marked area for tennis or similar sports", translation: "корт" },
            { word: "cue", meaning: "Stick used to hit balls in snooker/billiards", translation: "стик (за билярд)" },
            { word: "draw", meaning: "When teams have the same score", translation: "равенство" },
            { word: "field", meaning: "Open area of land used for sports", translation: "игрище, поле" }
        ],
        phrasal_verbs: [
            { word: "check out", meaning: "examine or try something", translation: "пробвам" },
            { word: "knock out", meaning: "make someone leave a competition by beating them", translation: "елиминирам" },
            { word: "listen out for", meaning: "listen carefully for a specific sound", translation: "вслушвам се" },
            { word: "make out", meaning: "see or understand clearly", translation: "различавам" },
            { word: "mind out", meaning: "be careful", translation: "внимавай" },
            { word: "pull out", meaning: "withdraw from an activity", translation: "оттеглям се" },
            { word: "stand out", meaning: "be noticeable", translation: "изпъквам" },
            { word: "stick out", meaning: "extend beyond something", translation: "стърча" }
        ],
        word_formation: [
            { 
                word: "anxious (adj)", 
                derivatives: [
                    "anxiety (n)",
                    "anxiousness (n)",
                    "anxiously (adv)"
                ]
            },
            { 
                word: "argue (v)", 
                derivatives: [
                    "argument (n)",
                    "argumentative (adj)",
                    "arguable (adj)",
                    "arguably (adv)"
                ]
            },
            { 
                word: "compete (v)", 
                derivatives: [
                    "competitive (adj)",
                    "competition (n)",
                    "competitor (n)",
                    "competitively (adv)"
                ]
            },
            { 
                word: "develop (v)", 
                derivatives: [
                    "development (n)",
                    "developer (n)",
                    "developing (adj)",
                    "(un)developed (adj)"
                ]
            },
            { 
                word: "fail (v)", 
                derivatives: [
                    "failure (n)"
                ]
            },
            { 
                word: "long (adj)", 
                derivatives: [
                    "length (n)",
                    "lengthen (v)",
                    "elongate (v)"
                ]
            },
            { 
                word: "swim (v,n)", 
                derivatives: [
                    "swimming (n)",
                    "swimmer (n)",
                    "swimmingly (adv)"
                ]
            },
            { 
                word: "win (v,n)", 
                derivatives: [
                    "winner (n)",
                    "winnings (n)",
                    "winning (adj)"
                ]
            }
        ],
        word_patterns: [
            { 
                word: "adjust to (-ing)", 
                example: "It took me a few months to adjust to my new school.", 
                translation: "Приспособявам се към…" 
            },
            { 
                word: "anxious about (-ing)", 
                example: "Are you anxious about tomorrow's exam?", 
                translation: "Тревожа се за…" 
            },
            { 
                word: "ban (sb) from (-ing)", 
                example: "The player was banned from participating in the match after cheating.", 
                translation: "Забранявам на някого да…" 
            },
            { 
                word: "benefit from (-ing)", 
                example: "I really benefited from doing more exercise.", 
                translation: "Възползвам се от…" 
            },
            { 
                word: "cheat at", 
                example: "Athletes who cheat at their sport by using banned substances should be banned.", 
                translation: "Мамя в…" 
            },
            { 
                word: "consist of", 
                example: "The Reading paper consists of five tasks.", 
                translation: "Състои се от…" 
            },
            { 
                word: "difference between (-ing)", 
                example: "What's the difference between tennis and badminton?", 
                translation: "Разлика между…" 
            },
            { 
                word: "insist on (-ing)", 
                example: "She insisted on including pictures in her project.", 
                translation: "Настоявам за…" 
            },
            { 
                word: "participate in (-ing)", 
                example: "More than 100 people participated in the fun run.", 
                translation: "Участвам в…" 
            },
            { 
                word: "prevent (sb) from (-ing)", 
                example: "We were prevented from going on the trip because of bad weather.", 
                translation: "Преча на някого да…" 
            }
        ]
    },
    6: {
        vocabulary: [
            { word: "bonus", meaning: "Extra money paid for good work", translation: "бонус" },
            { word: "off sick", meaning: "Not at work because of illness", translation: "болничен" },
            { word: "on maternity/paternity leave", meaning: "Time off work for having/caring for baby", translation: "в отпуск по майчинство/бащинство" },
            { word: "on strike", meaning: "Refusing to work to protest", translation: "в стачка" },
            { word: "resign", meaning: "To officially leave a job", translation: "подавам оставка" },
            { word: "retire", meaning: "To stop working after certain age", translation: "пенсионирам се" },
            { word: "salary", meaning: "Regular payment for work", translation: "заплата" },
            { word: "tip", meaning: "Extra money given for good service", translation: "бакшиш" },
            { word: "unemployed", meaning: "Without a job", translation: "безработен" },
            { word: "wage", meaning: "Payment for work, often hourly/weekly", translation: "работна заплата" }
        ],
        phrasal_verbs: [
            { word: "burn out", meaning: "become exhausted from overwork", translation: "прегарям" },
            { word: "copy in", meaning: "send someone a copy of an email", translation: "копирам (в имейл)" },
            { word: "fill in for", meaning: "do someone's job temporarily", translation: "замествам" },
            { word: "get ahead", meaning: "make progress in your career", translation: "напредвам" },
            { word: "key in", meaning: "enter data using a keyboard", translation: "въвеждам" },
            { word: "lay off", meaning: "end someone's employment because there isn't enough work for them to do", translation: "уволнявам" },
            { word: "take on", meaning: "start to employ someone", translation: "наемам" },
            { word: "work your way up", meaning: "advance in a career gradually", translation: "издигам се" }
        ],
        collocations: [
            { word: "get a placement", meaning: "To get a temporary job or internship, usually for experience", translation: "получавам стаж / назначение" },
            { word: "get fired", meaning: "To lose your job because your employer dismisses you", translation: "уволнен съм" },
            { word: "get lost", meaning: "To not find your way, to become confused about directions", translation: "изгубвам се" },
            { word: "get ready", meaning: "To prepare yourself for something", translation: "подготвям се" },
            { word: "get the impression", meaning: "To form an opinion or feeling about something or someone", translation: "оставам с впечатлението" },
            { word: "get the sack", meaning: "To be dismissed from a job (informal)", translation: "уволнен съм / получавам „кошницата“" },
            { word: "get upset", meaning: "To become unhappy, worried, or angry", translation: "разстройвам се" },
            { word: "go abroad", meaning: "To travel to another country", translation: "отивам в чужбина" },
            { word: "go bankrupt", meaning: "To lose all your money and financial resources, especially in business", translation: "фалирам" },
            { word: "go crazy", meaning: "To become very angry, excited, or enthusiastic", translation: "полудявам" },
            { word: "go missing", meaning: "To disappear or not be found", translation: "изчезвам" },
            { word: "go quiet", meaning: "To stop talking or making noise", translation: "притихвам" }
        ],
        word_formation: [
            { 
                word: "employ (v)", 
                derivatives: [
                    "(un)employed (adj)",
                    "employer (n)",
                    "employee (n)",
                    "(un)employment (n)"
                ]
            },
            { 
                word: "finance (v,n)", 
                derivatives: [
                    "financial (adj)",
                    "financially (adv)"
                ]
            },
            { 
                word: "friend (n)", 
                derivatives: [
                    "(un)friendly (adj)",
                    "friendship (n)"
                ]
            },
            { 
                word: "neighbour (n)", 
                derivatives: [
                    "neighbourly (adj)",
                    "neighbourhood (n)"
                ]
            },
            { 
                word: "poor (adj)", 
                derivatives: [
                    "poorly (adv)",
                    "poverty (n)",
                    "poorness (n)"
                ]
            },
            { 
                word: "satisfy (v)", 
                derivatives: [
                    "dissatisfy (v)",
                    "(un)satisfying (adj)",
                    "(un)satisfactory (adj)",
                    "(dis)satisfaction (n)"
                ]
            },
            { 
                word: "vary (v)", 
                derivatives: [
                    "various (adj)",
                    "(in)variable (adj)",
                    "varying (adj)",
                    "varied (adj)",
                    "variation (n)",
                    "variety (n)",
                    "invariably (adv)"
                ]
            },
            { 
                word: "volunteer (v,n)", 
                derivatives: [
                    "(in)voluntary (adj)",
                    "(in)voluntarily (adv)"
                ]
            }
        ]
    },
    7: {
        vocabulary: [
            { word: "abstract", meaning: "Art or ideas without realistic forms", translation: "абстрактен" },
            { word: "auction", meaning: "Event where items sold to highest bidder", translation: "търг, наддаване" },
            { word: "choreographer", meaning: "Person who designs dance routines", translation: "хореограф" },
            { word: "conductor", meaning: "Person who leads orchestra or choir", translation: "диригент" },
            { word: "exhibition", meaning: "Public display of art or items", translation: "изложба" },
            { word: "illustration", meaning: "Pictures or drawings used to explain text", translation: "илюстрация" }
        ],
        phrasal_verbs: [
            { word: "draw up", meaning: "prepare a plan or document", translation: "изготвям" },
            { word: "edit out", meaning: "remove part of something during editing", translation: "премахвам (при редакция)" },
            { word: "grow on", meaning: "start to like more", translation: "започвам да харесвам" },
            { word: "sketch out", meaning: "make a quick plan or drawing with few details", translation: "нахвърлям (план)" },
            { word: "tear up", meaning: "rip into pieces", translation: "накъсвам" },
            { word: "turn out", meaning: "happen in a particular way", translation: "оказва се" }
        ],
        collocations: [
            { word: "balancing act", meaning: "A situation requiring careful management of different responsibilities", translation: "умело съчетаване / балансиране" },
            { word: "be a difficult/hard act to follow", meaning: "Someone or something so good that it's hard for the next person/thing to compare", translation: "трудно/невъзможно за надминаване" },
            { word: "behind the scenes", meaning: "Secretly, without the public knowing", translation: "зад кулисите / скрито от погледа" },
            { word: "blank canvas", meaning: "A fresh start with no restrictions", translation: "празно платно / ново начало" },
            { word: "play a part/role (in doing sth)", meaning: "To contribute to achieving something", translation: "играя роля / имам принос (в нещо)" },
            { word: "take centre stage", meaning: "To be the focus of attention", translation: "в центъра на вниманието" }
        ],
        word_formation: [
            { 
                word: "access (v,n)", 
                derivatives: [
                    "accessibility (n)",
                    "(in)accessible (adj)"
                ]
            },
            { 
                word: "attract (v)", 
                derivatives: [
                    "(un)attractive (adj)",
                    "attraction (n)",
                    "attractively (adv)"
                ]
            },
            { 
                word: "beauty (n)", 
                derivatives: [
                    "beautiful (adj)",
                    "beautifully (adv)",
                    "beautify (v)",
                    "beautician (n)"
                ]
            },
            { 
                word: "doubt (n)", 
                derivatives: [
                    "doubtful (adj)",
                    "doubtfully (adv)",
                    "doubtless (adj)",
                    "(un)doubted (adj)",
                    "undoubtedly (adv)"
                ]
            },
            { 
                word: "ease (n)", 
                derivatives: [
                    "(un)easy (adj)",
                    "(un)easily (adv)"
                ]
            },
            { 
                word: "equip (v)", 
                derivatives: [
                    "equipment (n)",
                    "(un)equipped (adj)"
                ]
            },
            { 
                word: "mass (n)", 
                derivatives: [
                    "massive (adj)",
                    "massively (adv)"
                ]
            },
            { 
                word: "patience (n)", 
                derivatives: [
                    "patient (n)",
                    "(im)patient (adj)"
                ]
            }
        ]
    },
    8: {
        vocabulary: [
            { word: "benefit", meaning: "An advantage or profit gained from something", translation: "полза" },
            { word: "industry", meaning: "Economic activity concerned with manufacturing", translation: "индустрия" },
            { word: "live", meaning: "To be alive / to reside", translation: "живея" },
            { word: "ordinary", meaning: "With no special features; normal", translation: "обикновен" },
            { word: "origin", meaning: "The point where something begins", translation: "произход" },
            { word: "signify", meaning: "To be a sign of; to mean", translation: "означавам" },
            { word: "storm", meaning: "Violent weather with strong winds and rain", translation: "буря" },
            { word: "tradition", meaning: "A custom or belief passed through generations", translation: "традиция" }
        ],
        phrasal_verbs: [
            { word: "call for", meaning: "require or demand something", translation: "изисквам" },
            { word: "chop down", meaning: "cut a tree to the ground", translation: "отсичам" },
            { word: "clean up", meaning: "make a place clean and tidy", translation: "разчиствам" },
            { word: "die out", meaning: "become less common then disappear", translation: "изчезвам" },
            { word: "do away with", meaning: "get rid of something", translation: "премахвам" },
            { word: "run out", meaning: "have none left", translation: "свършвам" },
            { word: "throw away", meaning: "get rid of something that you no longer need or want", translation: "изхвърлям" },
            { word: "wipe out", meaning: "destroy completely", translation: "унищожавам" }
        ],
        word_formation: [
            { word: "benefit (v,n)", derivatives: ["beneficial (adj)", "benefactor (n)"] },
            { word: "industry (n)", derivatives: ["industrial (adj)", "industrially (adv)"] },
            { word: "live (v,adj,adv)", derivatives: ["life (n)", "alive (adj)", "living (adj)", "lively (adj)"] },
            { word: "ordinary (adj)", derivatives: ["extraordinary (adj)", "ordinariness (n)", "(extra)ordinarily (adv)"] },
            { word: "origin (n)", derivatives: ["originate (v)", "(un)original (adj)", "originally (adv)"] },
            { word: "signify (v)", derivatives: ["(in)significant (adj)", "(in)significantly (adv)", "(in)significance (n)"] },
            { word: "storm (n)", derivatives: ["stormy (adj)"] },
            { word: "tradition (n)", derivatives: ["(un)traditional (adj)", "(un)traditionally (adv)"] }
        ],
        word_patterns: [
            { word: "affected by", example: "Were you affected by the recent floods?", translation: "Засегнат от…" },
            { word: "exposed to", example: "Young children shouldn't be exposed to cigarette smoke.", translation: "Изложен на…" },
            { word: "harmful to", example: "Building another airport will be very harmful to the local environment.", translation: "Вреден за…" },
            { word: "protected from", example: "Elephants need to be protected from local hunters.", translation: "Защитен от…" },
            { word: "threatened by", example: "The local wildlife is threatened by pollution from factories.", translation: "Застрашен от…" },
            { word: "waste of", example: "Trying to explain something to Harry is a waste of time because he never listens.", translation: "Загуба на…" }
        ]
    },
    9: {
        vocabulary: [
            { word: "able", meaning: "Having the power or skill to do something", translation: "способен" },
            { word: "appear", meaning: "To come into sight; to seem", translation: "появявам се" },
            { word: "know", meaning: "To be aware of through learning or experience", translation: "зная" },
            { word: "lonely", meaning: "Sad because one has no friends or company", translation: "самотен" },
            { word: "speak", meaning: "To say words; to talk", translation: "говоря" },
            { word: "surround", meaning: "To be all around something", translation: "заобикалям" },
            { word: "think", meaning: "To have an opinion or idea", translation: "мисля" },
            { word: "vary", meaning: "To differ or change", translation: "различавам се" }
        ],
        phrasal_verbs: [
            { word: "bring up", meaning: "mention a topic", translation: "повдигам (тема)" },
            { word: "flick through", meaning: "quickly look through pages", translation: "прелиствам" },
            { word: "get across", meaning: "successfully communicate an idea", translation: "изразявам ясно" },
            { word: "go on", meaning: "talk more than necessary and become boring", translation: "дърдоря" },
            { word: "put forward", meaning: "suggest an idea", translation: "предлагам" },
            { word: "read up about", meaning: "research to better improve your knowledge of something", translation: "проучвам" },
            { word: "spell out", meaning: "explain in detail", translation: "обяснявам подробно" },
            { word: "talk through", meaning: "discuss something thoroughly", translation: "обсъждам" }
        ],
        collocations: [
            { word: "say hello/goodbye/goodnight", meaning: "To greet or bid farewell to someone", translation: "казвам здравей/сбогом/лека нощ" },
            { word: "say sorry", meaning: "To apologize", translation: "извинявам се" },
            { word: "speak against / in favour of sth", meaning: "To express opposition or support for something", translation: "говори против / в подкрепа на нещо" },
            { word: "speak for yourself", meaning: "To express your own opinion", translation: "говори за себе си" },
            { word: "speak well/highly of sb", meaning: "To praise someone", translation: "говоря добре/високо за някого" },
            { word: "speak your mind", meaning: "To say exactly what you think", translation: "казвам каквото мисля" },
            { word: "tell a joke", meaning: "To recount a humorous story", translation: "разказвам виц" },
            { word: "tell a lie / the truth", meaning: "To say something false / true", translation: "лъжа / казвам истината" },
            { word: "tell a story", meaning: "To recount events or a tale", translation: "разказвам история" },
            { word: "tell sb a secret", meaning: "To share confidential information", translation: "доверявам тайна на някого" },
            { word: "tell the difference between things", meaning: "To recognize how two things are not the same", translation: "различавам нещо от нещо" },
            { word: "tell the time", meaning: "To read or indicate the time", translation: "разпознавам часа / казвам колко е часът" }
        ],
        word_formation: [
            { word: "able (adj)", derivatives: ["unable (adj)", "(in)capable (adj)", "disabled (adj)", "(dis/in)ability (n)", "capability (n)"] },
            { word: "appear (v)", derivatives: ["disappear (v)", "(dis)appearance (n)", "apparent (adj)", "apparently (adv)"] },
            { word: "know (v)", derivatives: ["knowledge (n)", "(un)knowledgeable (adj)", "(un)known (adj)", "(un)knowing (adj)", "(un)knowingly (adv)"] },
            { word: "lonely (adj)", derivatives: ["loneliness (n)"] },
            { word: "speak (v)", derivatives: ["speaker (n)", "speech (n)", "speechless (adj)", "(un)spoken (adj)", "unspeakable (adj)"] },
            { word: "surround (v)", derivatives: ["surroundings (n)", "surrounding (adj)"] },
            { word: "think (v)", derivatives: ["thinker (n)", "thought (n)", "thinking (n)", "(un)thinking (adj)", "thoughtful (adj)", "thoughtless (adj)", "(un)thinkingly (adv)", "thoughtfully (adv)", "thoughtlessly (adv)"] },
            { word: "vary (v)", derivatives: ["various (adj)", "variable (n)", "(in)variable (adj)", "varying (adj)", "varied (adj)", "variation (n)", "variety (n)", "invariably (adv)"] }
        ],
        word_patterns: [
            { word: "accuse sb of (-ing)", example: "The police accused him of stealing the car.", translation: "Обвинявам някого в…" },
            { word: "apologise for (-ing)", example: "I apologised for being late.", translation: "Извинявам се за…" },
            { word: "blame sb for (-ing)", example: "Don't blame me for forgetting to bring the tickets!", translation: "Обвинявам някого за…" },
            { word: "complain about (-ing)", example: "She's always complaining about having too much work to do.", translation: "Оплаквам се от…" },
            { word: "congratulate sb on (-ing)", example: "I'd like to congratulate you on passing all your exams.", translation: "Поздравявам някого за…" },
            { word: "discourage sb from (-ing)", example: "My parents tried to discourage me from becoming an actor.", translation: "Обезсърчавам някого от…" },
            { word: "forgive sb for (-ing)", example: "Please forgive me for not writing to you sooner.", translation: "Прощавам на някого за…" },
            { word: "suspect sb of (-ing)", example: "The police suspected him of lying.", translation: "Подозирам някого в…" },
            { word: "thank sb for (-ing)", example: "I'd like to thank you for inviting me to your party.", translation: "Благодаря на някого за…" },
            { word: "warn sb against (-ing)", example: "The teacher warned us against using our phones in the exam.", translation: "Предупреждавам някого против…" }
        ]
    },
    10: {
        vocabulary: [
            { word: "bonus", meaning: "Extra money paid for good work", translation: "бонус" },
            { word: "salary", meaning: "Regular payment for work", translation: "заплата" },
            { word: "tip", meaning: "Extra money given for good service", translation: "бакшиш" },
            { word: "wage", meaning: "Payment for work, often hourly/weekly", translation: "работна заплата" }
        ],
        collocations: [
            { word: "do business with", meaning: "To trade or work with someone", translation: "правя бизнес с / работя с" },
            { word: "get a bargain", meaning: "To buy something at a lower price than usual", translation: "правя изгодна покупка" },
            { word: "go bankrupt", meaning: "To lose all your money and financial resources", translation: "фалирам" },
            { word: "make a fortune", meaning: "To earn a very large amount of money", translation: "забогатявам" },
            { word: "make a living", meaning: "To earn enough money to support oneself", translation: "изкарвам прехраната си" },
            { word: "make a loss", meaning: "To lose money in business or trade", translation: "претърпявам загуба" },
            { word: "make a profit", meaning: "To earn money after all expenses have been paid", translation: "печеля печалба" },
            { word: "make a purchase", meaning: "To buy something", translation: "правя покупка" }
        ],
        phrasal_verbs: [
            { word: "carry on", meaning: "continue doing something", translation: "продължавам" },
            { word: "decide on", meaning: "choose after thinking", translation: "решавам се" },
            { word: "pick on", meaning: "bully or treat unfairly", translation: "заяждам се" },
            { word: "press on", meaning: "continue with determination", translation: "настоявам" },
            { word: "put on", meaning: "make a machine or electrical piece of equipment start working", translation: "включвам" },
            { word: "sleep on", meaning: "delay a decision until the next day", translation: "отлагам решението" },
            { word: "start on", meaning: "begin to criticize someone", translation: "нахвърлям се" },
            { word: "switch on", meaning: "activate (usually electronics)", translation: "включвам" }
        ],
        word_formation: [
            { 
                word: "desire (v,n)", 
                derivatives: [
                    "(un)desirable (adj)"
                ]
            },
            { 
                word: "economy (n)", 
                derivatives: [
                    "economise (v)",
                    "economic (adj)",
                    "(un)economical (adj)",
                    "economically (adv)"
                ]
            },
            { 
                word: "grow (v)", 
                derivatives: [
                    "growing (adj)",
                    "grown (adj)",
                    "growth (n)"
                ]
            },
            { 
                word: "nation (n)", 
                derivatives: [
                    "national (adj)",
                    "nationality (n)"
                ]
            },
            { 
                word: "revolution (n)", 
                derivatives: [
                    "revolutionary (adj)",
                    "revolt (v,n)",
                    "revolting (adj)",
                    "revolve (v)"
                ]
            },
            { 
                word: "stimulating (adj)", 
                derivatives: [
                    "stimulated (adj)",
                    "stimulate (v)",
                    "stimulus (n)",
                    "stimulation (n)"
                ]
            },
            { 
                word: "strong (adj)", 
                derivatives: [
                    "strength (n)",
                    "strongly (adv)"
                ]
            },
            { 
                word: "supply (v,n)", 
                derivatives: [
                    "supplier (n)"
                ]
            }
        ]
    },
    11: {
        vocabulary: [
            { word: "blackboard", meaning: "Dark board for writing with chalk", translation: "черна дъска" },
            { word: "calculator", meaning: "Device for mathematical calculations", translation: "калкулатор" },
            { word: "projector", meaning: "Device that shows images on a screen", translation: "проектор" },
            { word: "whiteboard", meaning: "White board for writing with markers", translation: "бяла дъска" }
        ],
        phrasal_verbs: [
            { word: "check out", meaning: "leave and pay (e.g., hotel)", translation: "освобождавам (стая)" },
            { word: "drop off", meaning: "stop to let someone leave usually from a vehicle", translation: "оставям" },
            { word: "get away with", meaning: "escape blame or punishment", translation: "измъквам се" },
            { word: "get away", meaning: "go somewhere for rest or for holiday", translation: "отивам на почивка" },
            { word: "head for", meaning: "move towards a place", translation: "отправям се" },
            { word: "pick up", meaning: "collect often in a vehicle", translation: "вземам" },
            { word: "see off", meaning: "say goodbye at a departure point", translation: "изпращам" },
            { word: "set out", meaning: "begin a journey", translation: "потеглям" },
            { word: "turn round", meaning: "go back in the opposite direction", translation: "обръщам се" }
        ],
        collocations: [
            { word: "catch a bus/train/plane", meaning: "To get on public transport", translation: "хващам автобус/влак/самолет" },
            { word: "get a bus/train/plane", meaning: "To travel by public transport", translation: "пътувам с автобус/влак/самолет" },
            { word: "get in a car/taxi", meaning: "To enter a vehicle", translation: "качвам се в кола/такси" },
            { word: "get off a bus/train/plane", meaning: "To leave public transport", translation: "слизам от автобус/влак/самолет" },
            { word: "get on a bus/train/plane", meaning: "To board public transport", translation: "качвам се на автобус/влак/самолет" },
            { word: "get out of a car/taxi", meaning: "To exit a vehicle", translation: "слизам от кола/такси" },
            { word: "go by bus/train/plane/car", meaning: "To travel using a mode of transport", translation: "пътувам с автобус/влак/самолет/кола" },
            { word: "go on foot", meaning: "To walk", translation: "пътувам пеш" },
            { word: "miss a bus/train/plane", meaning: "To arrive too late to catch transport", translation: "закъснявам за автобус/влак/самолет" },
            { word: "ride a bike/horse", meaning: "To travel on a bicycle or horse", translation: "карам велосипед/кон" },
            { word: "take a bus/train/plane/taxi", meaning: "To use public transport or taxi", translation: "вземам автобус/влак/самолет/такси" }
        ],
        word_formation: [
            { word: "active (adj)", derivatives: ["inactive (adj)", "act (v)", "(in)action (n)", "(in)activity (n)", "(de)activate (v)", "activated (adj)", "activation (n)"] },
            { word: "apply (v)", derivatives: ["application (n)", "applied (adj)"] },
            { word: "arrange (v)", derivatives: ["arrangement (n)", "(pre)arranged (adj)"] },
            { word: "help (v,n)", derivatives: ["(un)helpful (adj)", "helpless (adj)", "helplessness (n)"] },
            { word: "huge (adj)", derivatives: ["hugeness (n)", "hugely (adv)"] },
            { word: "meaning (n)", derivatives: ["mean (v)", "means (n)", "meaningful (adj)", "meaningless (adj)", "meaningfully (adv)"] },
            { word: "participate (v)", derivatives: ["participant (n)", "participation (n)", "(un)participative (adj)"] },
            { word: "value (v,n)", derivatives: ["undervalue (v)", "overvalue (v)", "evaluate (v)", "(in)valuable (adj)", "evaluation (n)", "valuables (n)", "valuation (n)"] }
        ],
        word_patterns: [
            { word: "crowded with", example: "The town centre was so crowded with shoppers that we decided to go home.", translation: "Препълнен с…" },
            { word: "do about (-ing)", example: "What are we going to do about planning the party?", translation: "Правя нещо относно…" },
            { word: "interfere with", example: "I watched your bags the whole time – no-one's interfered with them.", translation: "Намесвам се в…" },
            { word: "keen on (-ing)", example: "I'm really keen on cycling, but I don't like playing team sports.", translation: "Харесвам…" },
            { word: "look forward to (-ing)", example: "I'm really looking forward to going on holiday next week.", translation: "Очаквам с нетърпение…" },
            { word: "point in (-ing)", example: "There's no point in complaining – it won't change anything.", translation: "Смисъл от…" },
            { word: "separated from", example: "I got separated from Helen at the concert and it took me ages to find her again.", translation: "Отделен от…" },
            { word: "upset about (-ing)", example: "Don't get upset about having to change your travel plans, these things happen.", translation: "Разстроен за…" },
            { word: "useful for (-ing)", example: "This app's really useful for finding bargains nearby.", translation: "Полезен за…" },
            { word: "valid for", example: "This exam certificate is valid for three years.", translation: "Валиден за…" },
            { word: "warn sb about (-ing)", example: "I've warned you about being late before. If it happens again, you'll be in real trouble.", translation: "Предупреждавам някого за…" }
        ]
    },
    12: {
        vocabulary: [
            { word: "assessment", meaning: "Evaluation of student performance", translation: "оценяване" },
            { word: "feedback", meaning: "Comments about performance", translation: "обратна връзка" },
            { word: "marking", meaning: "Grading student work", translation: "оценяване на работи" },
            { word: "report", meaning: "Written account of progress", translation: "доклад" }
        ],
        phrasal_verbs: [
            { word: "cut off", meaning: "stop supply or connection", translation: "прекъсвам" },
            { word: "finish off", meaning: "complete the last part", translation: "довършвам" },
            { word: "log off", meaning: "disconnect from a computer system", translation: "излизам (от система)" },
            { word: "rope off", meaning: "block access with a rope", translation: "заграждам с въже" },
            { word: "set off", meaning: "make something explode", translation: "взривявам" },
            { word: "shave off", meaning: "remove hair with a razor", translation: "бръсна" },
            { word: "spark off", meaning: "cause something to begin suddenly", translation: "разпалвам" },
            { word: "wipe off", meaning: "remove by cleaning", translation: "изтривам" }
        ],
        idioms: [
            { word: "keep sight of", meaning: "To remain focused on your goals", translation: "Запазвам предвид целите си" },
            { word: "keep your head", meaning: "To stay calm under pressure", translation: "Запазвам спокойствие" },
            { word: "keep your word", meaning: "To do what you promised", translation: "Спазвам думата си" },
            { word: "lose track of", meaning: "To forget or be unaware of time or events", translation: "Изгубвам представа за…" },
            { word: "lose your nerve", meaning: "To become afraid or anxious", translation: "Изпадам в страх/паника" },
            { word: "lose your temper", meaning: "To become angry suddenly", translation: "Изпадам в гняв" }
        ],
        word_formation: [
            { 
                word: "able (adj)", 
                derivatives: [
                    "unable (adj)",
                    "(in)capable (adj)",
                    "disabled (adj)",
                    "(dis/in)ability (n)",
                    "capability (n)"
                ]
            },
            { 
                word: "accomplish (v)", 
                derivatives: [
                    "accomplishment (n)",
                    "(un)accomplished (adj)",
                    "accomplishable (adj)"
                ]
            },
            { 
                word: "capable (adj)", 
                derivatives: [
                    "incapable (adj)",
                    "(in)capability (n)",
                    "(in)capacity (n)"
                ]
            },
            { 
                word: "celebrate (v)", 
                derivatives: [
                    "celebration (n)",
                    "celebrated (adj)",
                    "celebrity (n)"
                ]
            },
            { 
                word: "child (n)", 
                derivatives: [
                    "children (n)",
                    "childish (adj)",
                    "childlike (adj)",
                    "childless (adj)",
                    "childhood (n)"
                ]
            },
            { 
                word: "mathematics (n)", 
                derivatives: [
                    "maths (n)",
                    "mathematical (adj)",
                    "mathematician (n)",
                    "mathematically (adv)"
                ]
            },
            { 
                word: "program (v,n)", 
                derivatives: [
                    "programmer (n)",
                    "programming (n)",
                    "programmable (adj)"
                ]
            },
            { 
                word: "wide (adj)", 
                derivatives: [
                    "width (n)",
                    "widen (v)",
                    "widely (adv)"
                ]
            }
        ]
    }
};

// Circle types for each unit
const circleTypes = {
    vocabulary: "Topic Vocabulary",
    phrasal_verbs: "Phrasal Verbs", 
    collocations: "Collocations",
    word_formation: "Word Formation",
    word_patterns: "Word Patterns",
    idioms: "Idioms"
};

// Progress tracking
let userProgress = JSON.parse(localStorage.getItem('flashcardProgress')) || {};

// Initialize progress for all units and circles
function initializeProgress() {
    for (let unit = 1; unit <= 12; unit++) {
        if (!userProgress[unit]) {
            userProgress[unit] = {};
        }
        
        // Check which circle types exist for this unit
        if (flashcardData[unit]) {
            Object.keys(flashcardData[unit]).forEach(circleType => {
                if (!userProgress[unit][circleType]) {
                    userProgress[unit][circleType] = {
                        completions: 0
                    };
                }
            });
        }
    }
    saveProgress();
}

function saveProgress() {
    localStorage.setItem('flashcardProgress', JSON.stringify(userProgress));
}

function getCompletionCount(unit, circleType) {
    const progress = userProgress[unit] && userProgress[unit][circleType];
    if (!progress) return 0;
    return progress.completions;
}

function getProgressPercentage(unit, circleType) {
    const progress = userProgress[unit] && userProgress[unit][circleType];
    if (!progress) return 0;
    return Math.min(100, (progress.completions / 5) * 100);
}
