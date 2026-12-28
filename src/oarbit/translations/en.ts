// types
import type { LanguageResource } from '@/platform/types';

export default {
  captions: {
    description:
      'Oarbit is an on-board assistant for leisure vessels: a device that answers from your own manuals and keeps the maintenance log.',
    featureLog:
      'Each job you do is recorded as you do it: what, when, which parts. The log is yours, and it goes with the boat at survey or sale.',
    featureManuals:
      'Load the engine manual, the equipment handbooks and the survey. Ask in plain words and get the steps that apply to your boat, not a general answer about boats.',
    featureOffline:
      'The model runs on the device on board. A mooring with no bars, a passage out of range, a marina with hostile wifi — the answers keep coming.',
    featureRoro:
      'The assistant is powered by Roro, the model we build ourselves. It is tuned on the vocabulary of boats rather than bolted on afterwards.',
    featureSource:
      'Oarbit says which manual and which page an answer came from, so you can check it before you open a seacock. When it is not sure, it says so.',
    heroLead:
      'A device that lives on board and answers from your vessel’s own manuals, equipment handbooks and maintenance log.',
    moreToComeLead:
      'Oarbit is the first thing we have built, and the shape of the rest. Anything that follows will draw on the same intelligence and the same rule: say what to do first, then why, and name where it came from.',
    whatItIsLead:
      'A boat arrives with a shelf of manuals, a folder of receipts and whatever the last owner remembered to write down. Oarbit reads all of it, and answers from it.',
  },
  headings: {
    featureLog: 'A maintenance log that writes itself',
    featureManuals: 'Your manuals, understood',
    featureOffline: 'Works away from signal',
    featureRoro: 'Built on Roro',
    featureSource: 'Every answer names its source',
    hero: 'Oarbit, the on-board assistant',
    moreToCome: 'More to come',
    whatItIs: 'What it is',
  },
  labels: {
    eyebrow: 'Products',
  },
  placeholders: {},
  titles: {
    page: 'Oarbit',
  },
} satisfies LanguageResource;
