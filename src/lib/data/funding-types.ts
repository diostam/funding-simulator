export type FundingType = 'safe' | 'convertible-note' | 'priced-round';

export interface FundingTypeInfo {
	id: FundingType;
	name: string;
	shortName: string;
	description: string;
	pros: string[];
	cons: string[];
}

export const fundingTypes: FundingTypeInfo[] = [
	{
		id: 'safe',
		name: 'SAFE',
		shortName: 'SAFE',
		description:
			"A SAFE is like an IOU for future shares. You get money now, and the investor gets shares later when you raise a bigger \"priced\" round. There's no interest and no deadline to pay it back \u2014 it just converts. Toggle between post-money (YC standard) and pre-money SAFEs to see how the math differs.",
		pros: [
			'No interest accruing against you',
			'No maturity date or repayment deadline',
			'Simple, standardized documents (YC template)',
			'Quick to close \u2014 minimal legal costs',
			'Clear ownership math with post-money SAFEs'
		],
		cons: [
			'Investors may push for a lower valuation cap',
			'No board seat or governance rights for investors (less investor engagement)',
			'Multiple SAFEs can stack up and cause surprise dilution',
			'Less familiar to some non-Silicon Valley investors'
		]
	},
	{
		id: 'convertible-note',
		name: 'Convertible Note',
		shortName: 'Conv. Note',
		description:
			"A convertible note is a loan that converts into equity later. You borrow money now, it accrues interest, and when you raise a priced round (or hit a maturity date), it converts into shares. The interest means you're giving away slightly more equity than the original investment amount.",
		pros: [
			'Well-understood by most investors and lawyers',
			'Interest aligns investor incentive to help you raise quickly',
			'Maturity date creates a clear timeline',
			'Can include investor-friendly protections that attract capital'
		],
		cons: [
			'Interest accrues \u2014 you owe more equity over time',
			'Maturity date creates pressure (what if you haven\'t raised yet?)',
			'More complex legal docs than a SAFE',
			'If things go badly, it\'s technically debt you owe'
		]
	},
	{
		id: 'priced-round',
		name: 'Priced Equity Round',
		shortName: 'Priced Round',
		description:
			"In a priced round, you sell actual shares at a specific price right now. Everyone agrees on the company's valuation, new shares are issued, and ownership percentages are immediately clear. This is the \"traditional\" way to raise, common for Series A and beyond.",
		pros: [
			'Crystal clear ownership \u2014 no conversion uncertainty',
			'Sets a real valuation (good for employee equity grants)',
			'Investors get board seats and governance rights',
			'Preferred shares give investors protections they want'
		],
		cons: [
			'Expensive \u2014 legal fees can be $20K-$50K+',
			'Slow \u2014 weeks or months to negotiate and close',
			'Requires agreeing on valuation upfront (can be contentious)',
			'Option pool typically carved from pre-money (dilutes founders more)'
		]
	}
];

export interface GlossaryTerm {
	term: string;
	definition: string;
}

export const glossary: Record<string, GlossaryTerm> = {
	'valuation-cap': {
		term: 'Valuation Cap',
		definition:
			"The maximum company valuation at which the investor's money converts to shares. A lower cap means the investor gets more shares (more dilution for you). Think of it as the investor saying: \"No matter how high your valuation goes, I convert at this price or lower.\""
	},
	'discount-rate': {
		term: 'Discount Rate',
		definition:
			'A percentage discount the early investor gets compared to the next round\'s price. If the discount is 20% and the next round prices shares at $1, the early investor converts at $0.80. It rewards them for investing when you were riskier.'
	},
	'interest-rate': {
		term: 'Interest Rate',
		definition:
			"The annual percentage the convertible note accrues. Unlike a bank loan, you don't make payments \u2014 the interest just adds to the total amount that converts into equity. 6% over 18 months means about 9% more equity for the investor."
	},
	'option-pool': {
		term: 'Option Pool',
		definition:
			'Shares set aside for future employees. Investors usually require this because they don\'t want to be diluted when you hire. The catch: in a priced round, this pool typically comes from the founders\' side (\"pre-money\"), diluting you more.'
	},
	'pre-money-valuation': {
		term: 'Pre-Money Valuation',
		definition:
			"What your company is worth before the investment. If your pre-money is $10M and someone invests $2M, your post-money valuation is $12M and the investor owns ~16.7%. Higher pre-money = less dilution for you."
	},
	'post-money-valuation': {
		term: 'Post-Money Valuation',
		definition:
			'What your company is worth after the investment. Post-money = pre-money + investment amount. This is the number used to calculate the investor\'s ownership percentage.'
	},
	'liquidation-preference': {
		term: 'Liquidation Preference',
		definition:
			"When the company is sold, investors with preferred shares get their money back first before anyone else gets paid. With a 1x preference, they get back exactly what they put in. Only after that does the remaining money get split."
	},
	'participating-preferred': {
		term: 'Participating Preferred',
		definition:
			'\"Double dip\" \u2014 the investor gets their liquidation preference back first, THEN also participates in the remaining proceeds pro-rata. This is worse for founders. Non-participating means the investor chooses the higher of: preference OR pro-rata share.'
	},
	dilution: {
		term: 'Dilution',
		definition:
			"When new shares are created (for investors or employees), your percentage ownership goes down even though you still have the same number of shares. It's like adding water to juice \u2014 same amount of juice, bigger cup."
	},
	'convertible-note': {
		term: 'Convertible Note',
		definition:
			'A loan that converts into equity (shares) at a future date, usually when you raise a priced round. It accrues interest, which means the total amount converting is higher than the original investment.'
	},
	safe: {
		term: 'SAFE',
		definition:
			'Simple Agreement for Future Equity. Created by Y Combinator as a simpler alternative to convertible notes. No interest, no maturity date. The investor gives you money now and gets shares later when a priced round happens.'
	},
	'post-money-safe': {
		term: 'Post-Money SAFE',
		definition:
			'The YC standard SAFE where the valuation cap is the post-money valuation. Investor ownership = investment \u00f7 cap. Simple and predictable, but multiple SAFEs stack cleanly because each one\'s dilution is already baked into the cap.'
	},
	'pre-money-safe': {
		term: 'Pre-Money SAFE',
		definition:
			'An older SAFE variant where the cap is the pre-money valuation. Investor ownership = investment \u00f7 (cap + investment). Gives slightly less dilution at the same cap number, but ownership becomes unpredictable when multiple SAFEs are issued.'
	},
	'priced-round': {
		term: 'Priced Round',
		definition:
			"A funding round where shares are sold at a specific, agreed-upon price. Everyone knows exactly what percentage they own. Typically used for Series A and later rounds."
	}
};

export interface ParameterConfig {
	key: string;
	label: string;
	glossaryKey?: string;
	min: number;
	max: number;
	step: number;
	defaultValue: number;
	format: 'currency' | 'percent' | 'months';
	founderHint?: {
		text: string;
		sentiment: 'positive' | 'negative' | 'mixed';
	};
}

export interface ToggleConfig {
	key: string;
	label: string;
	trueLabel: string;
	falseLabel: string;
	defaultValue: boolean;
	founderHint?: {
		text: string;
		sentiment: 'positive' | 'negative' | 'mixed';
	};
	educationalNote: string;
}

export const toggleConfigs: Record<FundingType, ToggleConfig[]> = {
	safe: [
		{
			key: 'isPostMoney',
			label: 'SAFE Type',
			trueLabel: 'Post-money (YC standard)',
			falseLabel: 'Pre-money',
			defaultValue: true,
			founderHint: {
				text: 'Pre-money SAFEs give slightly less dilution at the same cap number.',
				sentiment: 'mixed'
			},
			educationalNote:
				'Post-money (YC standard): investor gets a fixed % = investment ÷ cap. Pre-money: investor gets % = investment ÷ (cap + investment), slightly less dilution at the same cap number, but ownership becomes unpredictable with multiple SAFEs.'
		}
	],
	'convertible-note': [
		{
			key: 'isPostMoney',
			label: 'Cap Type',
			trueLabel: 'Post-money cap',
			falseLabel: 'Pre-money cap',
			defaultValue: true,
			founderHint: {
				text: 'Pre-money caps give slightly less dilution at the same cap number.',
				sentiment: 'mixed'
			},
			educationalNote:
				'Post-money cap: investor gets % = total converting \u00f7 cap. Pre-money cap: investor gets % = total converting \u00f7 (cap + total converting). Most convertible notes historically use pre-money caps.'
		}
	],
	'priced-round': [
		{
			key: 'isPostMoney',
			label: 'Valuation Input',
			trueLabel: 'Post-money',
			falseLabel: 'Pre-money',
			defaultValue: false,
			educationalNote:
				'Pre-money: what the company is worth before the investment. Post-money: what it\u2019s worth after (pre-money + investment). Same math either way \u2014 just choose whichever your term sheet quotes.'
		}
	]
};

export const parameterConfigs: Record<FundingType, ParameterConfig[]> = {
	safe: [
		{
			key: 'investmentAmount',
			label: 'Investment Amount',
			min: 100_000,
			max: 20_000_000,
			step: 50_000,
			defaultValue: 1_000_000,
			format: 'currency',
			founderHint: {
				text: 'More capital, but more dilution. Raise the minimum you need.',
				sentiment: 'mixed'
			}
		},
		{
			key: 'valuationCap',
			label: 'Valuation Cap',
			glossaryKey: 'valuation-cap',
			min: 1_000_000,
			max: 100_000_000,
			step: 500_000,
			defaultValue: 10_000_000,
			format: 'currency',
			founderHint: {
				text: 'Higher cap = less dilution for you. Negotiate this up.',
				sentiment: 'positive'
			}
		},
		{
			key: 'discountRate',
			label: 'Discount Rate',
			glossaryKey: 'discount-rate',
			min: 0,
			max: 40,
			step: 1,
			defaultValue: 20,
			format: 'percent',
			founderHint: {
				text: 'Higher discount = more shares for investor. Negotiate this down.',
				sentiment: 'negative'
			}
		},
		{
			key: 'optionPoolPercent',
			label: 'Option Pool',
			glossaryKey: 'option-pool',
			min: 0,
			max: 25,
			step: 1,
			defaultValue: 10,
			format: 'percent',
			founderHint: {
				text: 'Larger pool = more founder dilution now. Only allocate what you need.',
				sentiment: 'negative'
			}
		}
	],
	'convertible-note': [
		{
			key: 'investmentAmount',
			label: 'Investment Amount',
			min: 100_000,
			max: 20_000_000,
			step: 50_000,
			defaultValue: 1_000_000,
			format: 'currency',
			founderHint: {
				text: 'More capital, but more dilution. Raise the minimum you need.',
				sentiment: 'mixed'
			}
		},
		{
			key: 'valuationCap',
			label: 'Valuation Cap',
			glossaryKey: 'valuation-cap',
			min: 1_000_000,
			max: 100_000_000,
			step: 500_000,
			defaultValue: 10_000_000,
			format: 'currency',
			founderHint: {
				text: 'Higher cap = less dilution for you. Negotiate this up.',
				sentiment: 'positive'
			}
		},
		{
			key: 'discountRate',
			label: 'Discount Rate',
			glossaryKey: 'discount-rate',
			min: 0,
			max: 40,
			step: 1,
			defaultValue: 20,
			format: 'percent',
			founderHint: {
				text: 'Higher discount = more shares for investor. Negotiate this down.',
				sentiment: 'negative'
			}
		},
		{
			key: 'interestRate',
			label: 'Interest Rate',
			glossaryKey: 'interest-rate',
			min: 0,
			max: 15,
			step: 0.5,
			defaultValue: 6,
			format: 'percent',
			founderHint: {
				text: 'Higher rate = more equity eroded over time. Keep this low.',
				sentiment: 'negative'
			}
		},
		{
			key: 'monthsToConversion',
			label: 'Months to Conversion',
			min: 6,
			max: 36,
			step: 1,
			defaultValue: 18,
			format: 'months',
			founderHint: {
				text: 'Longer = more interest accrues. Raise your next round faster.',
				sentiment: 'negative'
			}
		},
		{
			key: 'optionPoolPercent',
			label: 'Option Pool',
			glossaryKey: 'option-pool',
			min: 0,
			max: 25,
			step: 1,
			defaultValue: 10,
			format: 'percent',
			founderHint: {
				text: 'Larger pool = more founder dilution now. Only allocate what you need.',
				sentiment: 'negative'
			}
		}
	],
	'priced-round': [
		{
			key: 'investmentAmount',
			label: 'Investment Amount',
			min: 100_000,
			max: 20_000_000,
			step: 50_000,
			defaultValue: 1_000_000,
			format: 'currency',
			founderHint: {
				text: 'More capital, but more dilution. Raise the minimum you need.',
				sentiment: 'mixed'
			}
		},
		{
			key: 'preMoneyValuation',
			label: 'Pre-Money Valuation',
			glossaryKey: 'pre-money-valuation',
			min: 1_000_000,
			max: 100_000_000,
			step: 500_000,
			defaultValue: 10_000_000,
			format: 'currency',
			founderHint: {
				text: 'Higher pre-money = you keep more ownership. Negotiate this up.',
				sentiment: 'positive'
			}
		},
		{
			key: 'optionPoolPercent',
			label: 'Option Pool',
			glossaryKey: 'option-pool',
			min: 0,
			max: 25,
			step: 1,
			defaultValue: 10,
			format: 'percent',
			founderHint: {
				text: 'Larger pool = more founder dilution now. Only allocate what you need.',
				sentiment: 'negative'
			}
		}
	]
};

export function getDefaultParams(type: FundingType): Record<string, number | boolean> {
	const configs = parameterConfigs[type];
	const params: Record<string, number | boolean> = {};
	for (const config of configs) {
		params[config.key] = config.defaultValue;
	}
	for (const toggle of toggleConfigs[type]) {
		params[toggle.key] = toggle.defaultValue;
	}
	return params;
}
