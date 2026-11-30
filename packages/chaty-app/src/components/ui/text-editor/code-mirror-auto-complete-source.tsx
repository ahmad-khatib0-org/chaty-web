import type { Completion, CompletionContext, CompletionResult } from '@codemirror/autocomplete'

import { isInCodeBlock } from '.'

const RE_match = /(?<!\w)[:@%#]\w*/
const RE_emojiValidFor = /(?<!\w):\w*/
const RE_mentionValidFor = /(?<!\w)@\w*/
const RE_roleValidFor = /(?<!\w)@\w*/
const RE_channelValidFor = /(?<!\w)#\w*/

export interface CodeMirrorAutoCompleteData {
  emojies: Completion[],
  users: Completion[],
  roles: Completion[],
  channels: Completion[],
}

export function codeMirrorAutoCompleteSource({ channels, roles, users, emojies }: CodeMirrorAutoCompleteData) {

  // eslint-disable-next-line react-hooks/exhaustive-deps
  return (context: CompletionContext) => {
    if (isInCodeBlock(context.state, context.pos, context.pos)) {
      return null
    }

    const token = context.matchBefore(RE_match)
    switch (token?.text[0]) {
      case ':':
        return {
          from: token.from,
          options: emojies,
          validFor: RE_emojiValidFor,
        } as CompletionResult
      case '@':
        return {
          from: token.from,
          options: users,
          validFor: RE_mentionValidFor,
        } as CompletionResult
      case '%':
        return {
          from: token.from,
          options: roles,
          validFor: RE_roleValidFor,
        } as CompletionResult
      case '#':
        return {
          from: token.from,
          options: channels,
          validFor: RE_channelValidFor,
        } as CompletionResult
      default:
        return null
    }
  }
}
