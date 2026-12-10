export default function Home() {
  return (
    <main className="shell home" id="continut">
      <section className="hero" aria-labelledby="titlu">
        <h1 id="titlu">Achiziții publice în județul Sibiu</h1>
        <p>Explorează contractele publice, autoritățile și firmele implicate în achizițiile din județ.</p>
      </section>
      <section className="tiles" aria-label="Ce vei putea explora">
        <article className="tile">
          <span className="icon" aria-hidden="true"><span className="symbol document" /></span>
          <h2>Contracte publice</h2>
          <p>Consultă obiectul achizițiilor, valoarea atribuită și procedura de atribuire.</p>
        </article>
        <article className="tile">
          <span className="icon paired" aria-hidden="true">
            <span className="symbol authority" /><span className="symbol firm" />
          </span>
          <h2>Autorități și firme</h2>
          <p>Explorează relațiile dintre autoritățile contractante și furnizori.</p>
        </article>
        <article className="tile">
          <span className="icon risk-mark" aria-hidden="true"><span className="symbol risk" /></span>
          <h2>Semnale de risc</h2>
          <p>Identifică achizițiile care merită analizate mai îndeaproape.</p>
        </article>
      </section>
      <section className="empty" aria-labelledby="stare">
        <span className="icon" aria-hidden="true"><span className="symbol document" /></span>
        <div><h2 id="stare">Datele nu sunt încă disponibile</h2><p>Contractele vor apărea aici după validarea surselor și primul import.</p></div>
      </section>
      <p className="risk-note"><strong>Cum interpretăm semnalele.</strong> Ele indică situații care merită verificate. O acuzație cere dovezi independente.</p>
    </main>
  );
}
