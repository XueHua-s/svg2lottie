import reconnect from '../../../fixtures/reconnect.svg?raw';
import rocket from '../../../fixtures/rocket.svg?raw';
import spinner from '../../../fixtures/spinner.svg?raw';
import checkmark from '../../../fixtures/checkmark.svg?raw';
import pulse from '../../../fixtures/pulse.svg?raw';
import payment from '../../../fixtures/payment.svg?raw';
import equalizer from '../../../fixtures/equalizer.svg?raw';
import like from '../../../fixtures/like.svg?raw';
import bell from '../../../fixtures/bell.svg?raw';
import typing from '../../../fixtures/typing.svg?raw';

export const sources = { equalizer, payment, like, typing, rocket, bell, reconnect, spinner, checkmark, pulse };
export type ExampleId = keyof typeof sources;
