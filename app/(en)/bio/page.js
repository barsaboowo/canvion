import { Bio } from '../../site'
import { metadataFor } from '../../i18n'

export const metadata = metadataFor('en', 'bio')

export default function Page() {
  return <Bio locale="en" />
}
