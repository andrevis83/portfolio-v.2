import useBreakpoint from "use-breakpoint";

const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
  ultraWide: 1536,
};

export function useBreakpoints() {
  const { breakpoint } = useBreakpoint(BREAKPOINTS, "mobile");

  const breakpoints = {
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isWide: false,
    isUltraWide: false,
  };

  switch (breakpoint) {
    case "mobile":
      return { ...breakpoints, isMobile: true };
    case "tablet":
      return { ...breakpoints, isTablet: true };
    case "desktop":
      return { ...breakpoints, isDesktop: true };
    case "wide":
      return { ...breakpoints, isWide: true };
    case "ultraWide":
      return { ...breakpoints, isUltraWide: true };
    default:
      throw new Error(`The value ${breakpoint} of the breakpoint is not valid`);
  }
}
