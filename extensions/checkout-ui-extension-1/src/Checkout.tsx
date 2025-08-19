import React, { useEffect, useState } from "react";
import {
  Banner,
  reactExtension,
  BlockStack,
} from "@shopify/ui-extensions-react/checkout";

reactExtension("purchase.checkout.block.render", () => <CountdownTimer />);

function CountdownTimer() {
  const [seconds, setSeconds] = useState(600); 

  useEffect(() => {
    if (seconds <= 0) return;
    const interval = setInterval(() => setSeconds(s => s - 1), 1000);
    return () => clearInterval(interval);
  }, [seconds]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <BlockStack>
      <Banner status="success">
        Jouw bestelling wordt {minutes}:{secs.toString().padStart(2, "0")} vastgehouden.
      </Banner>
    </BlockStack>
  );
}