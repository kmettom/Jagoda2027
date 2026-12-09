// Shared state for the "Contact" button docking into the fixed nav.
// true  = the hero button has scrolled up to the nav: the copy in the nav shows
// false = the hero button is in its normal place
export const useContactDocked = () => useState("contactDocked", () => false);
