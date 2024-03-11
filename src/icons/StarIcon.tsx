import { SVGProps, FC } from "react";

export const StarIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg width="24" height="24" viewBox="0 0 24 24" {...props}>
    <path
      d="M12 17.657L18.18 21.387L16.54 14.357L22 9.62703L14.81 9.01703L12 2.38703L9.19 9.01703L2 9.62703L7.46 14.357L5.82 21.387L12 17.657Z"
      fill="black"
    />
  </svg>
);
