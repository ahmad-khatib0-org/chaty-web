import { Metadata } from 'next'

import GroupsWrapper from '@/components/groups/groups-wrapper'
import { Trans } from '@/lib/server'
import { GROUPS_DESCRIPTION_MAX_LENGTH, GROUPS_NAME_MAX_LENGTH, GROUPS_NAME_MIN_LENGTH } from '@/lib/shared'
import { TranslationsDispatcher } from '@/components/app'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await Trans.getUserLang()
  const title = Trans.tr(lang, 'app.groups.title')
  return {
    title,
    description: Trans.tr(lang, 'app.groups.description'),
  }
}

function getTranslations(lang: string) {
  const tr = Trans.tr
  return {
    myGroups: tr(lang, 'app.groups.my_groups'),
    searchMessages: tr(lang, 'app.groups.search'),
    create: tr(lang, 'app.groups.create'),
    createGroup: tr(lang, 'app.groups.create_group'),
    groupName: tr(lang, 'app.groups.group_name'),
    groupNamePlaceholder: tr(lang, 'app.groups.group_name_placeholder'),
    groupNameRequired: tr(lang, 'app.groups.group_name_required'),
    groupNameLength: tr(lang, 'app.groups.group_name_length', {
      Min: GROUPS_NAME_MIN_LENGTH,
      Max: GROUPS_NAME_MAX_LENGTH,
    }),
    groupDescription: tr(lang, 'app.groups.group_description'),
    groupDescriptionPlaceholder: tr(lang, 'app.groups.group_description_placeholder'),
    groupDescriptionLength: tr(lang, 'app.groups.group_description_length', {
      Max: GROUPS_DESCRIPTION_MAX_LENGTH,
    }),
    recipients: tr(lang, 'app.groups.recipients'),
    recipientsPlaceholder: tr(lang, 'app.groups.recipients_placeholder'),
    recipientsRequired: tr(lang, 'app.groups.recipients_required'),
    usernamesSearchNotFound: tr(lang, 'app.groups.usernames_search_not_found'),
    nsfw: tr(lang, 'app.groups.nsfw'),
    errorCreatingGroup: tr(lang, 'app.groups.error_creating_group'),
    cancel: tr(lang, 'app.groups.cancel'),
    noGroups: tr(lang, 'app.groups.no_groups'),
    tryAgain: tr(lang, 'app.groups.try_again'),
    noMore: tr(lang, 'app.groups.no_more'),
    member: tr(lang, 'app.groups.member'),
    members: tr(lang, 'app.groups.members'),
    clickToShowChanInfo: tr(lang, 'channels.click_to_show'),
    startOfNotes: tr(lang, 'channels.start_of_notes'),
    startOfConversation: tr(lang, 'channels.start_of_conversation'),
    online: tr(lang, 'users.status.online'),
    focus: tr(lang, 'users.status.focus'),
    busy: tr(lang, 'users.status.busy'),
    idle: tr(lang, 'users.status.idle'),
    offline: tr(lang, 'users.status.invisible'),
  }
}

type Props = {}

async function Page({}: Props) {
  const lang = await Trans.getUserLang()
  const tr = getTranslations(lang)

  return (
    <main>
      <section>
        <GroupsWrapper tr={tr} />
        <TranslationsDispatcher tr={tr} />
      </section>
    </main>
  )
}

export default Page
