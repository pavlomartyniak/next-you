import { Button } from "@mui/material";
import React from "react";
import { BsApple } from "react-icons/bs";

const AppleButton = () => {
  return (
    <Button
      variant="outlined"
      sx={{
        gap: 1,
        fontSize: 14,
        fontWeight: 700,
        width: "100%",
        alignItems: "center",
      }}
    >
      <BsApple size={20} />
      Apple
    </Button>
  );
};

export default AppleButton;
