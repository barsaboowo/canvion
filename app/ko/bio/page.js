import { Bio } from '../../site'
import { metadataFor } from '../../i18n'

export const metadata = metadataFor('ko', 'bio')

export default function Page() {
  return <Bio locale="ko" />
}
