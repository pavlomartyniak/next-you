import { Button } from "@mui/material";
import React from "react";
import { FcGoogle } from "react-icons/fc";

const GoogleButton = () => {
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
      <FcGoogle size={20} />
      Google
    </Button>
  );
};

export default GoogleButton;
