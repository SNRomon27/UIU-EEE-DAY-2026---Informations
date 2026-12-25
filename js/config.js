/**
 * EEE Day 2026 information site - the ONLY file you need to edit to add or change links.
 *
 * Paste each Google Form / rule book link between the quotes, e.g.
 *     form: 'https://forms.gle/AbCdEf123',
 * Leave a link as '' and the page shows "Coming soon" in its place.
 * Set rulebook: false for a competition that has no rule book: its Register button is centred across both columns.
 * Set status: 'closed' for a competition that has ended: its row gets an "Ended" badge and
 * "Registration closed" replaces the Register button (the rule book stays readable).
 * Set status: 'registration-closed' when only registration has closed (the competition is still to come):
 * "Registration closed" replaces the Register button, with no "Ended" badge.
 * Only https:// links are accepted (anything else is ignored and also shown as "Coming soon").
 * Run `npm test` before publishing: it checks every link and logo.
 */
window.SITE_CONFIG = {
  /** Google Form for on-day registration. */
  ON_DAY_FORM: 'https://forms.gle/oW8Jq8kQoeL641G58',

  /** Optional: link to the live registration dashboard. Leave '' to hide the button. */
  DASHBOARD_URL: '', // button removed; to bring it back paste: https://snromon27.github.io/UIU-EEE-DAY-2026---Registration-Dashboard/

  /** Countdown under the poster. The +06:00 offset pins it to Bangladesh time for every visitor. */
  EVENT: {
    start: '2026-12-26T00:00:00+06:00', // the countdown runs to this moment
    end: '2026-12-27T00:00:00+06:00',   // until here the page says "EEE Day is here"; after it, "thank you"
    timeZone: 'Asia/Dhaka'
  },

  /** Prize pool card next to the countdown. Leave '' to hide the card. */
  PRIZE_POOL: 'BDT 55K',

  /** How many competitions the prize pool covers ("Across 6 competitions" under the amount). */
  PRIZE_COMPETITIONS: 6,

  /** The competitions, in poster order. */
  SEGMENTS: [
    {
      title: 'Rob Kicks',
      name: 'Soccer Bot Competition',
      logo: 'assets/logos/rob-kicks.webp',
      rulebook: 'https://drive.google.com/file/d/1ozPLp5YozsNSpGt2u_fatA_IX-KbmfvR/view?usp=sharing',
      form: 'https://forms.gle/KujqfKrcTunSa9BX9'
    },
    {
      title: 'Line Follower Robot',
      name: 'Line Following Race',
      logo: 'assets/logos/line-follower.webp',
      rulebook: 'https://drive.google.com/file/d/1fNANTWh2ZBB9rUG6AZUhrZ3ekqJz6UgS/view?usp=sharing',
      form: 'https://forms.gle/kAFwCB4UpsvXH8mM8'
    },
    {
      title: 'Nano Bot Warzone',
      name: 'Nano Battlebot Competition',
      logo: 'assets/logos/nano-bot-warzone.webp',
      rulebook: 'https://drive.google.com/file/d/1cYQ8a43PrJPxgwMPoy87fuafPhx_ge2k/view?usp=drivesdk',
      form: 'https://forms.gle/Jwuf82bJpA5JfpLY6'
    },
    {
      title: 'VLSI Champs',
      name: 'VLSI Design Competition',
      logo: 'assets/logos/vlsi-champs.webp',
      rulebook: 'https://drive.google.com/file/d/1pgBlf6D0OlGrl9E2fhllr_lAv3s62jL9/view?usp=sharing',
      form: 'https://forms.gle/67ZAj6XVZSbF3RVt7',
      status: 'closed' // competition finished, registration closed
    },
    {
      title: 'MATLAB: Simulate & Innovate',
      name: 'MATLAB Competition',
      logo: 'assets/logos/matlab.webp',
      rulebook: 'https://drive.google.com/file/d/1sN4nx7TQEXhepZCyGyxUzhDYIe8ISB1y/view?usp=sharing',
      form: 'https://forms.gle/RswxbgTNdwiSupmGA',
      status: 'closed' // competition finished, registration closed
    },
    {
      title: 'Circuit Master',
      name: 'Circuit Solving Competition',
      logo: 'assets/logos/circuit-master.webp',
      rulebook: false, // no rule book for this competition: Register is centred across both columns
      form: 'https://forms.gle/GLw94zLsno2KcR4X8',
      status: 'closed' // competition finished, registration closed
    },
    {
      title: 'Frame & Focus',
      name: 'Mobile Photography Competition',
      logo: 'assets/logos/frame-and-focus.webp',
      rulebook: 'https://drive.google.com/file/d/11Ukm6KthGMj83kw3SgQ92oMzujEqG-L6/view?usp=drivesdk',
      form: 'https://forms.gle/Dk1XRwNjcczoMQSJ9',
      status: 'registration-closed' // registration closed; competition not over yet
    }
  ]
};
