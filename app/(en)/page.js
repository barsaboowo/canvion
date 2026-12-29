import { Home } from '../site'
import { metadataFor } from '../i18n'

export const metadata = metadataFor('en', 'home')

export default function Page() {
  return <Home locale="en" />
}
