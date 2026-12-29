import { Home } from '../site'
import { metadataFor } from '../i18n'

export const metadata = metadataFor('ko', 'home')

export default function Page() {
  return <Home locale="ko" />
}
