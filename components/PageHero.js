import Link from 'next/link';

export default function PageHero({
  image,
  label,
  title,
  titleEm,
  text,
  backHref = '/',
  backLabel = 'Home',
}) {
  return (
    <section className="col-hero page-hero">
      <div className="col-hero__bg">
        <img src={image} alt="" />
      </div>
      <div className="col-hero__shade" />
      <div className="container col-hero__content">
        <Link href={backHref} className="col-back">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          {backLabel}
        </Link>
        {label ? <span className="section-label">{label}</span> : null}
        <h1>
          {title}
          {titleEm ? (
            <>
              {' '}
              <em>{titleEm}</em>
            </>
          ) : null}
        </h1>
        {text ? <p>{text}</p> : null}
      </div>
    </section>
  );
}