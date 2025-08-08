import {
  DailyReturnInspirationEnum,
  DailyTimeInvestmentEnum,
  DesiredLearningEnum,
  DiscomfortAreaEnum,
  DontWantInProcessEnum,
  EnergyDrainTypeEnum,
  FeelingAliveMomentEnum,
  InfoProcessingStyleEnum,
  LivingOwnLifeEnum,
  MorningFeelingTypeEnum,
  SixMonthsChangeEnum,
  SupportStyleEnum,
  TriedToChangeTypeEnum,
  TypicalDayTypeEnum,
} from "./constants";

export const whereAreYouNow = {
  typicalDayOptions: [
    {
      value: TypicalDayTypeEnum.STRUCTURED_BUT_EXHAUSTING,
      label: "Clear and structured, but exhausting",
    },
    {
      value: TypicalDayTypeEnum.CHAOTIC_HARD_TO_FOCUS,
      label: "Chaotic, hard to focus",
    },
    {
      value: TypicalDayTypeEnum.MONOTONOUS_LACKING_DRIVE,
      label: "Monotonous, lacking drive",
    },
    {
      value: TypicalDayTypeEnum.FULFILLING_BUT_LOSING_CONTROL,
      label: "Fulfilling, but I'm losing control",
    },
    {
      value: TypicalDayTypeEnum.NOT_MY_LIFE,
      label: "I don't feel like I'm living my life",
    },
  ],
  morningFeelingOptions: [
    {
      value: MorningFeelingTypeEnum.DESIRE_TO_CHANGE_NO_IDEA,
      label: "A desire to change things, but no idea where to start",
    },
    {
      value: MorningFeelingTypeEnum.TENSION_OR_TIREDNESS,
      label: "Tension or tiredness even before the day begins",
    },
    {
      value: MorningFeelingTypeEnum.INSPIRATION_THEN_ROUTINE,
      label: "Inspiration that quickly fades into routine",
    },
    {
      value: MorningFeelingTypeEnum.NO_REASON_TO_GET_UP,
      label: "No clear reason to get up",
    },
    {
      value: MorningFeelingTypeEnum.CALM_AND_STABILITY_RARE,
      label: "Calm and stability (rare, but it happens)",
    },
  ],
  energyDrainOptions: [
    {
      value: EnergyDrainTypeEnum.SHOULD_INSTEAD_OF_WANT,
      label: "Endless “shoulds” instead of “wants”",
    },
    {
      value: EnergyDrainTypeEnum.INFO_OVERLOAD_AND_EXPECTATIONS,
      label: "Information overload and others' expectations",
    },
    {
      value: EnergyDrainTypeEnum.CONSTANT_PROCRASTINATION,
      label: "Constant procrastination of what's important",
    },
    {
      value: EnergyDrainTypeEnum.LACK_OF_CONNECTION_OR_SUPPORT,
      label: "Lack of deep relationships or support",
    },
    {
      value: EnergyDrainTypeEnum.PERSONAL_UNFULFILLMENT,
      label: "A sense of personal unfulfillment",
    },
  ],
  feelingAliveMomentOptions: [
    {
      value: FeelingAliveMomentEnum.CREATING_SOMETHING_MEANINGFUL,
      label: "While creating something meaningful",
    },
    {
      value: FeelingAliveMomentEnum.PEACEFUL_SOLITUDE,
      label: "In peaceful solitude",
    },
    {
      value: FeelingAliveMomentEnum.FELT_UNDERSTOOD_IN_CONVERSATION,
      label: "In a conversation where I felt understood",
    },
    {
      value: FeelingAliveMomentEnum.MOMENT_OF_RISK_OR_CHANGE,
      label: "In a moment of risk or change",
    },
    {
      value: FeelingAliveMomentEnum.DONT_REMEMBER_EVERYTHING_BLURS,
      label: "I don't remember — everything blurs together",
    },
  ],
  triedToChangeOptions: [
    {
      value: TriedToChangeTypeEnum.LISTENED_AND_REFLECTED_BUT_STOPPED,
      label: "I listened to myself and reflected, but stopped",
    },
    {
      value: TriedToChangeTypeEnum.TRIED_SYSTEMS_BUT_DIDNT_STICK,
      label: "Tried systems — but they didn't stick",
    },
    {
      value: TriedToChangeTypeEnum.READ_BUT_APPLIED_LITTLE,
      label: "Read a lot, but applied little",
    },
    {
      value: TriedToChangeTypeEnum.WENT_TO_THERAPY_NO_CLARITY,
      label: "Went to therapy, but haven't reached clarity yet",
    },
    {
      value: TriedToChangeTypeEnum.DELAYED_CHANGES_NO_TIME_OR_ENERGY,
      label: "Delayed changes — lacked time or energy",
    },
  ],
};

export const whereDoYouWantToGo = {
  livingOwnLifeOptions: [
    {
      value: LivingOwnLifeEnum.INNER_DECISIONS,
      label: "Making decisions from within, not from outside pressure",
    },
    {
      value: LivingOwnLifeEnum.MEANINGFUL_DAYS,
      label: "Feeling that my days have meaning and direction",
    },
    {
      value: LivingOwnLifeEnum.TRUE_TO_SELF,
      label: "Being myself without self-betrayal",
    },
    {
      value: LivingOwnLifeEnum.TIME_AND_ENERGY_FOR_WHAT_MATTERS,
      label: "Having time and energy for what matters",
    },
    {
      value: LivingOwnLifeEnum.CONNECTED_TO_NEEDS_AND_ACTIONS,
      label: "Staying connected to my needs and actions",
    },
  ],
  sixMonthsVisionOptions: [
    {
      value: SixMonthsChangeEnum.CLARITY_AND_PURPOSE,
      label: "I know what I'm doing and why",
    },
    {
      value: SixMonthsChangeEnum.ALIGNED_SCHEDULE,
      label: "My schedule is aligned with me",
    },
    {
      value: SixMonthsChangeEnum.CALM_UNDER_PRESSURE,
      label: "I'm calm and collected — even in challenges",
    },
    {
      value: SixMonthsChangeEnum.NOT_AFRAID_TO_START_NEW,
      label: "I'm not afraid to start something new",
    },
    {
      value: SixMonthsChangeEnum.INNER_SUPPORT,
      label: "I feel inner support and don't constantly seek it from others",
    },
  ],
  discomfortAreasOptions: [
    {
      value: DiscomfortAreaEnum.WORK_NOT_MINE,
      label: "Work / Fulfillment: feels not mine, but I have to",
    },
    {
      value: DiscomfortAreaEnum.PERSONAL_DISCONNECTION,
      label: "Personal life: disconnection, conflict, isolation",
    },
    {
      value: DiscomfortAreaEnum.INTERNAL_CHAOS,
      label: "Internal: chaotic thoughts, lack of focus, self-criticism",
    },
    {
      value: DiscomfortAreaEnum.BEHAVIORAL_PATTERNS,
      label:
        "Behavior: procrastination, emotional breakdowns, emotional eating",
    },
    {
      value: DiscomfortAreaEnum.GENERAL_DISALIGNMENT,
      label: "General state: like I'm living someone else's life",
    },
  ],
  desiredLearningOptions: [
    {
      value: DesiredLearningEnum.PRIORITIZE_CONFIDENTLY,
      label: "Confidently set priorities",
    },
    {
      value: DesiredLearningEnum.HANDLE_EMOTIONS,
      label: "Handle emotions without breaking down",
    },
    {
      value: DesiredLearningEnum.SELF_SUPPORT,
      label: "Build self-support instead of relying on others",
    },
    {
      value: DesiredLearningEnum.ACT_FROM_MEANING,
      label: "Act from meaning, not anxiety",
    },
    {
      value: DesiredLearningEnum.STRATEGIC_VISION_NO_PRESSURE,
      label: "Have a strategic vision — without pressure",
    },
  ],
};

export const formatAndWorkStyle = {
  infoProcessingStyleOptions: [
    {
      value: InfoProcessingStyleEnum.DIALOGUES_AND_QUESTIONS,
      label: "Through dialogues and questions",
    },
    {
      value: InfoProcessingStyleEnum.VISUAL_MAPS_AND_FLOWCHARTS,
      label: "Through visual maps and flowcharts",
    },
    {
      value: InfoProcessingStyleEnum.CLEAR_LISTS_AND_POINTS,
      label: "Through clear lists and bullet points",
    },
    {
      value: InfoProcessingStyleEnum.STORIES_AND_METAPHORS,
      label: "Through stories and metaphors",
    },
  ],
  supportStyleOptions: [
    {
      value: SupportStyleEnum.GENTLE_REFLECTION_INVITE,
      label: "Gently, as invitations to reflect",
    },
    {
      value: SupportStyleEnum.DIRECT_CHALLENGE,
      label: "Directly, with clarity and challenge",
    },
    {
      value: SupportStyleEnum.STRUCTURE_AND_TRACKING,
      label: "Through structure and tracking",
    },
    {
      value: SupportStyleEnum.INSPIRATION_AND_EXAMPLES,
      label: "Through inspiration and examples",
    },
  ],
  dailyTimeInvestmentOptions: [
    {
      value: DailyTimeInvestmentEnum.DEEP_PAUSE_5_MIN,
      label: "5 minutes for a deep pause",
    },
    {
      value: DailyTimeInvestmentEnum.SELF_REFLECTION_10_15_MIN,
      label: "10–15 minutes for daily self-reflection",
    },
    {
      value: DailyTimeInvestmentEnum.DIRECTIONAL_WORK_20_30_MIN,
      label: "20–30 minutes for directional work",
    },
    {
      value: DailyTimeInvestmentEnum.VARIES_CONSCIOUSLY_READY,
      label: "It varies, but I’m ready to dedicate time consciously",
    },
  ],
  dontWantInProcessOptions: [
    {
      value: DontWantInProcessEnum.FEEL_GUILTY_IF_BEHIND,
      label: "To feel guilty if I fall behind",
    },
    {
      value: DontWantInProcessEnum.FORCED_TO_PROVE,
      label: "To be forced to prove something",
    },
    {
      value: DontWantInProcessEnum.FIXED_OR_PUSHED,
      label: "To be “fixed” or pushed into solutions",
    },
    {
      value: DontWantInProcessEnum.EMPTY_ADVICE_APP,
      label: "Another app with empty advice",
    },
  ],
  dailyReturnInspirationOptions: [
    {
      value: DailyReturnInspirationEnum.FEELING_PROGRESS,
      label: "Feeling personal progress",
    },
    {
      value: DailyReturnInspirationEnum.DEEP_QUESTIONS_INSIGHT,
      label: "Deep questions that offer insight",
    },
    {
      value: DailyReturnInspirationEnum.NON_JUDGMENTAL_SPACE,
      label: "A space without judgment",
    },
    {
      value: DailyReturnInspirationEnum.LIFE_SHIFTING_SURELY,
      label: "Realizing my life is shifting — slowly but surely",
    },
  ],
};
