import Svg, { Path, Circle, Rect } from "react-native-svg";

export type IconName =
  | "pin" | "clock" | "phone" | "back"
  | "twitter" | "facebook" | "instagram";

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

const Icon = ({ name, size = 24, color = "#000" }: IconProps) => {
  const box = { width: size, height: size, viewBox: "0 0 24 24" };
  const stroke = {
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "pin":
      return (
        <Svg {...box}>
          <Path
            fill={color}
            d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"
          />
        </Svg>
      );
    case "clock":
      return (
        <Svg {...box}>
          <Circle cx="12" cy="12" r="10" fill={color} />
          <Path
            d="M12 6v6l4 2"
            fill="none"
            stroke="#fff"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "phone":
      return (
        <Svg {...box}>
          <Path
            fill={color}
            d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"
          />
        </Svg>
      );
    case "back":
      return (
        <Svg {...box}>
          <Path d="M15 5l-7 7 7 7" {...stroke} />
        </Svg>
      );
    case "twitter":
      return (
        <Svg {...box}>
          <Path
            fill={color}
            d="M22 5.9c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.8a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.8.1.5 1.6 2 2.8 3.8 2.8A8.3 8.3 0 0 1 2 18.5a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.2z"
          />
        </Svg>
      );
    case "facebook":
      return (
        <Svg {...box}>
          <Path
            fill={color}
            d="M13.5 21v-7h2.3l.4-3h-2.7V9.3c0-.9.3-1.4 1.5-1.4h1.4V5.2c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6V11H8.5v3h2.3v7z"
          />
        </Svg>
      );
    case "instagram":
      return (
        <Svg {...box}>
          <Rect x="4" y="4" width="16" height="16" rx="5" {...stroke} />
          <Circle cx="12" cy="12" r="3.5" {...stroke} />
          <Circle cx="16.8" cy="7.2" r="1" fill={color} />
        </Svg>
      );
    default:
      return null;
  }
};

export default Icon;