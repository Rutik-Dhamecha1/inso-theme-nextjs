export function OverviewSection() {
  return (
    <section id="section-about-us" className="section section-about-us">
      <div className="container">
        <div className="columns is-multiline is-variable is-6 is-vcentered">
          <div className="column is-12-mobile is-12-tablet is-6-desktop is-6-widescreen js-scroll fade-in-left scrolled">
            <picture>
              <img
                src="https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                width={600}
                height={400}
                alt="About Us Image"
              />
            </picture>
          </div>
          <div className="column is-12-mobile is-12-tablet is-6-desktop is-6-widescreen js-scroll fade-in-right scrolled">
            <div className="section-title">
              <h2>About Us</h2>
              <span className="title-tagline">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </span>
            </div>
            <p>
              Vivamus vel mauris sit amet nulla fermentum feugiat sed ac sem.
              Nulla erat neque, feugiat eget urna non, iaculis gravida ex.
              Nullam eu enim nec magna dignissim mattis. Morbi in erat velit.
              Cras sem est, finibus ac mauris et, lobortis accumsan augue.
            </p>
            <p>
              In ultricies quis risus quis commodo. Proin auctor ligula sit amet
              massa porttitor tincidunt. Integer hendrerit varius facilisis.
            </p>
            <ul className="list-point">
              <li>
                Morbi sagittis faucibus risus, non faucibus leo suscipit vitae.
              </li>
              <li>Nunc eget dolor sit amet tellus commodo tempus.</li>
              <li>Maecenas pulvinar arcu vel velit tincidunt ullamcorper.</li>
              <li>Phasellus mollis molestie efficitur. Nam eget odio dolor.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

