import { useEffect, useMemo, useState } from "react";
import "./GithubCharts.css";

const DEFAULT_USERNAME = "Warfora";
const DEFAULT_REPOSITORY = "Warfora/portfolio-website";
const DEFAULT_MONTHS = 12;

function getMonthKey(date) {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	return `${year}-${month}`;
}

function buildRecentMonths(months) {
	const now = new Date();
	const result = [];

	for (let i = months - 1; i >= 0; i -= 1) {
		const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
		const key = getMonthKey(d);
		const label = d.toLocaleDateString("en-US", {
			month: "short",
			year: "numeric",
		});

		result.push({ key, label, count: 0 });
	}

	return result;
}

function extractContributionCount(item) {
	if (typeof item?.count === "number") {
		return item.count;
	}

	if (typeof item?.contributionCount === "number") {
		return item.contributionCount;
	}

	if (typeof item?.contributions === "number") {
		return item.contributions;
	}

	return null;
}

function extractContributionEntries(payload) {
	const entries = [];
	const stack = [payload];

	while (stack.length > 0) {
		const current = stack.pop();

		if (Array.isArray(current)) {
			current.forEach((value) => stack.push(value));
			continue;
		}

		if (!current || typeof current !== "object") {
			continue;
		}

		const count = extractContributionCount(current);
		if (typeof current.date === "string" && typeof count === "number") {
			entries.push({ date: current.date, count });
		}

		Object.values(current).forEach((value) => {
			if (value && (Array.isArray(value) || typeof value === "object")) {
				stack.push(value);
			}
		});
	}

	return entries;
}

function getCommitDate(commit) {
	return commit?.commit?.committer?.date ?? commit?.commit?.author?.date ?? null;
}

const GithubCharts = ({
	username = DEFAULT_USERNAME,
	repository = DEFAULT_REPOSITORY,
	months = DEFAULT_MONTHS,
}) => {
	const [contributions, setContributions] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [repositoryCommits, setRepositoryCommits] = useState([]);
	const [repositoryLoading, setRepositoryLoading] = useState(true);
	const [repositoryError, setRepositoryError] = useState("");

	useEffect(() => {
		let ignore = false;

		async function loadEvents() {
			setLoading(true);
			setError("");

			try {
				const response = await fetch(
					`https://github-contributions-api.jogruber.de/v4/${username}?y=last`
				);

				if (!response.ok) {
					throw new Error(`GitHub API error: ${response.status}`);
				}

				const data = await response.json();
				if (!ignore) {
					setContributions(extractContributionEntries(data));
				}
			} catch (err) {
				if (!ignore) {
					setError("Could not load GitHub contributions right now.");
					setContributions([]);
				}
			} finally {
				if (!ignore) {
					setLoading(false);
				}
			}
		}

		async function loadRepositoryActivity() {
			setRepositoryLoading(true);
			setRepositoryError("");

			try {
				const now = new Date();
				const since = new Date(now.getFullYear(), now.getMonth() - months + 1, 1);
				const commits = [];
				let page = 1;
				let hasMorePages = true;

				while (hasMorePages && !ignore) {
					const params = new URLSearchParams({
						since: since.toISOString(),
						until: now.toISOString(),
						per_page: "100",
						page: String(page),
					});
					const response = await fetch(
						`https://api.github.com/repos/${repository}/commits?${params}`
					);

					if (!response.ok) {
						throw new Error(`GitHub API error: ${response.status}`);
					}

					const pageCommits = await response.json();
					if (!Array.isArray(pageCommits)) {
						throw new Error("Unexpected GitHub repository activity response.");
					}

					commits.push(...pageCommits);
					hasMorePages = pageCommits.length === 100;
					page += 1;
				}

				if (!ignore) {
					setRepositoryCommits(commits);
				}
			} catch {
				if (!ignore) {
					setRepositoryError("Could not load repository activity right now.");
					setRepositoryCommits([]);
				}
			} finally {
				if (!ignore) {
					setRepositoryLoading(false);
				}
			}
		}

		loadEvents();
		loadRepositoryActivity();

		return () => {
			ignore = true;
		};
	}, [username, repository, months]);

	const chartData = useMemo(() => {
		const baseMonths = buildRecentMonths(months);
		const contributionCounts = new Map(baseMonths.map((month) => [month.key, 0]));
		const repositoryCounts = new Map(baseMonths.map((month) => [month.key, 0]));

		contributions.forEach((item) => {
			if (!item?.date) {
				return;
			}

			const monthKey = item.date.slice(0, 7);
			if (contributionCounts.has(monthKey)) {
				contributionCounts.set(monthKey, contributionCounts.get(monthKey) + item.count);
			}
		});

		repositoryCommits.forEach((commit) => {
			const commitDate = getCommitDate(commit);
			if (!commitDate) {
				return;
			}

			const date = new Date(commitDate);
			if (Number.isNaN(date.getTime())) {
				return;
			}

			const monthKey = getMonthKey(date);
			if (repositoryCounts.has(monthKey)) {
				repositoryCounts.set(monthKey, repositoryCounts.get(monthKey) + 1);
			}
		});

		return baseMonths.map((month) => ({
			...month,
			contributionCount: contributionCounts.get(month.key) || 0,
			repositoryCount: repositoryCounts.get(month.key) || 0,
			count: (contributionCounts.get(month.key) || 0) + (repositoryCounts.get(month.key) || 0),
		}));
	}, [months, contributions, repositoryCommits]);

	const includeRepositoryActivity = !repositoryLoading && !repositoryError;
	const maxCount = Math.max(1, ...chartData.map((month) => month.count));
	const totalContributions = chartData.reduce((sum, month) => sum + month.contributionCount, 0);
	const totalRepositoryCommits = chartData.reduce((sum, month) => sum + month.repositoryCount, 0);
	const totalActivity = chartData.reduce((sum, month) => sum + month.count, 0);

	return (
		<section className="github-chart" aria-labelledby="github-chart-title">
			<div className="github-chart-head">
				<h2 id="github-chart-title">GitHub Contributions</h2>
				<p>
					Last {months} months
				</p>
			</div>

			{loading ? <p className="github-chart-note">Loading activity...</p> : null}
			{error ? <p className="github-chart-note github-chart-error">{error}</p> : null}
			{repositoryLoading ? <p className="github-chart-note">Loading repository activity...</p> : null}
			{repositoryError ? <p className="github-chart-note github-chart-error">{repositoryError}</p> : null}

			{!loading && !error ? (
				<>
					<div
						className="github-chart-bars"
						role="img"
						aria-label={includeRepositoryActivity
							? `Contribution chart with ${totalContributions} contributions and ${totalRepositoryCommits} commits to ${repository}, totaling ${totalActivity} in the last ${months} months`
							: `Contribution chart with ${totalContributions} contributions in the last ${months} months`}
					>
						{chartData.map((month) => {
							const barHeight = (month.count / maxCount) * 100;

							return (
								<div
									className="github-chart-day"
									key={month.key}
									title={includeRepositoryActivity
										? `${month.label}: ${month.contributionCount} contributions + ${month.repositoryCount} ${repository} commits = ${month.count}`
										: `${month.label}: ${month.count} contributions`}
								>
									<div className="github-chart-bar-wrap">
										<div
											className="github-chart-bar"
											style={{ height: `${barHeight}%` }}
											aria-hidden="true"
										/>
									</div>
									<span className="github-chart-count">{month.count}</span>
									<span className="github-chart-label">{month.label}</span>
								</div>
							);
						})}
					</div>

					<p className="github-chart-note">
						{includeRepositoryActivity
							? `Total activity (contributions + repository commits): ${totalActivity}`
							: `Total contributions: ${totalContributions}`}
					</p>
				</>
			) : null}
		</section>
	);
};

export default GithubCharts;
