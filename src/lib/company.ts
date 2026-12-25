/** The year IKASLĒ started; it counts as year one, so 2026 is the 7th year. */
const FIRST_YEAR = 2020;

export const currentYear = () => new Date().getFullYear();

/** Goes up by one every 1 January, with no edit needed. */
export const yearsOfExperience = () => currentYear() - FIRST_YEAR + 1;

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

/** "Seven", "Eight", … for headings; digits after twelve. */
export const yearsInWords = () => WORDS[yearsOfExperience()] ?? String(yearsOfExperience());

/** Figures shown in both the home hero and the stats cards on the About page. */
export const PROJECTS_K = 200;
export const CUSTOMERS_K = 50;
export const AWARDS = 20;
