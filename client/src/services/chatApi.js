export const sendChatMessage = async (message) => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    answer: `
# Income Certificate

## 📄 Required Documents

- Aadhaar Card
- Address Proof
- Income Proof

## 💰 Fee

₹20

## ⏳ Timeline

7–15 Working Days
`,
  };
};