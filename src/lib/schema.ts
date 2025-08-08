import z from "zod";

export const OnboardingSchema = z.object({
  mainReasonToStart: z
    .string()
    .array()
    .min(1, { message: "Please select at least one value" }),
  mainGoal: z.string({ message: "please select a value" }),
});
