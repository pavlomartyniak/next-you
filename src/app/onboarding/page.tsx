"use client";

import { useState } from "react";
import { Box } from "@mui/material";

import MorningFeelingScreen from "@/components/screens/onboarding/MorningFeelingScreen";
import TypicalDayScreen from "@/components/screens/onboarding/TypicalDayScreen";
import EnergyDrainScreen from "@/components/screens/onboarding/EnergyDrainScreen";
import FeelingAliveMomenScreen from "@/components/screens/onboarding/FeelingAliveMomentScreen";
import TriedToChangeScreen from "@/components/screens/onboarding/TriedToChangeScreen";
import LivingOwnLifeScreen from "@/components/screens/onboarding/LivingOwnLifeScreen";
import SixMonthsChangeScreen from "@/components/screens/onboarding/SixMonthsChangeScreen";
import DiscomfortAreaScreen from "@/components/screens/onboarding/DiscomfortAreasScreen";
import DesiredLearningScreen from "@/components/screens/onboarding/DesiredLearningScreen";
import InfoProcessingScreen from "@/components/screens/onboarding/InfoProcessingScreen";
import DesiredChangeSoonScreen from "@/components/screens/onboarding/DesiredChangeSoonScreen";
import SuppoerStyleScreen from "@/components/screens/onboarding/SupportStyleScreen";
import DailyTimeInvestmentScreen from "@/components/screens/onboarding/DailyTimeInvestmentScreen";
import DontWantInProcessScreen from "@/components/screens/onboarding/DontWantInProcessScreen";
import DailyReturnInspirationScreen from "@/components/screens/onboarding/DailyReturnInspirationScreen";
import GreetingScreen from "@/components/screens/onboarding/GreetingScreen";
import ConclusionScreen from "@/components/screens/onboarding/ConclusionScreen";

export default function OnboardingPage() {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    setStep((prevStep) => Math.min(prevStep + 1, steps.length - 1));
  };

  const handleBack = () => {
    setStep((prevStep) => Math.max(prevStep - 1, 0));
  };

  const steps = [
    //GREETING
    <GreetingScreen nextStep={handleNext} key="onboarding-step-0" />,

    //WHERE ARE YOU NOW
    <TypicalDayScreen nextStep={handleNext} key="onboarding-step-1" />,
    <MorningFeelingScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-2"
    />,
    <EnergyDrainScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-3"
    />,
    <FeelingAliveMomenScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-4"
    />,
    <TriedToChangeScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-5"
    />,

    //WHERE DO YOU WANT TO GO
    <LivingOwnLifeScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-6"
    />,
    <SixMonthsChangeScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-7"
    />,
    <DiscomfortAreaScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-8"
    />,
    <DesiredLearningScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-9"
    />,
    <DesiredChangeSoonScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-10"
    />,

    //FORMAT AND WORK STYLE
    <InfoProcessingScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-11"
    />,
    <SuppoerStyleScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-12"
    />,
    <DailyTimeInvestmentScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-13"
    />,
    <DontWantInProcessScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-14"
    />,
    <DailyReturnInspirationScreen
      nextStep={handleNext}
      prevStep={handleBack}
      key="onboarding-step-15"
    />,

    //CONCLUSIN AND START JOURNEY
    <ConclusionScreen key="onboarding-step-15" />,
  ];

  return (
    <Box
      position="relative"
      minHeight="100dvh"
      width="100vw"
      alignContent="center"
    >
      <Box
        position="absolute"
        bgcolor="success.100"
        width="100%"
        height={8}
        top={0}
      >
        <Box
          height={8}
          bgcolor="success.300"
          width={`${(step / (steps.length - 1)) * 100}%`}
          sx={{
            transition: "width 0.4s ease-in-out",
          }}
        />
      </Box>
      {steps[step]}
    </Box>
  );
}
