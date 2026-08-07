import { ImageBackground } from "react-native";

export const colors = {
  background: ["#005742", "#ffffff", "#005742"] as const,
  glassFill: "#005742",
  glassBorder: "rgb(0, 0, 0)",
  textPrimary: "#000000",
  textSecondary: "rgb(0, 0, 0)",
  accent: "#000000",
};

export const operations = {
  soma: { symbol: "+", label: "Soma", accent: "#d12121" },
  subtracao: { symbol: "−", label: "Subtração", accent: "#3256b9" },
  multiplicacao: { symbol: "×", label: "Multiplicação", accent: "#ff6600" },
  divisao: { symbol: "÷", label: "Divisão", accent: "#9900ff" },
};
