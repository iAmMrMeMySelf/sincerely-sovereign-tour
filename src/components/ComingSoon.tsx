import { FLAME_ART } from '../assets/art'

interface Props {
  title: string
  body: string
}

/**
 * Honest placeholder: this area is not built yet, and it says so.
 * The old app shipped screens that looked real but were 3-line stubs;
 * this rebuild does not repeat that.
 */
export default function ComingSoon({ title, body }: Props) {
  return (
    <section className="coming-soon">
      <img className="coming-soon-ember" src={FLAME_ART} alt="" />
      <h2>{title}</h2>
      <p>{body}</p>
      <p className="coming-soon-note">
        This chamber is not built yet. The Daily Oracle and the Family Bible are the working
        parts of the Tour today.
      </p>
    </section>
  )
}
