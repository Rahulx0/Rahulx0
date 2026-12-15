import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, 'data/github.json');
const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.log('GITHUB_TOKEN is not set; skipping GitHub data fetch.');
  process.exit(0);
}

const username = JSON.parse(await (await import('node:fs/promises')).readFile(resolve(here, 'config.json'), 'utf8')).username;
const query = `query($login:String!){ user(login:$login){ name login followers{totalCount} repositories(ownerAffiliations:OWNER,first:100,privacy:PUBLIC,orderBy:{field:UPDATED_AT,direction:DESC}){totalCount nodes{name url description stargazerCount primaryLanguage{name color} languages(first:20,orderBy:{field:SIZE,direction:DESC}){edges{size node{name color}}}}} contributionsCollection{totalCommitContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount weekday}}}} pullRequests(first:1){totalCount} issues(first:1){totalCount} repositoriesContributedTo(first:100,contributionTypes:[COMMIT,ISSUE,PULL_REQUEST,REVIEW]){totalCount} } }`;
const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'profile-card-generator' },
  body: JSON.stringify({ query, variables: { login: username } })
});
if (!response.ok) throw new Error(`GitHub GraphQL HTTP ${response.status}: ${await response.text()}`);
const payload = await response.json();
if (payload.errors?.length) throw new Error(payload.errors.map((e) => e.message).join('; '));
const user = payload.data?.user;
if (!user) throw new Error(`GitHub user ${username} was not found or is inaccessible.`);
const repos = user.repositories.nodes;
const languages = new Map();
for (const repo of repos) for (const edge of repo.languages.edges) {
  const current = languages.get(edge.node.name) ?? { name: edge.node.name, color: edge.node.color, size: 0 };
  current.size += edge.size;
  languages.set(edge.node.name, current);
}
const days = user.contributionsCollection.contributionCalendar.weeks.flatMap((week) => week.contributionDays);
const result = {
  fetchedAt: new Date().toISOString(), username: user.login,
  followers: user.followers.totalCount,
  commits: user.contributionsCollection.totalCommitContributions,
  totalContributions: user.contributionsCollection.contributionCalendar.totalContributions,
  pullRequests: user.pullRequests.totalCount, issues: user.issues.totalCount,
  stars: repos.reduce((sum, repo) => sum + repo.stargazerCount, 0),
  repos: user.repositories.totalCount,
  contributedTo: user.repositoriesContributedTo.totalCount,
  repositories: repos,
  languages: [...languages.values()].sort((a, b) => b.size - a.size),
  calendar: days
};
await mkdir(dirname(out), { recursive: true });
await writeFile(out, `${JSON.stringify(result, null, 2)}\n`);
console.log(`Saved public GitHub data for ${username} to profile/data/github.json`);
