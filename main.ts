import { writeFileSync } from 'node:fs';

const excuse = 'Sorry I forgot the budget meeting; I spent an hour trying to print a five-minute guide to time management.';
writeFileSync('/output/entry.txt', excuse, 'utf8');
