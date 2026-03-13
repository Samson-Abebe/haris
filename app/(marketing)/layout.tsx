import { MarketingLayout } from '#components/layout'
import "leaflet/dist/leaflet.css"


export default function Layout(props: { children: React.ReactNode }) {
  return <MarketingLayout children={undefined}>{props.children}</MarketingLayout>
}
