import 'client-only'

import { CodeBlockLanguages } from '../doc/card';

export type Code = {
	id: string;
	title: string;
	language: CodeBlockLanguages;
	code: string;
	createdAt: number;
}