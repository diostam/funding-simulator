export interface PricedRoundInputs {
	preMoneyValuation: number; // interpreted as post-money if isPostMoney is true
	investmentAmount: number;
	optionPoolPercent: number; // e.g. 10 for 10%, carved from pre-money
	founderOwnership: number; // e.g. 100 for 100%
	isPostMoney: boolean; // true = valuation input is post-money, false = pre-money
}

export interface PricedRoundResult {
	founderPercent: number;
	investorPercent: number;
	optionPoolPercent: number;
	postMoneyValuation: number;
	pricePerShare: number;
}

export function calculatePricedRound(inputs: PricedRoundInputs): PricedRoundResult {
	const { preMoneyValuation: valuationInput, investmentAmount, optionPoolPercent, isPostMoney } =
		inputs;

	// If user entered post-money, derive pre-money; otherwise use as-is
	const preMoneyValuation = isPostMoney
		? valuationInput - investmentAmount
		: valuationInput;
	const postMoneyValuation = preMoneyValuation + investmentAmount;

	// Option pool is carved from pre-money (standard practice)
	// This means the option pool dilutes existing shareholders, not new investors
	const investorPercent = (investmentAmount / postMoneyValuation) * 100;
	const poolPercent = (optionPoolPercent / 100) * (preMoneyValuation / postMoneyValuation) * 100;
	const founderPercent = 100 - investorPercent - poolPercent;

	// Assume 10M shares outstanding for price calculation
	const totalShares = 10_000_000;
	const pricePerShare = preMoneyValuation / totalShares;

	return {
		founderPercent: Math.max(0, founderPercent),
		investorPercent: Math.max(0, investorPercent),
		optionPoolPercent: Math.max(0, poolPercent),
		postMoneyValuation,
		pricePerShare
	};
}
