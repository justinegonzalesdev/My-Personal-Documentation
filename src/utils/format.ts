export function format(value: string) {
	return `\${${value}}`;
}

export function dedent(value = '') {
	const lines = value.split("\n")

	// Remove the first/last empty lines.
	while (lines[0]?.trim() === "") lines.shift()
	while (lines.at(-1)?.trim() === "") lines.pop()

	// Find the smallest indentation.
	const indentation = Math.min(
		...lines
			.filter((line) => line.trim())
			.map((line) => line.match(/^\s*/)?.[0].length ?? 0)
	)

	return lines
		.map((line) => line.slice(indentation))
		.join("\n")
}