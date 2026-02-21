export interface ConvertibleNoteInputs {
	investmentAmount: number;
	valuationCap: number;
	discountRate: number; // e.g. 20 for 20%
	interestRate: number; // e.g. 6 for 6% annual
	monthsToConversion: number;
	optionPoolPercent: number; // e.g. 10 for 10%
	founderOwnership: number; // e.g. 100 for 100%
	isPostMoney: boolean; // true = post-money cap, false = pre-money cap
}

export interface ConvertibleNoteResult {
	founderPercent: number;
	investorPercent: number;
	optionPoolPercent: number;
	accruedInterest: number;
	totalConverting: number;
}

export function calculateConvertibleNote(inputs: ConvertibleNoteInputs): ConvertibleNoteResult {
	const {
		investmentAmount,
		valuationCap,
		interestRate,
		monthsToConversion,
		optionPoolPercent,
		isPostMoney
	} = inputs;

	// Calculate accrued interest
	const accruedInterest = investmentAmount * (interestRate / 100) * (monthsToConversion / 12);
	const totalConverting = investmentAmount + accruedInterest;

	// Post-money cap: investor % = total converting / cap
	// Pre-money cap: investor % = total converting / (cap + total converting)
	const investorPercent = isPostMoney
		? (totalConverting / valuationCap) * 100
		: (totalConverting / (valuationCap + totalConverting)) * 100;

	const remaining = 100 - investorPercent;
	const poolPercent = optionPoolPercent;
	const founderPercent = remaining - poolPercent;

	return {
		founderPercent: Math.max(0, founderPercent),
		investorPercent: Math.max(0, investorPercent),
		optionPoolPercent: Math.max(0, poolPercent),
		accruedInterest,
		totalConverting
	};
}
