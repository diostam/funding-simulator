export interface SafeInputs {
	investmentAmount: number;
	valuationCap: number;
	discountRate: number; // e.g. 20 for 20%
	optionPoolPercent: number; // e.g. 10 for 10%
	founderOwnership: number; // e.g. 100 for 100%
	isPostMoney: boolean; // true = post-money (YC standard), false = pre-money
	nextRoundPreMoney?: number; // optional: for discount calculation
}

export interface OwnershipResult {
	founderPercent: number;
	investorPercent: number;
	optionPoolPercent: number;
}

export function calculateSafe(inputs: SafeInputs): OwnershipResult {
	const {
		investmentAmount,
		valuationCap,
		optionPoolPercent,
		founderOwnership,
		isPostMoney
	} = inputs;

	// Post-money: investor % = investment / cap
	// Pre-money: investor % = investment / (cap + investment)
	const investorPercent = isPostMoney
		? (investmentAmount / valuationCap) * 100
		: (investmentAmount / (valuationCap + investmentAmount)) * 100;

	// The remaining is split between founders and option pool
	const remaining = 100 - investorPercent;
	const poolPercent = optionPoolPercent;
	const founderPercent = remaining - poolPercent;

	// Adjust for founder not owning 100% initially
	const founderAdjusted = founderPercent * (founderOwnership / 100);
	const otherShareholderPercent = founderPercent * (1 - founderOwnership / 100);

	return {
		founderPercent: Math.max(0, founderAdjusted + otherShareholderPercent),
		investorPercent: Math.max(0, investorPercent),
		optionPoolPercent: Math.max(0, poolPercent)
	};
}
