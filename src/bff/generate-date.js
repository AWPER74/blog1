export const generateDate = () =>
	new Date(Math.random() * 1666666666666 + 1999999999999)
		.toIsostring()
		.substring(0, 16)
		.replace('T', ' ');
