// Nigeria-only phone utilities - +234 country code hardcoded for Nigerian phone numbers

export const sanitizePhoneNumber = (phone: string): string => {
	let sanitized = phone.trim();
	if (sanitized.startsWith('+234')) {
		sanitized = '+234' + sanitized.substring(5).replace(/^0+/, '');
	} else if (sanitized.startsWith('234')) {
		sanitized = '+234' + sanitized.substring(3).replace(/^0+/, '');
	} else if (sanitized.startsWith('0')) {
		sanitized = '+234' + sanitized.substring(1);
	} else {
		sanitized = '+234' + sanitized;
	}
	return sanitized;
};

export const formatPhoneNumber = (phone: string): string => {
	const sanitized = sanitizePhoneNumber(phone);
	const numberPart = sanitized.replace(/^\+234/, '');
	const formatted = numberPart.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
	return '+234 ' + formatted;
};
