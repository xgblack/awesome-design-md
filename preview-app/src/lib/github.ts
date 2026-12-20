export const githubRepositoryUrl = 'https://github.com/xgblack/awesome-design-md'

export function githubStyleUrl(id: string): string {
  return `${githubRepositoryUrl}/tree/main/design-md/${encodeURIComponent(id)}`
}
