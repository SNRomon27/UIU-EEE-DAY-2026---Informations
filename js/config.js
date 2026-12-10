/**
 * EEE Day 2026 information site - the ONLY file you need to edit to add or change links.
 *
 * Paste each Google Form / rule book link between the quotes, e.g.
 *     form: 'https://forms.gle/AbCdEf123',
 * Leave a link as '' and the page shows "Coming soon" in its place.
 * Only https:// links are accepted (anything else is ignored and also shown as "Coming soon").
 * Run `npm test` before publishing: it checks every link and logo.
 */
window.SITE_CONFIG = {
  /** Google Form for on-day registration. */
  ON_DAY_FORM: 'https://forms.gle/oW8Jq8kQoeL641G58',

  /** Optional: link to the live registration dashboard. Leave '' to hide the button. */
  DASHBOARD_URL: 'https://snromon27.github.io/UIU-EEE-DAY-2026---Registration-Dashboard/',

  /** The competitions, in poster order. */
  SEGMENTS: [
    {
      title: 'Rob Kicks',
      name: 'Soccer Bot Competition',
      logo: 'assets/logos/rob-kicks.png',
      rulebook: '',
      form: ''
    },
    {
      title: 'Line Follower Robot',
      name: 'Line Following Race',
      logo: 'assets/logos/line-follower.png',
      rulebook: '',
      form: ''
    },
    {
      title: 'Nano Bot Warzone',
      name: 'Nano Battlebot Competition',
      logo: 'assets/logos/nano-bot-warzone.png',
      rulebook: '',
      form: ''
    },
    {
      title: 'VLSI Champs',
      name: 'VLSI Design Competition',
      logo: 'assets/logos/vlsi-champs.png',
      rulebook: '',
      form: 'https://forms.gle/67ZAj6XVZSbF3RVt7'
    },
    {
      title: 'MATLAB: Simulate & Innovate',
      name: 'MATLAB Competition',
      logo: 'assets/logos/matlab.png',
      rulebook: '',
      form: 'https://forms.gle/RswxbgTNdwiSupmGA'
    },
    {
      title: 'Circuit Master',
      name: 'Circuit Solving Competition',
      logo: 'assets/logos/circuit-master.png',
      rulebook: '',
      form: 'https://forms.gle/GLw94zLsno2KcR4X8'
    },
    {
      title: 'Frame & Focus',
      name: 'Mobile Photography Competition',
      logo: 'assets/logos/frame-and-focus.png',
      rulebook: '',
      form: ''
    }
  ]
};
