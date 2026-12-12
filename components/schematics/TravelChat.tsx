import { Arrow, Box, Check, Note, Schematic } from './Frame'

const ID = 'travel-chat'

/** The search assistant, second version: AI only drafts filters; code searches, judges and writes the reply. */
export function TravelChatSchematic() {
  return (
    <Schematic
      id={ID}
      height={520}
      title="AI travel chat assistant: draft, search, check, reply"
      desc="A guest sets filters in the chat widget, or types a message. Claude Haiku reads a typed message into a draft of filters, and nothing changes until the guest applies it; filter buttons skip the model. The site's own search returns every stay in the place, page by page, and a checklist in code judges every stay against every requirement. The reply is built from fixed sentences and the listing data, and checked against that data before it is sent with the stay cards. No stay that broke a requirement was shown in any held-out run; the old version showed one in 83.6 % of search turns. Over 1,000 deterministic checks cover the pipeline."
    >
      <Note x={10} y={22} text="A guest sets filters or types" />
      <Box x={10} y={34} w={180} h={60} label="Chat widget" sub="Shadow DOM" />
      <Arrow id={ID} d="M190 64 H246" seq={0} />
      <Box x={250} y={34} w={180} h={60} label="Claude Haiku" sub="drafts filters" />

      <Arrow id={ID} d="M340 94 V154" guard />
      <text className="sch-guard-label" x={330} y={128} textAnchor="end">
        guest applies it
      </text>
      <Arrow id={ID} d="M100 94 V188 H246" />
      <Note x={112} y={150} text="buttons: no AI" />
      <Box x={250} y={158} w={180} h={60} label="Filters" sub="one per guest" />

      <Arrow id={ID} d="M340 218 V258" seq={1} />
      <Box x={250} y={262} w={180} h={60} label="Site search" sub="every page" />
      <Arrow id={ID} d="M340 322 V362" seq={2} />
      <Box x={250} y={366} w={180} h={60} label="Checklist in code" sub="every requirement" />

      <Arrow id={ID} d="M250 396 H194" guard />
      <text className="sch-guard-label" x={10} y={352}>
        checked against the data
      </text>
      <Box x={10} y={366} w={180} h={60} label="Reply and cards" sub="fixed sentences" />

      <Check x={10} y={472} text="0 requirement violations (old: 83.6 %)" seq={3} />
      <Check x={10} y={504} text="Over 1,000 deterministic checks" seq={4} />
    </Schematic>
  )
}
