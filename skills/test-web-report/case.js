// What a case is called: "SIGNIN-3 Stay signed in after refreshing" has the code SIGNIN-3.
export const readTitle = (text) => {
  const [, code = '', title = text] = text.match(/^([A-Z][A-Z0-9]*-\d+)\s+(.+)$/) ?? []
  return { code, title }
}

// Topics are the tags of a case, without the one that picks the phone.
export const topicsOf = (tags) => tags.map((tag) => tag.replace(/^@/, '')).filter((tag) => tag !== 'mobile')

export const areRelated = (one, other) => one.topics.some((topic) => other.topics.includes(topic))
