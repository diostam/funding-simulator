export interface ExitInputs {
	investmentAmount: number;
	founderPercent: number;
	investorPercent: number;
	liquidationPreference: number; // multiplier, e.g. 1 for 1x
	participatingPreferred: boolean;
}

export interface ExitScenario {
	exitValuation: number;
	founderPayout: number;
	investorPayout: number;
	investorUsedPreference: boolean;
}

const EXIT_VALUATIONS = [5_000_000, 10_000_000, 25_000_000, 50_000_000, 100_000_000, 250_000_000];

export function calculateExitScenarios(inputs: ExitInputs): ExitScenario[] {
	const {
		investmentAmount,
		founderPercent,
		investorPercent,
		liquidationPreference,
		participatingPreferred
	} = inputs;

	const preferenceAmount = investmentAmount * liquidationPreference;

	return EXIT_VALUATIONS.map((exitValuation) => {
		// Investor's pro-rata share
		const investorProRata = exitValuation * (investorPercent / 100);

		let investorPayout: number;
		let investorUsedPreference: boolean;

		if (participatingPreferred) {
			// Participating preferred: investor gets preference PLUS pro-rata of remainder
			const remainder = Math.max(0, exitValuation - preferenceAmount);
			const investorParticipation = remainder * (investorPercent / 100);
			investorPayout = Math.min(exitValuation, preferenceAmount + investorParticipation);
			investorUsedPreference = true;
		} else {
			// Non-participating preferred: investor picks the higher of preference or pro-rata
			if (preferenceAmount > investorProRata) {
				investorPayout = Math.min(exitValuation, preferenceAmount);
				investorUsedPreference = true;
			} else {
				investorPayout = investorProRata;
				investorUsedPreference = false;
			}
		}

		const founderPayout = Math.max(0, exitValuation - investorPayout) * (founderPercent / (100 - investorPercent));

		return {
			exitValuation,
			founderPayout: Math.max(0, founderPayout),
			investorPayout: Math.max(0, investorPayout),
			investorUsedPreference
		};
	});
}

export function getExitValuations(): number[] {
	return EXIT_VALUATIONS;
}
