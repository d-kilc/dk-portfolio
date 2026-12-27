const Badges = ({ items }: { items: string[] }) => (
  <ul class="badges" aria-label="Technologies">
    {items.map(t => <li key={t}>{t}</li>)}
  </ul>
)

export default Badges
